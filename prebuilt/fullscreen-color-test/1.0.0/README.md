# Full-Screen Color Test 1.0.0 prebuilt firmware

Prebuilt diagnostic firmware for the reTerminal E1001 and E1002. It fills the
whole panel with each test color so stuck pixels, stripes, missing inks, color
shifts, and ghosting can be inspected directly.

The source demo is kept outside this repository; this directory contains the
checked-in build parts used by the Firmware Hub.

## Devices

| Device | Panel | Test sequence | Refresh time |
|:--|:--|:--|:--|
| E1001 | 7.5" 800x480 monochrome | black -> white -> repeat | about 2.8 s per refresh |
| E1002 | 7.3" 800x480 Spectra 6 | black -> white -> red -> yellow -> green -> blue -> repeat | about 32 s per color |

Both devices were hardware-verified. E1003 has no implementation and E1004 is
outside this upload.

## Controls

- Press any of the three onboard keys (KEY0/KEY1/KEY2 = GPIO3/4/5) to advance.
- Sending any character over the 115200 serial log also advances.
- The firmware does not auto-advance; each color stays until the next input.
- E1001 logs on `Serial1` (GPIO43 TX / GPIO44 RX); E1002 uses the CH340 debug
  path by default.

## Flash layout

| Part | Offset |
|:--|--:|
| `bootloader.bin` | `0x0` |
| `partitions.bin` | `0x8000` |
| `firmware.bin` (application) | `0x10000` |

Flash size: **8 MB**. The partition table contains `app0` at `0x10000`,
`app1` at `0x340000`, `spiffs` at `0x670000`, and a coredump partition.

Per-part hashes are in each device directory's `SHA256SUMS.txt`.

## Original build files

| Published file | Original build file |
|:--|:--|
| `bootloader.bin` | `E100x.ino.bootloader.bin` |
| `partitions.bin` | `E100x.ino.partitions.bin` |
| `firmware.bin` | `E100x.ino.bin` |

The application images were built with the demo source and Seeed_GFX2 1.0.0,
using the repository's 8 MB / OPI PSRAM settings.