# SenseCraft HMI 2.0.1 prebuilt firmware

Official SenseCraft HMI **2.0.1** production binaries for the reTerminal
E1001, E1002, E1003, and E1004.

The Firmware Hub publishes these as version `2.0.1` and flashes them with
**Erase + flash**. This release introduced an OTA-capable partition layout, so
writing only the application partition is not enough.

## Flash layout

| Part | Offset |
|:--|--:|
| `bootloader.bin` | `0x0` |
| `partitions.bin` | `0x8000` |
| `firmware.bin` | `0x90000` |

The partition table uses the 32 MB reTerminal layout:

- `app0` (OTA slot 0): `0x90000`, 7.5 MB
- `app1` (OTA slot 1): `0x810000`, 7.5 MB
- `spiffs`: `0x1000000`, 16 MB

The vendor package does not include `boot_app0.bin`; the Hub manifest therefore
publishes the three parts above and lets ESP Web Tools erase the flash first.

## Files

Each `e1001`–`e1004` directory contains:

- `bootloader.bin`
- `partitions.bin`
- `firmware.bin`
- `SHA256SUMS.txt`

The bootloader and partition table are identical across the four devices; only
`firmware.bin` differs.

## Scope

Only the reTerminal E1001–E1004 use these prebuilt binaries. The XIAO
EE02–EE05 DIY Kit targets continue to build from the vendored 1.1.5 source in
`examples/official/SenseCraft_HMI`.