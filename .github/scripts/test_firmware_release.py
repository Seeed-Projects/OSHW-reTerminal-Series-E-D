#!/usr/bin/env python3

from __future__ import annotations

import importlib.util
import json
import runpy
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch


SCRIPT_PATH = Path(__file__).with_name("firmware_release.py")
REPO_ROOT = SCRIPT_PATH.parents[2]
SPEC = importlib.util.spec_from_file_location("firmware_release", SCRIPT_PATH)
assert SPEC is not None
firmware_release = importlib.util.module_from_spec(SPEC)
assert SPEC.loader is not None
sys.modules[SPEC.name] = firmware_release
SPEC.loader.exec_module(firmware_release)


def platformio_section_flags(env_name: str) -> list[str]:
    platformio_ini = REPO_ROOT / "examples" / "official" / "TRMNL" / "platformio.ini"
    lines = platformio_ini.read_text(encoding="utf-8").splitlines()
    in_section = False
    flags: list[str] = []

    for line in lines:
        stripped = line.strip()
        if stripped.startswith("[") and stripped.endswith("]"):
            in_section = stripped == f"[env:{env_name}]"
            continue
        if not in_section:
            continue
        if stripped.startswith("-D"):
            flags.append(stripped)

    return flags


def create_manifest_artifacts(firmware_dir: Path, firmware_id: str) -> None:
    (firmware_dir / f"{firmware_id}.ino.bootloader.bin").write_bytes(b"bootloader")
    (firmware_dir / f"{firmware_id}.ino.partitions.bin").write_bytes(b"partitions")
    (firmware_dir / f"{firmware_id}.ino.bin").write_bytes(b"app")
    (firmware_dir / "boot_app0.bin").write_bytes(b"boot_app0")


def path_without_query(path: str) -> str:
    return path.split("?", 1)[0]


class ReleaseTagTest(unittest.TestCase):
    def test_next_release_tag_uses_first_same_day_suffix(self) -> None:
        def fake_run(command, check, capture_output, text):
            if "tag" in command:
                return subprocess.CompletedProcess(command, 0, stdout="fw-2026.06.10\n")
            return subprocess.CompletedProcess(command, 0, stdout="")

        with patch.object(firmware_release.subprocess, "run", side_effect=fake_run):
            self.assertEqual(
                firmware_release.next_release_tag("2026.06.10", Path("/tmp/repo")),
                "fw-2026.06.10.1",
            )

    def test_next_release_tag_uses_next_remote_same_day_suffix(self) -> None:
        remote_tags = "\n".join([
            "abc123\trefs/tags/fw-2026.06.10",
            "def456\trefs/tags/fw-2026.06.10.1",
            "fedcba\trefs/tags/fw-2026.06.10.1^{}",
        ])

        def fake_run(command, check, capture_output, text):
            if "ls-remote" in command:
                return subprocess.CompletedProcess(command, 0, stdout=remote_tags)
            return subprocess.CompletedProcess(command, 0, stdout="")

        with patch.object(firmware_release.subprocess, "run", side_effect=fake_run):
            self.assertEqual(
                firmware_release.next_release_tag("2026.06.10", Path("/tmp/repo")),
                "fw-2026.06.10.2",
            )

    def test_release_title_matches_suffixed_tag(self) -> None:
        self.assertEqual(
            firmware_release.release_title_from_tag("fw-2026.06.10.1"),
            "Firmware 2026.06.10.1",
        )


class TrmnlTargetTest(unittest.TestCase):
    def test_trmnl_source_change_builds_supported_platformio_targets(self) -> None:
        plan = firmware_release.build_plan(["examples/official/TRMNL/src/main.cpp"])
        target_ids = {target.id for target in plan.changed_targets}

        self.assertIn("TRMNL_reTerminal_E1001", target_ids)
        self.assertIn("TRMNL_reTerminal_E1002", target_ids)
        self.assertIn("TRMNL_reTerminal_E1003", target_ids)
        self.assertNotIn("TRMNL_reTerminal_E1004", target_ids)
        self.assertTrue(all(target.tool == "platformio" for target in plan.changed_targets))

    def test_trmnl_e1004_source_change_builds_only_e1004(self) -> None:
        plan = firmware_release.build_plan(["examples/official/TRMNL_E1004/src/main.cpp"])
        target_ids = {
            target.id
            for target in plan.changed_targets
            if target.id.startswith("TRMNL_reTerminal_")
        }

        self.assertEqual(target_ids, {"TRMNL_reTerminal_E1004"})

    def test_trmnl_packaging_change_rebuilds_supported_platformio_targets(self) -> None:
        plan = firmware_release.build_plan([".github/scripts/firmware_release.py"])
        target_ids = {target.id for target in plan.changed_targets}

        self.assertIn("TRMNL_reTerminal_E1001", target_ids)
        self.assertIn("TRMNL_reTerminal_E1002", target_ids)
        self.assertIn("TRMNL_reTerminal_E1003", target_ids)
        self.assertIn("TRMNL_reTerminal_E1004", target_ids)

    def test_trmnl_workflow_change_rebuilds_supported_platformio_targets(self) -> None:
        plan = firmware_release.build_plan([".github/workflows/build-and-deploy.yml"])
        target_ids = {target.id for target in plan.changed_targets}

        self.assertIn("TRMNL_reTerminal_E1001", target_ids)
        self.assertIn("TRMNL_reTerminal_E1002", target_ids)
        self.assertIn("TRMNL_reTerminal_E1003", target_ids)
        self.assertIn("TRMNL_reTerminal_E1004", target_ids)

    def test_published_fixed_versions_are_preserved(self) -> None:
        published_ids = {
            "TRMNL_reTerminal_E1001",
            "TRMNL_reTerminal_E1002",
            "TRMNL_reTerminal_E1003",
        }

        with patch.object(
            firmware_release,
            "published_fixed_version_exists",
            side_effect=lambda target, pages_ref: target.id in published_ids,
        ):
            plan = firmware_release.build_plan(
                [".github/scripts/firmware_release.py"],
                published_pages_ref="origin/gh-pages",
            )

        target_ids = {target.id for target in plan.changed_targets}
        self.assertNotIn("TRMNL_reTerminal_E1001", target_ids)
        self.assertNotIn("TRMNL_reTerminal_E1002", target_ids)
        self.assertNotIn("TRMNL_reTerminal_E1003", target_ids)
        self.assertIn("TRMNL_reTerminal_E1004", target_ids)

    def test_trmnl_targets_use_fixed_version_and_expected_devices(self) -> None:
        targets = {
            target.id: target
            for target in firmware_release.FIRMWARE_TARGETS
            if target.id.startswith("TRMNL_")
        }

        self.assertEqual(targets["TRMNL_reTerminal_E1001"].devices, ("E1001",))
        self.assertEqual(targets["TRMNL_reTerminal_E1002"].devices, ("E1002",))
        self.assertEqual(targets["TRMNL_reTerminal_E1003"].devices, ("E1003",))
        self.assertEqual(targets["TRMNL_reTerminal_E1004"].devices, ("E1004",))
        self.assertEqual(targets["TRMNL_reTerminal_E1004"].path, "examples/official/TRMNL_E1004")
        self.assertTrue(all(target.fixed_version == "1.8.10" for target in targets.values()))
        self.assertEqual(targets["TRMNL_reTerminal_E1003"].app_offset, 0x20000)
        self.assertEqual(targets["TRMNL_reTerminal_E1004"].pio_env, "seeed_reTerminal_E1004")
        self.assertEqual(targets["TRMNL_reTerminal_E1004"].boot_app0_offset, 0x13000)
        self.assertEqual(targets["TRMNL_reTerminal_E1004"].app_offset, 0x20000)
        self.assertEqual(targets["TRMNL_reTerminal_E1004"].spiffs_offset, 0x620000)
        self.assertEqual(targets["TRMNL_reTerminal_E1004"].filesystem_image_url, "")
        self.assertTrue(targets["TRMNL_reTerminal_E1003"].include_filesystem)
        self.assertTrue(targets["TRMNL_reTerminal_E1004"].include_filesystem)
        self.assertEqual(targets["TRMNL_reTerminal_E1003"].flash_size, "keep")
        self.assertEqual(targets["TRMNL_reTerminal_E1004"].flash_size, "keep")

    def test_trmnl_platformio_targets_enable_serial_logging(self) -> None:
        targets = [
            target
            for target in firmware_release.FIRMWARE_TARGETS
            if target.id.startswith("TRMNL_reTerminal_E100")
            and target.pio_env
        ]

        for target in targets:
            with self.subTest(target=target.id):
                flags = platformio_section_flags(target.pio_env)
                self.assertIn("-D DEV_FIRMWARE=1", flags)

    def test_semver_firmware_version_is_listed(self) -> None:
        with tempfile.TemporaryDirectory() as temp_dir:
            firmware_dir = Path(temp_dir) / "TRMNL_reTerminal_E1001" / "1.8.10"
            firmware_dir.mkdir(parents=True)
            (firmware_dir / "manifest.json").write_text("{}\n", encoding="utf-8")

            self.assertEqual(
                firmware_release.date_versions(Path(temp_dir) / "TRMNL_reTerminal_E1001"),
                ["1.8.10"],
            )

    def test_manifest_can_use_trmnl_e1003_offsets(self) -> None:
        with tempfile.TemporaryDirectory() as temp_dir:
            firmware_dir = Path(temp_dir)
            create_manifest_artifacts(firmware_dir, "TRMNL_reTerminal_E1003")
            (firmware_dir / "TRMNL_reTerminal_E1003.spiffs.bin").write_bytes(b"littlefs")
            firmware_release.write_manifest(
                "TRMNL_reTerminal_E1003",
                "1.8.10",
                firmware_dir,
                spiffs_offset=0x620000,
                boot_app0_offset=0x13000,
                app_offset=0x20000,
            )

            manifest = json.loads((firmware_dir / "manifest.json").read_text(encoding="utf-8"))
            parts = manifest["builds"][0]["parts"]
            offsets = {path_without_query(part["path"]): part["offset"] for part in parts}

            self.assertEqual(manifest["flashSize"], "keep")
            self.assertEqual(len(parts), 5)
            self.assertEqual(offsets["boot_app0.bin"], 0x13000)
            self.assertEqual(offsets["TRMNL_reTerminal_E1003.ino.bin"], 0x20000)
            self.assertEqual(offsets["TRMNL_reTerminal_E1003.spiffs.bin"], 0x620000)

    def test_trmnl_e1004_manifest_includes_filesystem_image(self) -> None:
        target = next(
            target
            for target in firmware_release.FIRMWARE_TARGETS
            if target.id == "TRMNL_reTerminal_E1004"
        )

        with tempfile.TemporaryDirectory() as temp_dir:
            firmware_dir = Path(temp_dir)
            create_manifest_artifacts(firmware_dir, target.id)
            (firmware_dir / f"{target.id}.spiffs.bin").write_bytes(b"littlefs")
            firmware_release.write_manifest(
                target.id,
                target.fixed_version,
                firmware_dir,
                target.spiffs_offset,
                target.boot_app0_offset,
                target.app_offset,
            )

            manifest = json.loads((firmware_dir / "manifest.json").read_text(encoding="utf-8"))
            parts = manifest["builds"][0]["parts"]
            offsets = {path_without_query(part["path"]): part["offset"] for part in parts}

            self.assertEqual(len(parts), 5)
            self.assertEqual(offsets["boot_app0.bin"], 0x13000)
            self.assertEqual(offsets[f"{target.id}.ino.bin"], 0x20000)
            self.assertEqual(offsets[f"{target.id}.spiffs.bin"], 0x620000)

    def test_manifest_adds_file_hash_queries(self) -> None:
        with tempfile.TemporaryDirectory() as temp_dir:
            firmware_dir = Path(temp_dir)
            firmware_id = "TRMNL_reTerminal_E1003"
            create_manifest_artifacts(firmware_dir, firmware_id)
            firmware_release.write_manifest(firmware_id, "1.8.10", firmware_dir)

            manifest = json.loads((firmware_dir / "manifest.json").read_text(encoding="utf-8"))
            parts = manifest["builds"][0]["parts"]

            self.assertTrue(all("?sha256=" in part["path"] for part in parts))
            self.assertTrue(
                any(part["path"].startswith(f"{firmware_id}.ino.bin?sha256=") for part in parts)
            )

    def test_trmnl_e1003_manifest_includes_filesystem_image(self) -> None:
        target = next(
            target
            for target in firmware_release.FIRMWARE_TARGETS
            if target.id == "TRMNL_reTerminal_E1003"
        )
        self.assertEqual(target.spiffs_offset, 0x620000)

        with tempfile.TemporaryDirectory() as temp_dir:
            firmware_dir = Path(temp_dir)
            create_manifest_artifacts(firmware_dir, target.id)
            (firmware_dir / "TRMNL_reTerminal_E1003.spiffs.bin").write_bytes(b"littlefs")
            firmware_release.write_manifest(
                target.id,
                "1.8.10",
                firmware_dir,
                target.spiffs_offset,
                target.boot_app0_offset,
                target.app_offset,
            )

            manifest = json.loads((firmware_dir / "manifest.json").read_text(encoding="utf-8"))
            parts = manifest["builds"][0]["parts"]
            offsets = {path_without_query(part["path"]): part["offset"] for part in parts}

            self.assertEqual(offsets["TRMNL_reTerminal_E1003.spiffs.bin"], 0x620000)

    def test_missing_artifact_parts_requires_filesystem_image(self) -> None:
        with tempfile.TemporaryDirectory() as temp_dir:
            artifact_dir = Path(temp_dir)
            firmware_id = "TRMNL_reTerminal_E1003"
            (artifact_dir / f"{firmware_id}.ino.bootloader.bin").write_bytes(b"bootloader")
            (artifact_dir / f"{firmware_id}.ino.partitions.bin").write_bytes(b"partitions")
            (artifact_dir / f"{firmware_id}.ino.bin").write_bytes(b"app")
            (artifact_dir / "boot_app0.bin").write_bytes(b"boot_app0")

            missing = firmware_release.missing_artifact_parts(
                artifact_dir,
                firmware_id,
                require_spiffs=True,
            )

            self.assertEqual(missing, [f"{firmware_id}.spiffs.bin"])


class LvglStatusPanelTargetTest(unittest.TestCase):
    def test_lvgl_status_panel_source_change_builds_all_platformio_targets(self) -> None:
        plan = firmware_release.build_plan([
            "examples/official/LVGLePaperStatusPanel/src/main.cpp",
        ])
        targets = {
            target.id: target
            for target in plan.changed_targets
            if target.id.startswith("LVGL_StatusPanel_")
        }

        self.assertEqual(
            set(targets),
            {
                "LVGL_StatusPanel_E1001",
                "LVGL_StatusPanel_E1002",
                "LVGL_StatusPanel_E1003",
                "LVGL_StatusPanel_E1004",
            },
        )
        self.assertEqual(targets["LVGL_StatusPanel_E1001"].pio_env, "reterminal_e1001")
        self.assertEqual(targets["LVGL_StatusPanel_E1002"].pio_env, "reterminal_e1002")
        self.assertEqual(targets["LVGL_StatusPanel_E1003"].pio_env, "reterminal_e1003")
        self.assertEqual(targets["LVGL_StatusPanel_E1004"].pio_env, "reterminal_e1004")
        self.assertTrue(all(target.tool == "platformio" for target in targets.values()))
        self.assertTrue(all(target.group == "official" for target in targets.values()))


class SenseCraftHmiTargetTest(unittest.TestCase):
    def test_source_change_builds_all_supported_platformio_targets(self) -> None:
        plan = firmware_release.build_plan([
            "examples/official/SenseCraft_HMI/src/main.cpp",
        ])
        targets = {
            target.id: target
            for target in plan.changed_targets
            if target.id.startswith("SenseCraft_HMI_")
        }

        self.assertEqual(len(targets), 21)
        self.assertTrue(all(target.tool == "platformio" for target in targets.values()))
        self.assertTrue(all(target.group == "official" for target in targets.values()))
        self.assertTrue(all(target.fixed_version == "1.1.5" for target in targets.values()))
        self.assertTrue(all(target.app_offset == 0x90000 for target in targets.values()))
        self.assertTrue(all(not target.include_filesystem for target in targets.values()))

    def test_targets_match_existing_hardware_scope(self) -> None:
        targets = {
            target.id: target
            for target in firmware_release.FIRMWARE_TARGETS
            if target.id.startswith("SenseCraft_HMI_")
        }
        expected_ids = {
            "SenseCraft_HMI_E1001",
            "SenseCraft_HMI_E1002",
            "SenseCraft_HMI_E1003",
            "SenseCraft_HMI_E1004",
            *{
                f"SenseCraft_HMI_{board}_{panel}"
                for board, panel, _ in firmware_release.SENSECRAFT_HMI_XIAO_ENVS
            },
        }

        self.assertEqual(set(targets), expected_ids)
        self.assertTrue(all(not target.id.startswith("SenseCraft_HMI_EN") for target in targets.values()))
        self.assertEqual(targets["SenseCraft_HMI_E1001"].flash_size, "32MB")
        self.assertEqual(targets["SenseCraft_HMI_EE04_P073_SP6"].flash_size, "16MB")
        self.assertEqual(
            targets["SenseCraft_HMI_EE05_P075_MONO"].pio_env,
            "sensecraft_hmi_ee05_p075_mono",
        )

    def test_manifest_uses_sensecraft_flash_layout(self) -> None:
        firmware_id = "SenseCraft_HMI_EE04_P073_SP6"
        with tempfile.TemporaryDirectory() as temp_dir:
            firmware_dir = Path(temp_dir)
            create_manifest_artifacts(firmware_dir, firmware_id)
            firmware_release.write_manifest(
                firmware_id,
                "1.1.5",
                firmware_dir,
                app_offset=0x90000,
                flash_size="16MB",
                include_filesystem=False,
            )

            manifest = json.loads((firmware_dir / "manifest.json").read_text(encoding="utf-8"))
            parts = manifest["builds"][0]["parts"]
            offsets = {path_without_query(part["path"]): part["offset"] for part in parts}

            self.assertEqual(manifest["flashSize"], "16MB")
            self.assertEqual(len(parts), 4)
            self.assertEqual(offsets["boot_app0.bin"], 0xE000)
            self.assertEqual(offsets[f"{firmware_id}.ino.bin"], 0x90000)


class SenseCraftHmiBuildPatchTest(unittest.TestCase):
    def test_seeed_gfx_jd79676_include_matches_linux_filename(self) -> None:
        class FakePlatformioEnvironment(dict):
            def Replace(self, **values) -> None:
                self.update(values)

        with tempfile.TemporaryDirectory() as temp_dir:
            project_dir = Path(temp_dir)
            library_root = (
                project_dir
                / ".pio"
                / "libdeps"
                / "linux_case_test"
                / "Seeed_GFX"
            )
            driver_dir = library_root / "TFT_Drivers"
            driver_dir.mkdir(parents=True)
            (driver_dir / "JD79676_init.h").write_text("// driver\n", encoding="utf-8")
            tft_source = library_root / "TFT_eSPI.cpp"
            tft_source.write_text(
                '#include "TFT_Drivers/JD79676_Init.h"\n' * 2,
                encoding="utf-8",
            )

            environment = FakePlatformioEnvironment(
                PROJECT_DIR=str(project_dir),
                PIOENV="linux_case_test",
            )
            runpy.run_path(
                str(
                    REPO_ROOT
                    / "examples"
                    / "official"
                    / "SenseCraft_HMI"
                    / "littlefsbuilder.py"
                ),
                init_globals={"Import": lambda _: None, "env": environment},
            )

            patched_source = tft_source.read_text(encoding="utf-8")
            self.assertNotIn("JD79676_Init.h", patched_source)
            self.assertEqual(patched_source.count("JD79676_init.h"), 2)


class DiyKitTargetTest(unittest.TestCase):
    def test_every_board_panel_combo_has_one_target(self) -> None:
        expected = sum(
            len(panels) for _, panels in firmware_release.DIY_BOARD_PANELS.values()
        )
        combos = [
            target
            for target in firmware_release.FIRMWARE_TARGETS
            if target.id.startswith("XIAO_EPaper_Hello_")
        ]
        self.assertEqual(len(combos), expected)
        self.assertEqual(len({target.id for target in combos}), expected)

    def test_combo_targets_carry_setup_and_board_defines(self) -> None:
        target = next(
            target
            for target in firmware_release.FIRMWARE_TARGETS
            if target.id == "XIAO_EPaper_Hello_EE04_P075_MONO"
        )
        self.assertEqual(target.chip, "esp32")
        self.assertEqual(target.devices, ("EE04",))
        self.assertIn("-DBOARD_SCREEN_COMBO=502", target.cpp_flags)
        self.assertIn("-DUSE_XIAO_EPAPER_DISPLAY_BOARD_EE04", target.cpp_flags)

    def test_dedicated_panels_only_pair_with_their_boards(self) -> None:
        combos = {
            target.id
            for target in firmware_release.FIRMWARE_TARGETS
            if target.id.startswith("XIAO_EPaper_Hello_")
        }
        self.assertIn("XIAO_EPaper_Hello_EE02_P133_SP6", combos)
        self.assertIn("XIAO_EPaper_Hello_EE03_P103_MONO", combos)
        self.assertEqual(
            [combo for combo in combos if "P133_SP6" in combo],
            ["XIAO_EPaper_Hello_EE02_P133_SP6"],
        )
        self.assertNotIn("XIAO_EPaper_Hello_EE05_P073_SP6", combos)

    def test_sketch_change_splits_esp32_and_nrf52_matrices(self) -> None:
        plan = firmware_release.build_plan(
            ["examples/base/XIAO_EPaper_Hello/XIAO_EPaper_Hello.ino"]
        )
        payload = plan.as_json()
        arduino_ids = {item["name"] for item in payload["arduino_matrix"]["include"]}
        nrf52_ids = {item["name"] for item in payload["nrf52_matrix"]["include"]}

        self.assertIn("XIAO_EPaper_Hello_EE04_P075_MONO", arduino_ids)
        self.assertIn("XIAO_EPaper_Hello_EN04_P075_MONO", nrf52_ids)
        self.assertFalse(any("_EN0" in name for name in arduino_ids))
        self.assertFalse(any("_EE0" in name for name in nrf52_ids))

    def test_uf2_artifacts_publish_with_manifest(self) -> None:
        firmware_id = "XIAO_EPaper_Hello_EN04_P075_MONO"
        with tempfile.TemporaryDirectory() as temp_dir:
            artifact_dir = Path(temp_dir) / "artifact"
            artifact_dir.mkdir()
            (artifact_dir / "XIAO_EPaper_Hello.uf2").write_bytes(b"uf2-image")

            destination = Path(temp_dir) / firmware_id / "2026.07.17"
            firmware_release.copy_uf2_artifact(artifact_dir, firmware_id, destination)
            firmware_release.write_uf2_manifest(firmware_id, "2026.07.17", destination)

            self.assertTrue((destination / f"{firmware_id}.uf2").exists())
            manifest = json.loads(
                (destination / "manifest.json").read_text(encoding="utf-8")
            )
            self.assertEqual(manifest["flashMethod"], "uf2")
            part = manifest["builds"][0]["parts"][0]
            self.assertTrue(
                path_without_query(part["path"]).endswith(f"{firmware_id}.uf2")
            )
            self.assertEqual(
                firmware_release.date_versions(Path(temp_dir) / firmware_id),
                ["2026.07.17"],
            )


class ExternalFirmwareTest(unittest.TestCase):
    def test_photoframe_targets_registered_for_expected_devices(self) -> None:
        external = {item.id: item for item in firmware_release.EXTERNAL_FIRMWARE}
        self.assertIn("PhotoFrame_reTerminal_E1002", external)
        self.assertIn("PhotoFrame_reTerminal_E1003", external)
        self.assertIn("PhotoFrame_reTerminal_E1004", external)
        self.assertEqual(external["PhotoFrame_reTerminal_E1002"].devices, ("E1002",))
        self.assertEqual(external["PhotoFrame_reTerminal_E1003"].devices, ("E1003",))
        self.assertEqual(external["PhotoFrame_reTerminal_E1004"].devices, ("E1004",))
        self.assertTrue(
            all(item.group == "community" for item in firmware_release.EXTERNAL_FIRMWARE)
        )

    def test_external_manifest_is_single_merged_part_at_zero(self) -> None:
        external = firmware_release.ExternalFirmware(
            id="PhotoFrame_reTerminal_E1002",
            repo="aitjcize/esp32-photoframe",
            asset="photoframe-firmware-e1002-merged.bin",
            devices=("E1002",),
            title="ESP32 PhotoFrame for E1002",
        )
        version = "2.8.0"
        url = "https://example.test/photoframe-firmware-e1002-merged.bin"

        def fake_download(url: str, destination: Path) -> None:
            destination.write_bytes(b"merged-firmware-image")

        with tempfile.TemporaryDirectory() as temp_dir, patch.object(
            firmware_release, "download_binary", side_effect=fake_download
        ):
            destination = Path(temp_dir) / external.id / version
            firmware_release.write_external_manifest(external, version, url, destination)

            manifest = json.loads((destination / "manifest.json").read_text(encoding="utf-8"))
            self.assertEqual(manifest["version"], "2.8.0")
            self.assertTrue(manifest["new_install_prompt_erase"])
            builds = manifest["builds"]
            self.assertEqual(builds[0]["chipFamily"], "ESP32-S3")
            parts = builds[0]["parts"]
            self.assertEqual(len(parts), 1)
            self.assertEqual(parts[0]["offset"], 0)
            self.assertTrue(
                path_without_query(parts[0]["path"]).endswith("-merged.bin")
            )
            self.assertIn("?sha256=", parts[0]["path"])
            self.assertTrue(
                (destination / "photoframe-firmware-e1002-merged.bin").exists()
            )

    def test_publish_external_firmware_is_idempotent(self) -> None:
        external = (
            firmware_release.ExternalFirmware(
                id="PhotoFrame_reTerminal_E1002",
                repo="aitjcize/esp32-photoframe",
                asset="e1002-merged.bin",
                devices=("E1002",),
            ),
        )

        calls = {"count": 0}

        def fake_download(url: str, destination: Path) -> None:
            calls["count"] += 1
            destination.write_bytes(b"merged")

        def fake_tag(repo: str) -> str:
            return "v2.8.0"

        with tempfile.TemporaryDirectory() as temp_dir, patch.object(
            firmware_release, "download_binary", side_effect=fake_download
        ):
            firmware_root = Path(temp_dir)

            first = firmware_release.publish_external_firmware(
                firmware_root, external, resolve_tag=fake_tag
            )
            self.assertEqual(first, {"PhotoFrame_reTerminal_E1002": "2.8.0"})

            second = firmware_release.publish_external_firmware(
                firmware_root, external, resolve_tag=fake_tag
            )
            self.assertEqual(second, {})
            self.assertEqual(calls["count"], 1)

            versions = firmware_release.write_versions_json(firmware_root)
            self.assertEqual(versions["PhotoFrame_reTerminal_E1002"], ["2.8.0"])

    def test_publish_external_firmware_fails_when_download_fails(self) -> None:
        external = (
            firmware_release.ExternalFirmware(
                id="PhotoFrame_reTerminal_E1002",
                repo="aitjcize/esp32-photoframe",
                asset="e1002-merged.bin",
                devices=("E1002",),
            ),
        )

        with tempfile.TemporaryDirectory() as temp_dir, patch.object(
            firmware_release,
            "download_binary",
            side_effect=RuntimeError("download failed"),
        ):
            with self.assertRaises(RuntimeError):
                firmware_release.publish_external_firmware(
                    Path(temp_dir), external, resolve_tag=lambda repo: "v2.8.0"
                )

    def test_catalog_lists_external_firmware_as_community(self) -> None:
        external = (
            firmware_release.ExternalFirmware(
                id="PhotoFrame_reTerminal_E1004",
                repo="aitjcize/esp32-photoframe",
                asset="e1004-merged.bin",
                devices=("E1004",),
                title="ESP32 PhotoFrame for E1004",
            ),
        )

        def fake_download(url: str, destination: Path) -> None:
            destination.write_bytes(b"merged")

        with tempfile.TemporaryDirectory() as temp_dir, patch.object(
            firmware_release, "download_binary", side_effect=fake_download
        ):
            firmware_root = Path(temp_dir)
            firmware_release.publish_external_firmware(
                firmware_root, external, resolve_tag=lambda repo: "v2.8.0"
            )
            firmware_release.write_catalog_json(firmware_root, [], external)

            catalog = json.loads(
                (firmware_root / "catalog.json").read_text(encoding="utf-8")
            )
            entry = next(
                item
                for item in catalog["firmware"]
                if item["id"] == "PhotoFrame_reTerminal_E1004"
            )
            self.assertEqual(entry["group"], "community")
            self.assertEqual(entry["compatible"], ["E1004"])
            self.assertFalse(entry["autoDiscovered"])


class PrebuiltFirmwareTest(unittest.TestCase):
    def _write_source(self, root: Path, device: str = "e1001") -> Path:
        source = root / "prebuilt" / "sensecraft-hmi" / "2.0.1" / device
        source.mkdir(parents=True)
        (source / "bootloader.bin").write_bytes(b"bootloader")
        (source / "partitions.bin").write_bytes(b"partitions")
        (source / "firmware.bin").write_bytes(b"application")
        return source

    def test_prebuilt_targets_match_reterminal_devices(self) -> None:
        prebuilt = {item.id: item for item in firmware_release.PREBUILT_FIRMWARE}
        for device in ("E1001", "E1002", "E1003", "E1004"):
            item = prebuilt[f"SenseCraft_HMI_{device}"]
            self.assertEqual(item.version, "2.0.1")
            self.assertEqual(item.devices, (device,))
            self.assertEqual(item.app_offset, 0x90000)
            self.assertEqual(item.group, "official")
            self.assertTrue(item.source_dir.endswith(device.lower()))

    def test_photo_slideshow_prebuilt_targets(self) -> None:
        prebuilt = {item.id: item for item in firmware_release.PREBUILT_FIRMWARE}
        for device in ("E1002", "E1004"):
            item = prebuilt[f"{device}_SDcard_Slideshow"]
            self.assertEqual(item.version, "1.0.0")
            self.assertEqual(item.devices, (device,))
            self.assertEqual(item.app_offset, 0x10000)
            self.assertEqual(item.flash_size, "8MB")
            self.assertEqual(item.group, "official")
            self.assertTrue(item.source_dir.endswith(device.lower()))
            self.assertTrue(item.cleanup_versions)

    def test_fullscreen_color_test_prebuilt_targets(self) -> None:
        prebuilt = {item.id: item for item in firmware_release.PREBUILT_FIRMWARE}
        for device in ("E1001", "E1002"):
            item = prebuilt[f"{device}_FullScreen_Color_Test"]
            self.assertEqual(item.version, "1.0.0")
            self.assertEqual(item.devices, (device,))
            self.assertEqual(item.app_offset, 0x10000)
            self.assertEqual(item.flash_size, "8MB")
            self.assertEqual(item.group, "official")
            self.assertTrue(item.source_dir.endswith(device.lower()))

    def test_photo_slideshow_source_targets_are_registered(self) -> None:
        targets = {
            target.id: target
            for target in firmware_release.FIRMWARE_TARGETS
            if target.id.endswith("_SDcard_Slideshow")
        }
        self.assertIn("E1002_SDcard_Slideshow", targets)
        self.assertIn("E1004_SDcard_Slideshow", targets)
        self.assertEqual(targets["E1002_SDcard_Slideshow"].devices, ("E1002",))
        self.assertEqual(targets["E1004_SDcard_Slideshow"].devices, ("E1004",))
        self.assertTrue(targets["E1002_SDcard_Slideshow"].needs_gfx)
        self.assertTrue(targets["E1004_SDcard_Slideshow"].needs_gfx)
        self.assertEqual(targets["E1002_SDcard_Slideshow"].fixed_version, "1.0.0")
        self.assertEqual(targets["E1004_SDcard_Slideshow"].fixed_version, "1.0.0")

    def test_publish_prebuilt_firmware_copies_parts_and_manifest(self) -> None:
        prebuilt = firmware_release.PrebuiltFirmware(
            id="SenseCraft_HMI_E1001",
            version="2.0.1",
            devices=("E1001",),
            source_dir="prebuilt/sensecraft-hmi/2.0.1/e1001",
            app_offset=0x90000,
            title="SenseCraft HMI for E1001",
        )

        with tempfile.TemporaryDirectory() as temp_dir:
            root = Path(temp_dir)
            self._write_source(root)
            firmware_root = root / "firmware"

            published = firmware_release.publish_prebuilt_firmware(
                firmware_root, (prebuilt,), source_root=root
            )
            self.assertEqual(published, {"SenseCraft_HMI_E1001": "2.0.1"})

            destination = firmware_root / prebuilt.id / prebuilt.version
            self.assertEqual(
                (destination / "SenseCraft_HMI_E1001.ino.bootloader.bin").read_bytes(),
                b"bootloader",
            )
            self.assertEqual(
                (destination / "SenseCraft_HMI_E1001.ino.partitions.bin").read_bytes(),
                b"partitions",
            )
            self.assertEqual(
                (destination / "SenseCraft_HMI_E1001.ino.bin").read_bytes(),
                b"application",
            )

            manifest = json.loads(
                (destination / "manifest.json").read_text(encoding="utf-8")
            )
            self.assertEqual(manifest["version"], "2.0.1")
            self.assertEqual(manifest["flashSize"], "32MB")
            self.assertTrue(manifest["new_install_prompt_erase"])
            self.assertEqual(manifest["builds"][0]["chipFamily"], "ESP32-S3")
            parts = manifest["builds"][0]["parts"]
            self.assertEqual([part["offset"] for part in parts], [0, 0x8000, 0x90000])
            self.assertEqual(
                [path_without_query(part["path"]).rsplit("/", 1)[-1] for part in parts],
                [
                    "SenseCraft_HMI_E1001.ino.bootloader.bin",
                    "SenseCraft_HMI_E1001.ino.partitions.bin",
                    "SenseCraft_HMI_E1001.ino.bin",
                ],
            )
            self.assertTrue(all("?sha256=" in part["path"] for part in parts))

    def test_publish_prebuilt_firmware_skips_existing_and_force_updates(self) -> None:
        prebuilt = firmware_release.PrebuiltFirmware(
            id="SenseCraft_HMI_E1001",
            version="2.0.1",
            devices=("E1001",),
            source_dir="prebuilt/sensecraft-hmi/2.0.1/e1001",
        )

        with tempfile.TemporaryDirectory() as temp_dir:
            root = Path(temp_dir)
            source = self._write_source(root)
            firmware_root = root / "firmware"

            first = firmware_release.publish_prebuilt_firmware(
                firmware_root, (prebuilt,), source_root=root
            )
            self.assertEqual(first, {"SenseCraft_HMI_E1001": "2.0.1"})

            second = firmware_release.publish_prebuilt_firmware(
                firmware_root, (prebuilt,), source_root=root
            )
            self.assertEqual(second, {})

            (source / "firmware.bin").write_bytes(b"updated-application")
            forced = firmware_release.publish_prebuilt_firmware(
                firmware_root, (prebuilt,), source_root=root, force=True
            )
            self.assertEqual(forced, {"SenseCraft_HMI_E1001": "2.0.1"})
            self.assertEqual(
                (
                    firmware_root
                    / prebuilt.id
                    / prebuilt.version
                    / "SenseCraft_HMI_E1001.ino.bin"
                ).read_bytes(),
                b"updated-application",
            )

    def test_publish_prebuilt_firmware_republishes_when_binaries_change(self) -> None:
        prebuilt = firmware_release.PrebuiltFirmware(
            id="SenseCraft_HMI_E1001",
            version="2.0.1",
            devices=("E1001",),
            source_dir="prebuilt/sensecraft-hmi/2.0.1/e1001",
        )

        with tempfile.TemporaryDirectory() as temp_dir:
            root = Path(temp_dir)
            source = self._write_source(root)
            firmware_root = root / "firmware"

            first = firmware_release.publish_prebuilt_firmware(
                firmware_root, (prebuilt,), source_root=root
            )
            self.assertEqual(first, {"SenseCraft_HMI_E1001": "2.0.1"})

            (source / "firmware.bin").write_bytes(b"changed-application")
            second = firmware_release.publish_prebuilt_firmware(
                firmware_root, (prebuilt,), source_root=root
            )
            self.assertEqual(second, {"SenseCraft_HMI_E1001": "2.0.1"})
            self.assertEqual(
                (
                    firmware_root
                    / prebuilt.id
                    / prebuilt.version
                    / "SenseCraft_HMI_E1001.ino.bin"
                ).read_bytes(),
                b"changed-application",
            )

    def test_publish_prebuilt_firmware_cleanup_removes_old_versions(self) -> None:
        prebuilt = firmware_release.PrebuiltFirmware(
            id="E1004_SDcard_Slideshow",
            version="1.0.0",
            devices=("E1004",),
            source_dir="prebuilt/photo-slideshow/1.0.0/e1004",
            cleanup_versions=True,
        )

        with tempfile.TemporaryDirectory() as temp_dir:
            root = Path(temp_dir)
            source = root / "prebuilt" / "photo-slideshow" / "1.0.0" / "e1004"
            source.mkdir(parents=True)
            (source / "bootloader.bin").write_bytes(b"bootloader")
            (source / "partitions.bin").write_bytes(b"partitions")
            (source / "firmware.bin").write_bytes(b"application")
            firmware_root = root / "firmware"
            old_version = firmware_root / prebuilt.id / "2026.11.20"
            old_version.mkdir(parents=True)
            (old_version / "manifest.json").write_text("{}", encoding="utf-8")

            published = firmware_release.publish_prebuilt_firmware(
                firmware_root, (prebuilt,), source_root=root
            )
            self.assertEqual(published, {"E1004_SDcard_Slideshow": "1.0.0"})
            self.assertFalse(old_version.exists())

            versions = firmware_release.write_versions_json(firmware_root)
            self.assertEqual(versions["E1004_SDcard_Slideshow"], ["1.0.0"])

    def test_catalog_deduplicates_prebuilt_over_source_target(self) -> None:
        target = firmware_release.FirmwareTarget(
            "SenseCraft_HMI_E1001",
            "examples/official/SenseCraft_HMI",
            tool="platformio",
            devices=("E1001",),
            fixed_version="1.1.5",
        )
        prebuilt = firmware_release.PrebuiltFirmware(
            id="SenseCraft_HMI_E1001",
            version="2.0.1",
            devices=("E1001",),
            source_dir="prebuilt/sensecraft-hmi/2.0.1/e1001",
        )

        with tempfile.TemporaryDirectory() as temp_dir:
            firmware_root = Path(temp_dir)
            firmware_release.write_catalog_json(
                firmware_root, [target], (), (prebuilt,)
            )

            catalog = json.loads(
                (firmware_root / "catalog.json").read_text(encoding="utf-8")
            )
            entries = [
                item
                for item in catalog["firmware"]
                if item["id"] == "SenseCraft_HMI_E1001"
            ]
            self.assertEqual(len(entries), 1)
            self.assertEqual(entries[0]["tool"], "prebuilt")
            self.assertEqual(entries[0]["group"], "official")


if __name__ == "__main__":
    unittest.main()
