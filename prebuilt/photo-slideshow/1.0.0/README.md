# ePaper Photo Slideshow 1.0.0 prebuilt firmware

Production **1.0.0** binaries for the reTerminal E1002 and E1004 slideshow
firmware. The Hub publishes these as three flash parts and uses the standard
install flow.

## Flash layout

| Part | Offset |
|:--|--:|
| `bootloader.bin` | `0x0` |
| `partitions.bin` | `0x8000` |
| `firmware.bin` (application) | `0x10000` |

Flash size: **8 MB**. The partition table contains `app0` at `0x10000`,
`app1` at `0x340000`, `spiffs` at `0x670000`, and a coredump partition.

## Source files

The parts were extracted from the build output, keeping the original names for
traceability:

| Published file | Original build file |
|:--|:--|
| `bootloader.bin` | `E100x_SDcard_Slideshow.ino.bootloader.bin` |
| `partitions.bin` | `E100x_SDcard_Slideshow.ino.partitions.bin` |
| `firmware.bin` | `E100x_SDcard_Slideshow.ino.bin` |

The bootloader and partition table are unchanged from the vendor package. The
application image was rebuilt from the updated source to add USB-power deep-sleep
suppression and the bilingual upload page.

The original vendor merged images had these SHA-256 values (the rebuilt
application image no longer matches them; use the per-device `SHA256SUMS.txt`):

- E1002 `E1002_SDcard_Slideshow.ino.merged.bin`:
  `e057afe3297f37fe77401a12dd461ae9f04216fc9035f39363ef5ea1bae615bb`
- E1004 `E1004_SDcard_Slideshow.ino.merged.bin`:
  `c70444a9ea7496d58580eeb6d98f5af020c2396fbb74d404edb9712d0d0ded2f`

Per-part hashes are in each device directory's `SHA256SUMS.txt`.

## Validation

- E1002: hardware-verified startup, slideshow, battery badge, and deep sleep.
- E1004: compile-verified; hardware validation is still pending.
- USB power without a battery keeps the frame awake; battery power uses the
  configured interval-based deep sleep.
- The upload page defaults to English and can switch to Chinese; the choice is
  remembered in the browser.

Only E1002 and E1004 are part of this upload. E1003 remains under the existing
Arduino/Base examples and is not added to the Photo Slideshow platform card.