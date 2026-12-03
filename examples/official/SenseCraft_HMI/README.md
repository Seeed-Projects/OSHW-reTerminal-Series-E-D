# SenseCraft HMI Firmware

This directory contains the SenseCraft HMI production firmware source for the
EE02–EE05 DIY Kit targets. The reTerminal E1001–E1004 2.0.1 images are published
from the checked-in prebuilt binaries in `prebuilt/sensecraft-hmi/2.0.1`.

The source snapshot comes from
[`Seeed-Studio/Seeed-reTerminal-E10xx-Firmware`](https://github.com/Seeed-Studio/Seeed-reTerminal-E10xx-Firmware)
commit `f5c21cc088291f901da5ca181af7460776092799` and builds version `1.1.5` for
the EE DIY Kit targets.

## Supported targets

The Firmware Hub publishes:

- reTerminal E1001, E1002, E1003, and E1004 as prebuilt **2.0.1** images.
- EE02 with the 13.3-inch Spectra 6 panel.
- EE03 with the 10.3-inch monochrome panel.
- EE04 with eight registered SPI or Spectra 6 panels.
- EE05 with seven registered SPI panels.

The EE02–EE05 targets build from this 1.1.5 source. Each XIAO ePaper target has
a dedicated PlatformIO environment. The environment selects one driver board and
one panel at compile time, so CI jobs can run independently without editing
shared source files.

## Build locally

Install [PlatformIO Core](https://docs.platformio.org/en/latest/core/installation/index.html),
then run one environment from the repository root:

```bash
# reTerminal E1001
pio run -d examples/official/SenseCraft_HMI -e reterminal_e1001

# EE04 with the 7.3-inch Spectra 6 panel
pio run -d examples/official/SenseCraft_HMI -e sensecraft_hmi_ee04_p073_sp6

# EE05 with the 7.5-inch monochrome panel
pio run -d examples/official/SenseCraft_HMI -e sensecraft_hmi_ee05_p075_mono
```

Build output is written under `.pio/build/<environment>/`.

## Flash layout

The 1.1.5 EE source build publishes four firmware segments:

| Segment | Offset |
|:--|--:|
| Bootloader | `0x0` |
| Partition table | `0x8000` |
| Boot application selector | `0xE000` |
| SenseCraft HMI application | `0x90000` |

EE02–EE05 targets use the 16 MB partition layout.

The reTerminal 2.0.1 prebuilt images publish three segments:

| Segment | Offset |
|:--|--:|
| Bootloader | `0x0` |
| Partition table | `0x8000` |
| SenseCraft HMI application | `0x90000` |

2.0.1 introduces an OTA-capable 32 MB layout with `app0` at `0x90000`, `app1` at
`0x810000`, and a 16 MB SPIFFS partition at `0x1000000`. Install it with
**Erase + flash**; the vendor package does not include `boot_app0.bin`.

> The reTerminal `reterminal_e1001`–`reterminal_e1004` PlatformIO environments
> still build the 1.1.5 source for local development, but the Hub publishes the
> prebuilt 2.0.1 images for those devices.

## Brand asset

The Firmware Hub platform icon mirrors the SVG currently used by the official
[SenseCraft HMI web app](https://sensecraft.seeed.cc/hmi/):
`https://sensecraft.seeed.cc/hmi/assets/seeedash_logo-CWk51vR-.svg`.

## License

The firmware source is licensed under the [MIT License](LICENSE).
