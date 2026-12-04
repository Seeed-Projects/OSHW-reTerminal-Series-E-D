const DEVICES = [
  {
    id: "E1001",
    kind: "device",
    series: "reterminal",
    name: "reTerminal E1001",
    description: '7.5" monochrome ePaper display',
    image: "assets/devices/reterminal-e1001.jpg",
    imageAlt: "reTerminal E1001 product photo",
    flashMethod: "serial",
    specs: [
      '7.5" display',
      "Monochrome",
      "4-level grayscale",
    ],
  },
  {
    id: "E1002",
    kind: "device",
    series: "reterminal",
    name: "reTerminal E1002",
    description: '7.3" full-color ePaper display',
    image: "assets/devices/reterminal-e1002.jpg",
    imageAlt: "reTerminal E1002 product photo",
    flashMethod: "serial",
    specs: [
      '7.3" display',
      "Full color",
      "E Ink Spectra 6",
    ],
  },
  {
    id: "E1003",
    kind: "device",
    series: "reterminal",
    name: "reTerminal E1003",
    description: '10.3" touch ePaper dashboard display',
    image: "assets/devices/reterminal-e1003.jpg",
    imageAlt: "reTerminal E1003 product photo",
    flashMethod: "serial",
    specs: [
      '10.3" display',
      "16-level grayscale",
      "Touch",
    ],
  },
  {
    id: "E1004",
    kind: "device",
    series: "reterminal",
    name: "reTerminal E1004",
    description: '13.3" full-color ePaper display',
    image: "assets/devices/reterminal-e1004.jpg",
    imageAlt: "reTerminal E1004 product photo",
    flashMethod: "serial",
    specs: [
      '13.3" display',
      "Full color",
      "E Ink Spectra 6",
    ],
  },
];

// XIAO ePaper DIY Kit driver boards (EE = ESP32-S3, EN = nRF52840).
// XIAO ePaper DIY Kit 驱动板（EE = ESP32-S3，EN = nRF52840）。
const BOARDS = [
  {
    id: "EE02",
    kind: "board",
    series: "EE",
    name: "XIAO ePaper DIY Kit - EE02",
    description: "60-pin FPC driver board for the 13.3\" Spectra 6 panel.",
    chip: "ESP32-S3",
    flashMethod: "serial",
    connector: "60-pin",
    image: "assets/devices/board-ee02.jpg",
    imageAlt: "XIAO ePaper DIY Kit EE02 product photo",
    specs: ["ESP32-S3", "60-pin FPC", "WiFi / BLE"],
  },
  {
    id: "EE03",
    kind: "board",
    series: "EE",
    name: "XIAO ePaper DIY Kit - EE03",
    description: "40-pin FPC driver board for the 10.3\" TTL monochrome panel.",
    chip: "ESP32-S3",
    flashMethod: "serial",
    connector: "40-pin",
    image: "assets/devices/board-ee03.jpg",
    imageAlt: "XIAO ePaper DIY Kit EE03 product photo",
    specs: ["ESP32-S3", "40-pin FPC", "WiFi / BLE"],
  },
  {
    id: "EE04",
    kind: "board",
    series: "EE",
    name: "XIAO ePaper DIY Kit - EE04",
    description: "50-pin + 24-pin dual-connector ESP32-S3 driver board.",
    chip: "ESP32-S3",
    flashMethod: "serial",
    connector: "50-pin + 24-pin",
    image: "assets/devices/board-ee04.jpg",
    imageAlt: "XIAO ePaper DIY Kit EE04 product photo",
    specs: ["ESP32-S3", "50-pin + 24-pin", "WiFi / BLE"],
  },
  {
    id: "EE05",
    kind: "board",
    series: "EE",
    name: "XIAO ePaper DIY Kit - EE05",
    description: "24-pin FPC ESP32-S3 driver board for common SPI panels.",
    chip: "ESP32-S3",
    flashMethod: "serial",
    connector: "24-pin",
    image: "assets/devices/board-ee05.jpg",
    imageAlt: "XIAO ePaper DIY Kit EE05 product photo",
    specs: ["ESP32-S3", "24-pin FPC", "WiFi / BLE"],
  },
  {
    id: "EN04",
    kind: "board",
    series: "EN",
    name: "XIAO ePaper DIY Kit - EN04",
    description: "50-pin + 24-pin dual-connector nRF52840 driver board.",
    chip: "nRF52840",
    flashMethod: "uf2",
    connector: "50-pin + 24-pin",
    uf2VolumeLabel: "XIAO-BOOT",
    image: "assets/devices/board-en04.jpg",
    imageAlt: "XIAO ePaper DIY Kit EN04 product photo",
    specs: ["nRF52840", "50-pin + 24-pin", "BLE", "UF2"],
  },
  {
    id: "EN05",
    kind: "board",
    series: "EN",
    name: "XIAO ePaper DIY Kit - EN05",
    description: "24-pin FPC nRF52840 driver board for common SPI panels.",
    chip: "nRF52840",
    flashMethod: "uf2",
    connector: "24-pin",
    uf2VolumeLabel: "XIAO-BOOT",
    image: "assets/devices/board-en05.jpg",
    imageAlt: "XIAO ePaper DIY Kit EN05 product photo",
    specs: ["nRF52840", "24-pin FPC", "BLE", "UF2"],
  },
];

// Ready-to-use kits and panel products. These are shown before the bare
// driver boards in each hardware series.
// 成品套件与面板产品，在各系列中排在裸驱动板前面。
const KITS = [
  {
    id: "TRMNL_75_OG_KIT",
    kind: "kit",
    series: "EE",
    name: 'TRMNL 7.5" OG DIY Kit',
    description: "Complete TRMNL OG kit with the XIAO ESP32-S3 Plus ePaper display board and a 7.5-inch monochrome panel.",
    chip: "ESP32-S3 Plus",
    flashMethod: "serial",
    connector: "FPC",
    image: "assets/devices/kit-trmnl-75-og.jpg",
    imageAlt: 'TRMNL 7.5" OG DIY Kit',
    specs: ["XIAO ESP32-S3 Plus", '7.5" mono', "800x480", "Kit"],
    productUrl: "https://www.seeedstudio.com/TRMNL-7-5-Inch-OG-DIY-Kit-p-6481.html",
    infoOnly: true,
    infoNote: "This kit uses the XIAO ESP32-S3 Plus ePaper display board. It is listed for reference; the Hub does not yet expose a dedicated firmware target for this board.",
  },
  {
    id: "XIAO_75_EPAPER_PANEL",
    kind: "panel",
    series: "EE",
    name: 'XIAO 7.5" ePaper Panel',
    description: "Assembled 7.5-inch monochrome ePaper display with an integrated XIAO ESP32-C3 controller.",
    chip: "ESP32-C3",
    flashMethod: "serial",
    image: "assets/devices/kit-xiao-75-epaper-panel.jpg",
    imageAlt: 'XIAO 7.5" ePaper Panel',
    specs: ["XIAO ESP32-C3", '7.5" mono', "800x480", "Panel"],
    productUrl: "https://www.seeedstudio.com/XIAO-7-5-ePaper-Panel-p-6416.html",
    infoOnly: true,
    infoNote: "This assembled panel uses an XIAO ESP32-C3 controller. The Hub's current firmware targets are ESP32-S3 based, so no flashable firmware is offered here.",
  },
  {
    id: "OPENDISPLAY_426_MONO_KIT",
    kind: "kit",
    series: "EN",
    name: 'OpenDisplay 4.26" Mono Kit',
    description: "Complete OpenDisplay kit with the XIAO EN05 nRF52840 driver board and a 4.26-inch monochrome panel.",
    chip: "nRF52840",
    flashMethod: "uf2",
    connector: "24-pin",
    uf2VolumeLabel: "XIAO-BOOT",
    image: "assets/devices/kit-opendisplay-426-mono.jpg",
    imageAlt: 'OpenDisplay 4.26" Mono Kit',
    specs: ["XIAO EN05", '4.26" mono', "800x480", "BLE / UF2"],
    productUrl: "https://www.seeedstudio.com/OpenDisplay-4-26-Mono-Kit-p-7032.html",
    boardId: "EN05",
    panelId: "P0426_MONO",
  },
  {
    id: "OPENDISPLAY_73_COLOR_KIT",
    kind: "kit",
    series: "EN",
    name: 'OpenDisplay 7.3" Color Kit',
    description: "Complete OpenDisplay kit with the XIAO EN04 nRF52840 driver board and a 7.3-inch Spectra 6 panel.",
    chip: "nRF52840",
    flashMethod: "uf2",
    connector: "50-pin + 24-pin",
    uf2VolumeLabel: "XIAO-BOOT",
    image: "assets/devices/kit-opendisplay-73-color.jpg",
    imageAlt: 'OpenDisplay 7.3" Color Kit',
    specs: ["XIAO EN04", '7.3" Spectra 6', "800x480", "BLE / UF2"],
    productUrl: "https://www.seeedstudio.com/OpenDisplay-7-3-Color-Kit-p-7031.html",
    boardId: "EN04",
    panelId: "P073_SP6",
  },
];

const HARDWARE_SERIES = [
  {
    id: "reterminal",
    title: "reTerminal",
    description: "All-in-one ePaper terminals with a fixed onboard display.",
  },
  {
    id: "EE",
    title: "EE Series (ESP32-S3)",
    description: "XIAO ESP32-S3 driver boards and ready-to-use kits. Flash over USB serial.",
  },
  {
    id: "EN",
    title: "EN Series (nRF52840)",
    description: "XIAO nRF52840 driver boards and OpenDisplay kits. Flash by dragging a .uf2 file to XIAO-BOOT.",
  },
];

const SPI_COMMON_BOARDS = ["EE04", "EN04", "EE05", "EN05"];
const SPI_WIDE_BOARDS = ["EE04", "EN04"];

// ePaper panels paired with DIY Kit driver boards.
// 与 DIY Kit 驱动板搭配的墨水屏面板。
const PANELS = [
  {
    id: "P075_MONO",
    name: '7.5" Monochrome eInk',
    size: '7.5"',
    colorType: "mono",
    resolution: "800x480",
    interface: "SPI",
    image: "assets/devices/panel-7-5-mono.jpg",
    imageAlt: '7.5" monochrome eInk panel',
    compatibleBoards: [...SPI_COMMON_BOARDS],
  },
  {
    id: "P073_SP6",
    name: '7.3" spectra 6 E-Ink',
    size: '7.3"',
    colorType: "spectra6",
    resolution: "800x480",
    interface: "SPI",
    image: "assets/devices/panel-7-3-spectra6.jpg",
    imageAlt: '7.3" Spectra 6 eInk panel',
    compatibleBoards: [...SPI_WIDE_BOARDS],
  },
  {
    id: "P133_SP6",
    name: '13.3" spectra 6 E-Ink',
    size: '13.3"',
    colorType: "spectra6",
    resolution: "1200x1600",
    interface: "SPI",
    image: "assets/devices/panel-13-3-spectra6.jpg",
    imageAlt: '13.3" Spectra 6 eInk panel',
    compatibleBoards: ["EE02"],
  },
  {
    id: "P103_MONO",
    name: '10.3" Monochrome eInk',
    size: '10.3"',
    colorType: "mono",
    resolution: "1404x1872",
    interface: "TTL",
    image: "assets/devices/panel-10-3-mono.jpg",
    imageAlt: '10.3" monochrome eInk panel',
    compatibleBoards: ["EE03"],
  },
  {
    id: "P0583_MONO",
    name: '5.83" Monochrome eInk',
    size: '5.83"',
    colorType: "mono",
    resolution: "648x480",
    interface: "SPI",
    image: "assets/devices/panel-5-83-mono.jpg",
    imageAlt: '5.83" monochrome eInk panel',
    compatibleBoards: [...SPI_COMMON_BOARDS],
  },
  {
    id: "P0426_MONO",
    name: '4.26" Monochrome ePaper',
    size: '4.26"',
    colorType: "mono",
    resolution: "800x480",
    interface: "SPI",
    image: "assets/devices/panel-4-26-mono.jpg",
    imageAlt: '4.26" monochrome ePaper panel',
    compatibleBoards: [...SPI_COMMON_BOARDS],
  },
  {
    id: "P042_MONO",
    name: '4.2" Monochrome eInk',
    size: '4.2"',
    colorType: "mono",
    resolution: "400x300",
    interface: "SPI",
    image: "assets/devices/panel-4-2-mono.jpg",
    imageAlt: '4.2" monochrome eInk panel',
    compatibleBoards: [...SPI_COMMON_BOARDS],
  },
  {
    id: "P029_MONO",
    name: '2.9" Monochrome eInk',
    size: '2.9"',
    colorType: "mono",
    resolution: "296x128",
    interface: "SPI",
    image: "assets/devices/panel-2-9-mono.jpg",
    imageAlt: '2.9" monochrome eInk panel',
    compatibleBoards: [...SPI_COMMON_BOARDS],
  },
  {
    id: "P029_QUAD",
    name: '2.9" Quadruple Color eInk',
    size: '2.9"',
    colorType: "quad",
    resolution: "128x296",
    interface: "SPI",
    image: "assets/devices/panel-2-9-quad.jpg",
    imageAlt: '2.9" quadruple color eInk panel',
    compatibleBoards: [...SPI_COMMON_BOARDS],
  },
  {
    id: "P029_FLEX",
    name: '2.9" Flexible Monochrome eInk',
    size: '2.9"',
    colorType: "mono",
    resolution: "296x128",
    interface: "SPI",
    flexible: true,
    image: "assets/devices/panel-2-9-flex.jpg",
    imageAlt: '2.9" flexible monochrome eInk panel',
    compatibleBoards: [...SPI_COMMON_BOARDS],
  },
  {
    id: "P0213_MONO",
    name: '2.13" Monochrome eInk',
    size: '2.13"',
    colorType: "mono",
    resolution: "122x250",
    interface: "SPI",
    image: "assets/devices/panel-2-13-mono.jpg",
    imageAlt: '2.13" monochrome eInk panel',
    compatibleBoards: [...SPI_COMMON_BOARDS],
  },
  {
    id: "P0213_QUAD",
    name: '2.13" Quadruple Color eInk',
    size: '2.13"',
    colorType: "quad",
    resolution: "122x250",
    interface: "SPI",
    image: "assets/devices/panel-2-13-quad.jpg",
    imageAlt: '2.13" quadruple color eInk panel',
    compatibleBoards: [...SPI_COMMON_BOARDS],
  },
  {
    id: "P0213_FLEX",
    name: '2.13" Flexible Monochrome eInk',
    size: '2.13"',
    colorType: "mono",
    resolution: "212x104",
    interface: "SPI",
    flexible: true,
    image: "assets/devices/panel-2-13-flex.jpg",
    imageAlt: '2.13" flexible monochrome eInk panel',
    compatibleBoards: [...SPI_COMMON_BOARDS],
  },
  {
    id: "P0154_MONO",
    name: '1.54" Monochrome eInk',
    size: '1.54"',
    colorType: "mono",
    resolution: "200x200",
    interface: "SPI",
    image: "assets/devices/panel-1-54-mono.jpg",
    imageAlt: '1.54" monochrome eInk panel',
    compatibleBoards: [...SPI_COMMON_BOARDS],
  },
];

const DIY_KIT_BOARD_IDS = BOARDS.map((board) => board.id);

// Looks up a reTerminal device or DIY Kit driver board by id.
// 按 id 查找 reTerminal 整机或 DIY Kit 驱动板。
function getHardware(hardwareId) {
  const id = String(hardwareId || "");
  if (!id) return null;
  return DEVICES.find((device) => device.id === id)
    || KITS.find((kit) => kit.id === id)
    || BOARDS.find((board) => board.id === id)
    || [...DEVICES, ...KITS, ...BOARDS].find(
      (item) => item.id.toLowerCase() === id.toLowerCase()
    )
    || null;
}

// Kits map to a real driver board and, when bundled, a fixed panel.
function getEffectiveBoardId(hardwareOrId) {
  const hardware = typeof hardwareOrId === "string" ? getHardware(hardwareOrId) : hardwareOrId;
  return hardware?.boardId || hardware?.id || "";
}

function getEffectivePanelId(hardwareOrId) {
  const hardware = typeof hardwareOrId === "string" ? getHardware(hardwareOrId) : hardwareOrId;
  return hardware?.panelId || "";
}

function getBoard(boardId) {
  return BOARDS.find((board) => board.id === boardId) || null;
}

function getPanel(panelId) {
  return PANELS.find((panel) => panel.id === panelId) || null;
}

function isDriverBoard(hardware) {
  return hardware?.kind === "board"
    || (hardware?.kind === "kit" && Boolean(hardware.boardId));
}

// Returns panels compatible with a board, optionally narrowed by firmware.
// 返回与板子兼容的屏幕；若固件声明了 compatiblePanels，再进一步收窄。
function getCompatiblePanels(boardId, firmwareOption) {
  if (!boardId) return [];
  const hardware = getHardware(boardId);
  const effectiveBoardId = hardware?.boardId || boardId;
  let panels = PANELS.filter((panel) => panel.compatibleBoards.includes(effectiveBoardId));
  if (hardware?.panelId) {
    panels = panels.filter((panel) => panel.id === hardware.panelId);
  }
  if (Array.isArray(firmwareOption?.compatiblePanels) && firmwareOption.compatiblePanels.length) {
    const allowed = new Set(firmwareOption.compatiblePanels);
    panels = panels.filter((panel) => allowed.has(panel.id));
  }
  return panels.slice().sort((a, b) => {
    const sizeA = parseFloat(a.size) || 0;
    const sizeB = parseFloat(b.size) || 0;
    return sizeB - sizeA;
  });
}

// Resolves the published firmware id for a board + panel combination.
// DIY Kit firmware is compiled per pairing, e.g. XIAO_EPaper_Hello_EE04_P075_MONO.
// 解析「板 + 屏」组合对应的固件 id。DIY Kit 固件按组合各自编译。
function resolveComboFirmwareId(firmwareOption, boardId, panelId) {
  if (!firmwareOption?.comboPattern) return firmwareOption?.id || "";
  if (!boardId || !panelId) return "";
  return firmwareOption.comboPattern
    .replace("{board}", boardId)
    .replace("{panel}", panelId);
}

// Groups supported hardware ids into reTerminal / EE / EN rows for Step 1.
// 将 supportedDevices 按 reTerminal / EE / EN 分组，供 Step 1 渲染。
function groupSupportedHardware(hardwareIds) {
  const items = (hardwareIds || []).map(getHardware).filter(Boolean);
  return HARDWARE_SERIES.map((series) => ({
    ...series,
    items: items.filter((item) => item.series === series.id),
  })).filter((group) => group.items.length > 0);
}

// Returns the platform workflows available for one hardware id.
// 返回指定硬件可使用的平台工作流。
function getCompatiblePlatforms(hardwareId) {
  if (!hardwareId) return [];
  const hardware = getHardware(hardwareId);
  const effectiveId = hardware?.boardId || hardwareId;
  return PLATFORM_CARDS.filter((platform) =>
    platform.supportedDevices.includes(effectiveId)
  );
}

const PLATFORM_GROUPS = [
  {
    id: "official",
    title: "Official Platforms",
    description: "Start from supported ecosystem firmware and product workflows.",
  },
  {
    id: "community",
    title: "Community Projects",
    description: "Explore contributed examples that build on the official device stack.",
  },
];

const PLATFORM_CARDS = [
  {
    id: "base",
    group: "official",
    name: "Arduino",
    tagline: "Product bring-up demos for first-time hardware checks.",
    wiki: {
      label: "Wiki",
      url: "https://wiki.seeedstudio.com/epaper_work_with_arduino/",
    },
    description:
      "Use Arduino firmware when you want to verify core hardware quickly: RTC, low-power mode, microphone recording, touch, and display behavior.",
    logo: "assets/platforms/arduino-logo.png",
    preview: "assets/platforms/base-preview.svg?v=20260604-platform-art",
    previewAlt: "Basic firmware setup preview",
    accent: "#004966",
    highlight: "#8FC31F",
    supportedDevices: ["E1001", "E1002", "E1003", "E1004", ...DIY_KIT_BOARD_IDS],
    installReady: true,
    bullets: [
      "Fast product smoke tests",
      "No ecosystem account required",
      "Good starting point before advanced integrations",
    ],
    versions: [
      {
        version: "1.0.0",
        label: "Stable",
      },
    ],
    configFields: [],
    firmwareOptions: [
      {
        id: "XIAO_EPaper_Hello",
        comboPattern: "XIAO_EPaper_Hello_{board}_{panel}",
        name: "Hello ePaper",
        description:
          "Smoke-test firmware for XIAO ePaper DIY Kit boards. Each board + panel pairing has its own pre-built firmware; select your panel in Step 2 and the Hub picks the matching build.",
        category: "Display",
        compatible: [...DIY_KIT_BOARD_IDS],
        flashNotes: [
          {
            type: "info",
            text: "EE boards flash over USB serial. EN boards use UF2: double-tap reset until the XIAO-BOOT drive appears, then download and copy the .uf2 file.",
          },
        ],
      },
      {
        id: "RTC_PCF8563",
        name: "RTC Clock Demo",
        description: "Read and write the onboard PCF8563 real-time clock.",
        category: "Peripheral",
        compatible: ["E1001", "E1002", "E1003", "E1004"],
        notes: [
          { type: "warning", text: "Install a CR1220 coin cell battery in the RTC slot before flashing — without it, the clock resets every time the board loses power." },
          { type: "info", text: "First flash: the firmware automatically writes the build timestamp to the RTC. Subsequent reboots: the stored time is preserved (battery must be installed). The clock prints every second on Serial1 (GPIO43 TX, 115200 baud)." },
        ],
      },
      {
        id: "LowPower_DeepSleep",
        name: "Deep Sleep Demo",
        description: "Enter ESP32-S3 deep sleep and wake on button press.",
        category: "Power",
        compatible: ["E1001", "E1002", "E1003", "E1004"],
      },
      {
        id: "MicRecordToSD_E1001",
        name: "Microphone Recording",
        description: "Records audio from the onboard PDM microphone and saves it as a WAV file on the MicroSD card. Press the green KEY0 button once to start recording; press it again to stop. The LED blinks while recording is in progress.",
        category: "Audio",
        compatible: ["E1001", "E1002"],
      },
      {
        id: "MicRecordToSD_E1003",
        name: "Microphone Recording",
        description: "Records audio from the onboard PDM microphone and saves it as a WAV file on the MicroSD card. Press the green KEY0 button once to start recording; press it again to stop. The LED blinks while recording is in progress.",
        category: "Audio",
        compatible: ["E1003"],
      },
      {
        id: "E1003_TouchDraw",
        name: "Touch Draw",
        description: "Draw dots on the E1003 ePaper display from touch input.",
        category: "Display",
        compatible: ["E1003"],
      },
      {
        id: "LED_Control_E1001",
        name: "LED Blink Demo",
        description: "Toggle the onboard LED with 1-second intervals.",
        category: "Peripheral",
        compatible: ["E1001", "E1002"],
      },
      {
        id: "LED_Control_E1003",
        name: "LED Blink Demo",
        description: "Toggle the onboard LED with 1-second intervals.",
        category: "Peripheral",
        compatible: ["E1003"],
      },
      {
        id: "LED_Control_E1004",
        name: "LED Blink Demo",
        description: "Toggle the onboard LED with 1-second intervals.",
        category: "Peripheral",
        compatible: ["E1004"],
      },
      {
        id: "Buzzer_Control",
        name: "Buzzer Alert Demo",
        description: "Play basic alert tones: single beep, double beep, and alarm.",
        category: "Peripheral",
        compatible: ["E1001", "E1002", "E1003", "E1004"],
      },
      {
        id: "Buzzer_Music",
        name: "Buzzer Music Tones",
        description: "Play musical note arpeggios using the onboard buzzer.",
        category: "Peripheral",
        compatible: ["E1001", "E1002", "E1003", "E1004"],
      },
      {
        id: "UserButtons",
        name: "Button Press Demo",
        description: "Detect and report presses on all three user buttons.",
        category: "Peripheral",
        compatible: ["E1001", "E1002", "E1003", "E1004"],
      },
      {
        id: "Battery_Monitor",
        name: "Battery Voltage Monitor",
        description: "Read and display the battery voltage via ADC.",
        category: "Power",
        compatible: ["E1001", "E1002", "E1003", "E1004"],
      },
      {
        id: "MicroSD_ListFiles",
        name: "MicroSD File Listing",
        description: "Mount the MicroSD card and list files to serial output.",
        category: "Peripheral",
        compatible: ["E1001", "E1002", "E1003", "E1004"],
      },
      {
        id: "GxEPD2_reTerminal_E1001",
        name: "Display Demo (GxEPD2)",
        description: "Six-screen B&W demo: splash, system info, typography, geometry, patterns, dashboard.",
        category: "Display",
        compatible: ["E1001"],
        notes: [
          { type: "warning", text: "If a MicroSD card is inserted, the display may not work due to SPI bus conflict. Please remove the SD card before flashing this firmware." },
        ],
      },
      {
        id: "GxEPD2_reTerminal_E1002",
        name: "Color Display Demo (GxEPD2)",
        description: "Six-screen 6-color demo showcasing the full color palette and patterns.",
        category: "Display",
        compatible: ["E1002"],
        notes: [
          { type: "warning", text: "If a MicroSD card is inserted, the display may not work due to SPI bus conflict. Please remove the SD card before flashing this firmware." },
        ],
      },
      {
        id: "GxEPD2_reTerminal_E1003",
        name: "Display Demo (GxEPD2)",
        description: "Six-screen monochrome demo optimized for the 10.3\" 1872x1404 panel.",
        category: "Display",
        compatible: ["E1003"],
      },
      {
        id: "GxEPD2_reTerminal_E1004",
        name: "Color Display Demo (GxEPD2)",
        description: "Six-screen 6-color demo for the 13.3\" dual-chip Spectra 6 panel.",
        category: "Display",
        compatible: ["E1004"],
      },
      {
        id: "GxEPD2_reTerminal_E1001_Gray4",
        name: "4-Level Grayscale Demo (Adafruit GFX)",
        description: "Four grayscale bands and concentric circles on the E1001 panel. Uses Adafruit_GFX canvas with raw SPI register access.",
        category: "Display",
        compatible: ["E1001"],
        notes: [
          { type: "warning", text: "If a MicroSD card is inserted, the display may not work due to SPI bus conflict. Please remove the SD card before flashing this firmware." },
        ],
      },
      {
        id: "Seeed_GFX_E1001_Gray4",
        name: "4-Level Grayscale Demo (Seeed GFX)",
        description: "Four horizontal grayscale bands on the E1001 panel using the Seeed_GFX / TFT_eSPI high-level EPaper API.",
        category: "Display",
        compatible: ["E1001"],
        notes: [
          { type: "warning", text: "If a MicroSD card is inserted, the display may not work due to SPI bus conflict. Please remove the SD card before flashing this firmware." },
        ],
      },
      {
        id: "GxEPD2_reTerminal_E1003_Gray16",
        name: "16-Level Grayscale Demo",
        description: "Sixteen grayscale bands and gradient bar on the E1003 IT8951 panel.",
        category: "Display",
        compatible: ["E1003"],
      },
      {
        id: "E1001_ChineseTextDemo",
        name: "Chinese Text Demo",
        description: "Load a TrueType font from SPIFFS and render UTF-8 Chinese text on the E1001 ePaper display via OpenFontRender.",
        category: "Display",
        compatible: ["E1001"],
        notes: [
          { type: "info", text: "The embedded Chinese font (~2.2 MB) is flashed to a SPIFFS partition together with the firmware. Test strings appear on screen; check Serial1 (GPIO43 TX, 115200 baud) for status." },
        ],
      },
      {
        id: "E1002_ChineseTextDemo",
        name: "Chinese Text Demo",
        description: "Load a TrueType font from SPIFFS and render UTF-8 Chinese text on the E1002 ePaper display via OpenFontRender.",
        category: "Display",
        compatible: ["E1002"],
        notes: [
          { type: "info", text: "The embedded Chinese font (~2.2 MB) is flashed to a SPIFFS partition together with the firmware. Test strings appear on screen; check Serial1 (GPIO43 TX, 115200 baud) for status." },
        ],
      },
      {
        id: "E1003_ChineseTextDemo",
        name: "Chinese Text Demo",
        description: "Load a TrueType font from SPIFFS and render UTF-8 Chinese text on the E1003 ePaper display via OpenFontRender.",
        category: "Display",
        compatible: ["E1003"],
        notes: [
          { type: "info", text: "The embedded Chinese font (~2.2 MB) is flashed to a SPIFFS partition together with the firmware. Test strings appear on screen; check Serial1 (GPIO43 TX, 115200 baud) for status." },
        ],
      },
      {
        id: "E1004_ChineseTextDemo",
        name: "Chinese Text Demo",
        description: "Load a TrueType font from SPIFFS and render UTF-8 Chinese text on the E1004 ePaper display via OpenFontRender.",
        category: "Display",
        compatible: ["E1004"],
        notes: [
          { type: "info", text: "The embedded Chinese font (~2.2 MB) is flashed to a SPIFFS partition together with the firmware. Test strings appear on screen; check Serial1 (GPIO43 TX, 115200 baud) for status." },
        ],
      },
      {
        id: "SHT4x_Sensor",
        name: "Temperature & Humidity Sensor",
        description: "Read temperature and humidity from the SHT40 sensor via I2C every 5 seconds.",
        category: "Peripheral",
        compatible: ["E1001", "E1002", "E1003", "E1004"],
        notes: [
          { type: "info", text: "An SHT40 sensor must be connected to the I2C Grove port (SDA=GPIO19, SCL=GPIO20). Readings print every 5 seconds on Serial1 (GPIO43 TX, 115200 baud)." },
        ],
      },
      {
        id: "SD_ImagePipeline_E1001_BW",
        name: "SD Image Display (B&W)",
        description: "Load a JPEG/PNG from MicroSD and render it on the E1001 panel with dithering.",
        category: "Display",
        compatible: ["E1001"],
        configFields: [
          { id: "cfgImagePath", nvsKey: "imagePath", nvsType: "string", label: "Image file path", type: "text", defaultValue: "/img/demo.jpg", placeholder: "/img/demo.jpg" },
          { id: "cfgDither", nvsKey: "dither", nvsType: "i32", label: "Dithering algorithm", type: "select", defaultValue: 2, options: [{ value: 0, label: "None" }, { value: 1, label: "Bayer 8x8" }, { value: 2, label: "Floyd-Steinberg" }, { value: 3, label: "Jarvis-Judice-Ninke" }, { value: 4, label: "Atkinson" }] },
          { id: "cfgGamma", nvsKey: "gamma", nvsType: "float", label: "Gamma correction", type: "number", defaultValue: 1.0, min: 0.1, max: 3.0, step: 0.1 },
          { id: "cfgInvert", nvsKey: "invert", nvsType: "u8", label: "Invert black/white", type: "checkbox", defaultValue: 0 },
          { id: "cfgAnchor", nvsKey: "anchor", nvsType: "i32", label: "Image position", type: "select", defaultValue: 4, options: [{ value: 0, label: "Top-Left" }, { value: 1, label: "Top-Center" }, { value: 2, label: "Top-Right" }, { value: 3, label: "Middle-Left" }, { value: 4, label: "Center" }, { value: 5, label: "Middle-Right" }, { value: 6, label: "Bottom-Left" }, { value: 7, label: "Bottom-Center" }, { value: 8, label: "Bottom-Right" }] },
          { id: "cfgFitMode", nvsKey: "fitMode", nvsType: "i32", label: "Scaling mode", type: "select", defaultValue: 2, options: [{ value: 0, label: "Original size" }, { value: 1, label: "Fit to screen" }, { value: 2, label: "Custom scale" }] },
          { id: "cfgScale", nvsKey: "scale", nvsType: "float", label: "Scale factor", type: "number", defaultValue: 0.7, min: 0.1, max: 2.0, step: 0.1 },
        ],
        notes: [
          { type: "warning", text: "Place a JPEG or PNG image at /img/demo.jpg on the MicroSD card before flashing." },
          { type: "info", text: "Supports Floyd-Steinberg, Bayer, Jarvis, and Atkinson dithering. Configure before flashing in Firmware Hub." },
        ],
      },
      {
        id: "SD_ImagePipeline_E1001_Gray4",
        name: "SD Image Display (4-Gray)",
        description: "Load a JPEG/PNG from MicroSD and render it in 4-level grayscale on the E1001 panel.",
        category: "Display",
        compatible: ["E1001"],
        configFields: [
          { id: "cfgImagePath", nvsKey: "imagePath", nvsType: "string", label: "Image file path", type: "text", defaultValue: "/img/demo.jpg", placeholder: "/img/demo.jpg" },
          { id: "cfgDither", nvsKey: "dither", nvsType: "i32", label: "Dithering algorithm", type: "select", defaultValue: 2, options: [{ value: 0, label: "None" }, { value: 1, label: "Bayer 8x8" }, { value: 2, label: "Floyd-Steinberg" }, { value: 3, label: "Jarvis-Judice-Ninke" }, { value: 4, label: "Atkinson" }] },
          { id: "cfgGamma", nvsKey: "gamma", nvsType: "float", label: "Gamma correction", type: "number", defaultValue: 1.0, min: 0.1, max: 3.0, step: 0.1 },
          { id: "cfgAnchor", nvsKey: "anchor", nvsType: "i32", label: "Image position", type: "select", defaultValue: 4, options: [{ value: 0, label: "Top-Left" }, { value: 1, label: "Top-Center" }, { value: 2, label: "Top-Right" }, { value: 3, label: "Middle-Left" }, { value: 4, label: "Center" }, { value: 5, label: "Middle-Right" }, { value: 6, label: "Bottom-Left" }, { value: 7, label: "Bottom-Center" }, { value: 8, label: "Bottom-Right" }] },
          { id: "cfgFitMode", nvsKey: "fitMode", nvsType: "i32", label: "Scaling mode", type: "select", defaultValue: 2, options: [{ value: 0, label: "Original size" }, { value: 1, label: "Fit to screen" }, { value: 2, label: "Custom scale" }] },
          { id: "cfgScale", nvsKey: "scale", nvsType: "float", label: "Scale factor", type: "number", defaultValue: 0.7, min: 0.1, max: 2.0, step: 0.1 },
        ],
        notes: [
          { type: "warning", text: "Place a JPEG or PNG image at /img/demo.jpg on the MicroSD card before flashing." },
        ],
      },
      {
        id: "SD_ImagePipeline_E1002",
        name: "SD Image Display (Color)",
        description: "Load a JPEG/PNG from MicroSD and render it in 6-color on the E1002 Spectra 6 panel.",
        category: "Display",
        compatible: ["E1002"],
        configFields: [
          { id: "cfgImagePath", nvsKey: "imagePath", nvsType: "string", label: "Image file path", type: "text", defaultValue: "/img/demo.jpg", placeholder: "/img/demo.jpg" },
          { id: "cfgDither", nvsKey: "dither", nvsType: "i32", label: "Dithering algorithm", type: "select", defaultValue: 2, options: [{ value: 0, label: "None" }, { value: 1, label: "Bayer 8x8" }, { value: 2, label: "Floyd-Steinberg" }, { value: 3, label: "Jarvis-Judice-Ninke" }, { value: 4, label: "Atkinson" }] },
          { id: "cfgGamma", nvsKey: "gamma", nvsType: "float", label: "Gamma correction", type: "number", defaultValue: 1.0, min: 0.1, max: 3.0, step: 0.1 },
          { id: "cfgAnchor", nvsKey: "anchor", nvsType: "i32", label: "Image position", type: "select", defaultValue: 4, options: [{ value: 0, label: "Top-Left" }, { value: 1, label: "Top-Center" }, { value: 2, label: "Top-Right" }, { value: 3, label: "Middle-Left" }, { value: 4, label: "Center" }, { value: 5, label: "Middle-Right" }, { value: 6, label: "Bottom-Left" }, { value: 7, label: "Bottom-Center" }, { value: 8, label: "Bottom-Right" }] },
          { id: "cfgFitMode", nvsKey: "fitMode", nvsType: "i32", label: "Scaling mode", type: "select", defaultValue: 2, options: [{ value: 0, label: "Original size" }, { value: 1, label: "Fit to screen" }, { value: 2, label: "Custom scale" }] },
          { id: "cfgScale", nvsKey: "scale", nvsType: "float", label: "Scale factor", type: "number", defaultValue: 0.7, min: 0.1, max: 2.0, step: 0.1 },
        ],
        notes: [
          { type: "warning", text: "Place a JPEG or PNG image at /img/demo.jpg on the MicroSD card before flashing." },
        ],
      },
      {
        id: "SD_ImagePipeline_E1003",
        name: "SD Image Display (16-Gray)",
        description: "Load a JPEG/PNG from MicroSD and render it in 16-level grayscale on the E1003 panel.",
        category: "Display",
        compatible: ["E1003"],
        configFields: [
          { id: "cfgImagePath", nvsKey: "imagePath", nvsType: "string", label: "Image file path", type: "text", defaultValue: "/img/demo.jpg", placeholder: "/img/demo.jpg" },
          { id: "cfgDither", nvsKey: "dither", nvsType: "i32", label: "Dithering algorithm", type: "select", defaultValue: 2, options: [{ value: 0, label: "None" }, { value: 1, label: "Bayer 8x8" }, { value: 2, label: "Floyd-Steinberg" }, { value: 3, label: "Jarvis-Judice-Ninke" }, { value: 4, label: "Atkinson" }] },
          { id: "cfgGamma", nvsKey: "gamma", nvsType: "float", label: "Gamma correction", type: "number", defaultValue: 1.0, min: 0.1, max: 3.0, step: 0.1 },
          { id: "cfgAnchor", nvsKey: "anchor", nvsType: "i32", label: "Image position", type: "select", defaultValue: 4, options: [{ value: 0, label: "Top-Left" }, { value: 1, label: "Top-Center" }, { value: 2, label: "Top-Right" }, { value: 3, label: "Middle-Left" }, { value: 4, label: "Center" }, { value: 5, label: "Middle-Right" }, { value: 6, label: "Bottom-Left" }, { value: 7, label: "Bottom-Center" }, { value: 8, label: "Bottom-Right" }] },
          { id: "cfgFitMode", nvsKey: "fitMode", nvsType: "i32", label: "Scaling mode", type: "select", defaultValue: 0, options: [{ value: 0, label: "Original size" }, { value: 1, label: "Fit to screen" }, { value: 2, label: "Custom scale" }] },
          { id: "cfgScale", nvsKey: "scale", nvsType: "float", label: "Scale factor", type: "number", defaultValue: 1.0, min: 0.1, max: 2.0, step: 0.1 },
        ],
        notes: [
          { type: "warning", text: "Place a JPEG or PNG image at /img/demo.jpg on the MicroSD card before flashing." },
        ],
      },
      {
        id: "SD_ImagePipeline_E1004",
        name: "SD Image Display (Color)",
        description: "Load a JPEG/PNG from MicroSD and render it in 6-color on the E1004 Spectra 6 panel.",
        category: "Display",
        compatible: ["E1004"],
        configFields: [
          { id: "cfgImagePath", nvsKey: "imagePath", nvsType: "string", label: "Image file path", type: "text", defaultValue: "/img/demo.jpg", placeholder: "/img/demo.jpg" },
          { id: "cfgDither", nvsKey: "dither", nvsType: "i32", label: "Dithering algorithm", type: "select", defaultValue: 1, options: [{ value: 0, label: "None" }, { value: 1, label: "Bayer 8x8" }, { value: 2, label: "Floyd-Steinberg" }, { value: 3, label: "Jarvis-Judice-Ninke" }, { value: 4, label: "Atkinson" }] },
          { id: "cfgGamma", nvsKey: "gamma", nvsType: "float", label: "Gamma correction", type: "number", defaultValue: 1.0, min: 0.1, max: 3.0, step: 0.1 },
          { id: "cfgAnchor", nvsKey: "anchor", nvsType: "i32", label: "Image position", type: "select", defaultValue: 4, options: [{ value: 0, label: "Top-Left" }, { value: 1, label: "Top-Center" }, { value: 2, label: "Top-Right" }, { value: 3, label: "Middle-Left" }, { value: 4, label: "Center" }, { value: 5, label: "Middle-Right" }, { value: 6, label: "Bottom-Left" }, { value: 7, label: "Bottom-Center" }, { value: 8, label: "Bottom-Right" }] },
          { id: "cfgFitMode", nvsKey: "fitMode", nvsType: "i32", label: "Scaling mode", type: "select", defaultValue: 0, options: [{ value: 0, label: "Original size" }, { value: 1, label: "Fit to screen" }, { value: 2, label: "Custom scale" }] },
          { id: "cfgScale", nvsKey: "scale", nvsType: "float", label: "Scale factor", type: "number", defaultValue: 1.0, min: 0.1, max: 2.0, step: 0.1 },
        ],
        notes: [
          { type: "warning", text: "Place a JPEG or PNG image at /img/demo.jpg on the MicroSD card before flashing." },
        ],
      },
      {
        id: "E1003_SDcard_Slideshow",
        name: "SD Card Slideshow (16-Gray)",
        description: "Play every JPEG/PNG/BMP in /img as a timed slideshow on the E1003 16-level grayscale panel, with page-turn keys and a built-in Wi-Fi upload page.",
        category: "Display",
        compatible: ["E1003"],
        notes: [
          { type: "warning", text: "Format the MicroSD card as FAT32 and copy photos to /img before flashing. With the default Floyd-Steinberg dithering, pre-scale photos to about 1100x825 or smaller to stay within the 8 MB PSRAM budget." },
          { type: "info", text: "Left key = next slide, middle key = previous slide. Hold the right key for 2 seconds to enter Wi-Fi upload mode (access point E1003-Photo / e1003photo, open http://192.168.4.1), then hold it again to exit and reboot." },
          { type: "info", text: "The upload page downsizes photos in the browser before sending, so a card reader is not required. Supported formats: baseline JPEG, PNG, and BMP." },
        ],
      },
      {
        id: "E1001_FullScreen_Color_Test",
        name: "Full-Screen Color Test (Black/White)",
        description: "Cycle full-screen black and white patterns on the E1001 7.5-inch monochrome panel to check for stuck pixels, stripes, ghosting, and refresh defects.",
        category: "Display",
        compatible: ["E1001"],
        defaultVersion: "1.0.0",
        recommendedInstallMode: "erase",
        notes: [
          { type: "info", text: "Press any of the three onboard keys (GPIO3/4/5) or send a character over the 115200 serial log to advance between black and white. A full refresh takes about 2.8 seconds." },
          { type: "info", text: "The firmware does not auto-advance, so each color stays until the next input." },
          { type: "info", text: "Use Erase + flash when switching from another OTA-capable firmware." },
        ],
      },
      {
        id: "E1002_FullScreen_Color_Test",
        name: "Full-Screen Color Test (6-Color)",
        description: "Cycle full-screen black, white, red, yellow, green, and blue on the E1002 Spectra 6 panel to check for missing inks, color shifts, stripes, and ghosting.",
        category: "Display",
        compatible: ["E1002"],
        defaultVersion: "1.0.0",
        recommendedInstallMode: "erase",
        notes: [
          { type: "warning", text: "Each full-color refresh takes about 32 seconds; the panel is not frozen." },
          { type: "info", text: "Press any of the three onboard keys (GPIO3/4/5) or send a character over the 115200 serial log to advance. The sequence is black, white, red, yellow, green, blue, then back to black." },
          { type: "info", text: "The firmware does not auto-advance, so each color stays until the next input." },
          { type: "info", text: "Use Erase + flash when switching from another OTA-capable firmware." },
        ],
      },
    ],
  },
  {
    id: "epaper-photo-slideshow",
    group: "official",
    name: "ePaper Photo Slideshow",
    tagline: "Turn an SD card of photos into a Wi-Fi-updatable ePaper frame.",
    source: {
      label: "Demo source",
      url: "https://github.com/Seeed-Projects/OSHW-reTerminal-Series-E-D/tree/main/examples/base",
    },
    description:
      "A self-contained photo-frame firmware for the E1002 and E1004 Spectra 6 panels. It cycles through JPG, PNG, and BMP files in /img, opens a Wi-Fi access point for browser uploads, and can use deep sleep between slides.",
    logo: "assets/platforms/photo-slideshow-logo.svg",
    preview: "assets/platforms/photo-slideshow-preview.jpg",
    previewAlt: "ePaper Photo Slideshow cover",
    accent: "#1A1A1A",
    highlight: "#FFD800",
    supportedDevices: ["E1002", "E1004"],
    installReady: true,
    detailTags: ["SD card", "Wi-Fi upload", "Battery", "Deep sleep"],
    bullets: [
      "Timed slideshow from /img on MicroSD",
      "Wi-Fi access point with browser upload and preview",
      "Content-aware dithering keeps text and UI crisp",
      "Battery badge and deep sleep for long-running frames",
    ],
    versions: [
      {
        version: "1.0.0",
        label: "v1.0",
      },
    ],
    configFields: [],
    firmwareOptions: [
      {
        id: "E1002_SDcard_Slideshow",
        name: "ePaper Photo Slideshow",
        description: "SD-card slideshow with Wi-Fi upload for the E1002 7.3-inch Spectra 6 panel.",
        category: "Display",
        compatible: ["E1002"],
        defaultVersion: "1.0.0",
        recommendedInstallMode: "erase",
        notes: [
          { type: "warning", text: "Use Erase + flash when switching from another OTA-capable firmware; Standard flash may leave the previous OTA slot selected." },
          { type: "info", text: "Put JPG/PNG/BMP photos in /img on a FAT32 MicroSD card. Left key = next slide, middle key = previous. Hold the right key for 2 seconds to open the Wi-Fi upload page." },
          { type: "info", text: "Wi-Fi access point: E1002-Photo / e1002photo at http://192.168.4.1. Auto-advance is adjustable from 1 minute to 24 hours; intervals of 5 minutes or longer use deep sleep. With no battery detected (USB power), deep sleep is disabled and the frame stays awake." },
          { type: "info", text: "Hardware-verified on E1002: startup, slideshow, battery badge, and deep sleep." },
        ],
      },
      {
        id: "E1004_SDcard_Slideshow",
        name: "ePaper Photo Slideshow",
        description: "SD-card slideshow with Wi-Fi upload for the E1004 13.3-inch Spectra 6 panel.",
        category: "Display",
        compatible: ["E1004"],
        defaultVersion: "1.0.0",
        recommendedInstallMode: "erase",
        notes: [
          { type: "warning", text: "Use Erase + flash when switching from another OTA-capable firmware; Standard flash may leave the previous OTA slot selected." },
          { type: "info", text: "Put JPG/PNG/BMP photos in /img on a FAT32 MicroSD card. Right key = next slide, middle key = previous. Hold the left key for 2 seconds to open the Wi-Fi upload page." },
          { type: "info", text: "Wi-Fi access point: E1004-Photo / e1004photo at http://192.168.4.1. Auto-advance is adjustable from 1 minute to 24 hours; intervals of 5 minutes or longer use deep sleep. With no battery detected (USB power), deep sleep is disabled and the frame stays awake." },
          { type: "info", text: "Uploads are prepared at up to 1110x1482, so a small border remains; the panel is not filled edge to edge." },
          { type: "warning", text: "The E1004 1.0 build is compile-verified; hardware validation is still pending." },
        ],
      },
    ],
    usageGuide: {
      intro: "The same slideshow features are available on the E1002 (7.3-inch) and E1004 (13.3-inch). Both use six-color Spectra 6 panels, so photos render in poster style. The key layouts are mirrored, so check the device section below.",
      steps: [
        { title: "Prepare the SD card", text: "Format a microSD card as FAT32 (up to 64 GB), create a folder named /img at the root, and copy JPG, PNG, or BMP photos into it. Slides play in filename order; up to 128 files are indexed. If /img has no supported images, the card root is scanned next." },
        { title: "Power on and wait for the first slide", text: "Insert the card and power on over USB-C or battery. The first slide appears after a full panel refresh, about 25 seconds on E1002 and 30 seconds on E1004. Keys do not respond while the panel is refreshing." },
        { title: "No card? Insert one and wait", text: "Without a card the panel shows NO SD CARD and keeps polling. Insert a FAT32 card and the slideshow starts by itself; no reset is needed. If a mounted card has no supported images, the board enters Wi-Fi upload mode." },
        { title: "Set the auto-advance interval", text: "Open the upload page and set 1 minute to 24 hours (default 60 seconds). The interval is stored in NVS, survives reboots and power loss, and takes effect after leaving upload mode. A manual page turn restarts the timer." },
        { title: "Use deep sleep for long intervals", text: "At intervals of 5 minutes or longer the board refreshes one slide per wake and deep-sleeps between slides. With no battery detected (USB power) deep sleep is disabled and the frame stays awake; with a battery fitted the interval still triggers sleep, even when USB is also connected. A wake cycle takes about 30-45 seconds. Any key wakes the board, but the first press only wakes it; press again within 30 seconds to page, or hold the upload key." },
        { title: "Upload photos over Wi-Fi", text: "Hold the upload key for 2 seconds, join the access point shown below, and open http://192.168.4.1. The page defaults to English; use the EN/中文 switch in the top-right corner to change language. Select or drag photos, preview them, and apply the interval. Hold the exit keys for 1.5 seconds to return to the slideshow; the board reboots and rescans the card." },
        { title: "Wi-Fi only, no card reader", text: "Photos transfer over Wi-Fi only. The USB-C port is a CH340 serial bridge, not a mass-storage interface, so the board does not appear as a USB card reader." },
      ],
      devices: {
        E1002: {
          facts: [
            { label: "Access point", value: "E1002-Photo / e1002photo" },
            { label: "Upload page", value: "http://192.168.4.1" },
            { label: "Upload limit", value: "800 x 480 (native)" },
            { label: "Verification", value: "Hardware-verified: startup, slideshow, battery, deep sleep" },
          ],
          keys: [
            { key: "Left", action: "Next slide" },
            { key: "Middle", action: "Previous slide" },
            { key: "Right, hold 2 s", action: "Enter Wi-Fi upload mode" },
            { key: "Left or middle, hold 1.5 s", action: "Exit upload mode (right does not exit)" },
          ],
          notes: [
            { type: "info", text: "Holding the right key while powering on boots directly into upload mode." },
            { type: "info", text: "A small battery icon appears in the top-right corner; when no battery is fitted, no icon is drawn." },
            { type: "info", text: "Text and UI are detected and rendered without dithering so strokes stay crisp; photos use Floyd-Steinberg. There is no text-mode switch." },
            { type: "info", text: "Corrupt or oversized images are skipped after 5 seconds. Upload mode also exits after 10 minutes without activity." },
          ],
        },
        E1004: {
          facts: [
            { label: "Access point", value: "E1004-Photo / e1004photo" },
            { label: "Upload page", value: "http://192.168.4.1" },
            { label: "Upload limit", value: "1110 x 1482 (small border)" },
            { label: "Verification", value: "Compile-verified; hardware validation pending" },
          ],
          keys: [
            { key: "Right", action: "Next slide" },
            { key: "Middle", action: "Previous slide" },
            { key: "Left, hold 2 s", action: "Enter Wi-Fi upload mode" },
            { key: "Left or middle, hold 1.5 s", action: "Exit upload mode (right does not exit)" },
          ],
          notes: [
            { type: "info", text: "Holding the left key while powering on boots directly into upload mode." },
            { type: "info", text: "Uploads are prepared at up to 1110 x 1482, so a small border remains; the image does not fill the panel edge to edge." },
            { type: "info", text: "Text and UI are detected and rendered without dithering so strokes stay crisp; photos use Floyd-Steinberg. There is no text-mode switch." },
            { type: "info", text: "Corrupt or oversized images are skipped after 5 seconds. Upload mode also exits after 10 minutes without activity." },
            { type: "warning", text: "The E1004 1.0 build is compile-verified; hardware validation is still pending." },
          ],
        },
      },
    },
  },
  {
    id: "sensecraft-hmi",
    group: "official",
    name: "SenseCraft HMI",
    tagline: "Official no-code dashboards, galleries, and cloud content for Seeed ePaper devices.",
    source: {
      label: "Official website",
      url: "https://sensecraft.seeed.cc/hmi/",
    },
    wiki: {
      label: "Wiki",
      url: "https://wiki.seeedstudio.com/EE04_with_hmi/",
    },
    description:
      "SenseCraft HMI is Seeed Studio's official no-code platform for designing ePaper dashboards, publishing gallery content, and managing connected displays from the web.",
    logo: "assets/platforms/sensecraft-hmi-logo.svg",
    preview: "assets/platforms/sensecraft-hmi-preview.svg",
    previewAlt: "SenseCraft HMI no-code dashboard workflow preview",
    accent: "#231815",
    highlight: "#8FC31F",
    supportedDevices: ["E1001", "E1002", "E1003", "E1004", "EE02", "EE03", "EE04", "EE05"],
    installReady: true,
    detailTags: ["Production", "reTerminal v2.0.1", "DIY Kit v1.1.5"],
    bullets: [
      "Official SenseCraft HMI production firmware",
      "No-code dashboard and gallery publishing",
      "Web-flashable builds for supported reTerminal and EE boards",
    ],
    versions: [
      {
        version: "2.0.1",
        label: "OTA latest",
      },
      {
        version: "1.1.5",
        label: "EE DIY Kit",
      },
    ],
    configFields: [],
    firmwareOptions: [
      {
        id: "SenseCraft_HMI_E1001",
        name: "SenseCraft HMI Firmware",
        description: "Install the official SenseCraft HMI production firmware for reTerminal E1001.",
        category: "Dashboard",
        compatible: ["E1001"],
        defaultVersion: "2.0.1",
        recommendedInstallMode: "erase",
        notes: [
          { type: "warning", text: "SenseCraft HMI 2.0.1 uses a new OTA-capable partition layout. Use Erase + flash so the bootloader and partition table are rewritten together with the application." },
          { type: "info", text: "After flashing, connect the device to Wi-Fi, pair it with SenseCraft HMI, and publish a dashboard from the official web app." },
        ],
      },
      {
        id: "SenseCraft_HMI_E1002",
        name: "SenseCraft HMI Firmware",
        description: "Install the official SenseCraft HMI production firmware for reTerminal E1002.",
        category: "Dashboard",
        compatible: ["E1002"],
        defaultVersion: "2.0.1",
        recommendedInstallMode: "erase",
        notes: [
          { type: "warning", text: "SenseCraft HMI 2.0.1 uses a new OTA-capable partition layout. Use Erase + flash so the bootloader and partition table are rewritten together with the application." },
          { type: "info", text: "After flashing, connect the device to Wi-Fi, pair it with SenseCraft HMI, and publish a dashboard from the official web app." },
        ],
      },
      {
        id: "SenseCraft_HMI_E1003",
        name: "SenseCraft HMI Firmware",
        description: "Install the official SenseCraft HMI production firmware for reTerminal E1003.",
        category: "Dashboard",
        compatible: ["E1003"],
        defaultVersion: "2.0.1",
        recommendedInstallMode: "erase",
        notes: [
          { type: "warning", text: "SenseCraft HMI 2.0.1 uses a new OTA-capable partition layout. Use Erase + flash so the bootloader and partition table are rewritten together with the application." },
          { type: "info", text: "After flashing, connect the device to Wi-Fi, pair it with SenseCraft HMI, and publish a dashboard from the official web app." },
        ],
      },
      {
        id: "SenseCraft_HMI_E1004",
        name: "SenseCraft HMI Firmware",
        description: "Install the official SenseCraft HMI production firmware for reTerminal E1004.",
        category: "Dashboard",
        compatible: ["E1004"],
        defaultVersion: "2.0.1",
        recommendedInstallMode: "erase",
        notes: [
          { type: "warning", text: "SenseCraft HMI 2.0.1 uses a new OTA-capable partition layout. Use Erase + flash so the bootloader and partition table are rewritten together with the application." },
          { type: "info", text: "After flashing, connect the device to Wi-Fi, pair it with SenseCraft HMI, and publish a dashboard from the official web app." },
        ],
      },
      {
        id: "SenseCraft_HMI_XIAO_DIY",
        comboPattern: "SenseCraft_HMI_{board}_{panel}",
        name: "SenseCraft HMI Firmware",
        description:
          "Install the official SenseCraft HMI production firmware compiled for the selected EE driver board and ePaper panel.",
        category: "Dashboard",
        compatible: ["EE02", "EE03", "EE04", "EE05"],
        compatiblePanels: [
          "P0154_MONO",
          "P0213_MONO",
          "P0213_QUAD",
          "P029_MONO",
          "P029_QUAD",
          "P0426_MONO",
          "P073_SP6",
          "P075_MONO",
          "P103_MONO",
          "P133_SP6",
        ],
        defaultVersion: "1.1.5",
        notes: [
          { type: "info", text: "After flashing, connect the device to Wi-Fi, pair it with SenseCraft HMI, and publish a dashboard from the official web app." },
        ],
      },
    ],
  },
  {
    id: "esphome",
    group: "official",
    name: "ESPHome",
    tagline: "Smart-home firmware with YAML setup and Home Assistant integration.",
    source: {
      label: "Official website",
      url: "https://esphome.io/",
    },
    wiki: {
      label: "Wiki",
      url: "https://wiki.seeedstudio.com/epaper_work_with_esphome/",
    },
    description:
      "ESPHome turns microcontroller boards into local smart-home devices using simple YAML configuration, web tools, and Home Assistant workflows.",
    logo: "assets/platforms/esphome-logo-card.png",
    preview: "assets/platforms/esphome-preview-enhanced.png",
    previewAlt: "ESPHome dashboard preview",
    accent: "#004966",
    highlight: "#8FC31F",
    supportedDevices: ["E1001", "E1002", "E1003", "E1004"],
    installReady: false,
    bullets: [
      "Home Assistant friendly",
      "Wi-Fi provisioning expected",
      "Good for dashboards, sensors, and local automation",
    ],
    versions: [
      {
        version: "2026.7.0",
        label: "E1003 and E1004 support",
      },
    ],
    configFields: [
      {
        id: "wifiSsid",
        label: "Wi-Fi SSID",
        type: "text",
        placeholder: "Office Wi-Fi",
      },
      {
        id: "wifiPassword",
        label: "Wi-Fi password",
        type: "password",
        placeholder: "Stored locally before flashing",
      },
    ],
    templateMode: true,
    templateDevices: {
      E1001: {
        deviceName: "reterminal-e1001",
        friendlyName: "reTerminal_E1001",
        apSsid: "reTerminal-E1001",
        board: "esp32-s3-devkitc-1",
        framework: "arduino",
        frameworkOptions: "",
        onBootPriority: 600,
        psramConfig: "",
        button1Name: "KEY0 Right Green Button",
        button2Name: "KEY1 Middle Button",
        button3Name: "KEY2 Left Button",
        headerBanner: `# =============================================================================
# reTerminal E1001 — ESPHome Full Hardware Example
# All onboard peripherals enabled in the most basic way
# reTerminal E1001 — ESPHome 全硬件基础示例
# 以最基本的方式启用板载所有外设
# =============================================================================
#
# Hardware list / 硬件清单:
#   1. 7.5" B/W ePaper display (800x480, SPI)     / 7.5 英寸黑白墨水屏
#   2. 3x buttons (GPIO3, GPIO4, GPIO5)            / 3 个按钮
#   3. Buzzer (GPIO45, PWM)                         / 蜂鸣器
#   4. Onboard LED (GPIO6)                          / 板载 LED
#   5. Battery voltage (GPIO1 ADC + GPIO21 EN)      / 电池电压监测
#   6. SHT4x temp & humidity sensor (I2C)           / SHT4x 温湿度传感器
#   7. PCF8563 RTC (I2C addr 0x51, CR1220 backup)   / PCF8563 实时时钟
#   8. PDM Microphone (CLK=42, DATA=41, EN=38)      / PDM 麦克风
#   9. MicroSD card slot (SPI + DET=15, EN=16)      / MicroSD 卡槽
#  10. Deep sleep with button wake-up                / 深度睡眠 + 按钮唤醒
#
# Serial debug: UART0 via CH340K USB bridge
# 串口调试：通过 CH340K USB 桥接芯片走 UART0
# =============================================================================`,
      },
      E1002: {
        deviceName: "reterminal-e1002",
        friendlyName: "reTerminal_E1002",
        apSsid: "reTerminal-E1002",
        board: "esp32-s3-devkitc-1",
        framework: "arduino",
        frameworkOptions: "",
        onBootPriority: 600,
        psramConfig: "",
        button1Name: "KEY0 Right Green Button",
        button2Name: "KEY1 Middle Button",
        button3Name: "KEY2 Left Button",
        headerBanner: `# =============================================================================
# reTerminal E1002 — ESPHome Full Hardware Example
# All onboard peripherals enabled in the most basic way
# reTerminal E1002 — ESPHome 全硬件基础示例
# 以最基本的方式启用板载所有外设
# =============================================================================
#
# Hardware list / 硬件清单:
#   1. 7.5" COLOR ePaper display (800x480, SPI)    / 7.5 英寸彩色墨水屏
#      Supported colors: BLACK, RED, GREEN, BLUE, YELLOW
#      支持颜色：黑、红、绿、蓝、黄
#   2. 3x buttons (GPIO3, GPIO4, GPIO5)            / 3 个按钮
#   3. Buzzer (GPIO45, PWM)                         / 蜂鸣器
#   4. Onboard LED (GPIO6)                          / 板载 LED
#   5. Battery voltage (GPIO1 ADC + GPIO21 EN)      / 电池电压监测
#   6. SHT4x temp & humidity sensor (I2C)           / SHT4x 温湿度传感器
#   7. PCF8563 RTC (I2C addr 0x51, CR1220 backup)   / PCF8563 实时时钟
#   8. PDM Microphone (CLK=42, DATA=41, EN=38)      / PDM 麦克风
#   9. MicroSD card slot (SPI + DET=15, EN=16)      / MicroSD 卡槽
#  10. Deep sleep with button wake-up                / 深度睡眠 + 按钮唤醒
#
# NOTE: Requires ESPHome >= 2025.11.1 for epaper_spi platform
# 注意：需要 ESPHome >= 2025.11.1 才能使用 epaper_spi 平台
#
# Serial debug: UART0 via CH340K USB bridge
# 串口调试：通过 CH340K USB 桥接芯片走 UART0
# =============================================================================`,
      },
      E1003: {
        deviceName: "reterminal-e1003",
        friendlyName: "reTerminal_E1003",
        apSsid: "reTerminal-E1003",
        board: "seeed_xiao_esp32s3",
        framework: "esp-idf",
        frameworkOptions: "",
        onBootPriority: -100,
        psramConfig: `# OPI PSRAM stores the full 16-level grayscale framebuffer.
# The IT8951 display requires this external memory on E1003.
psram:
  mode: octal`,
        button1Name: "KEY0 Right Green Button",
        button2Name: "KEY1 Middle Button",
        button3Name: "KEY2 Left Button",
        headerBanner: `# =============================================================================
# reTerminal E1003 - ESPHome Full Hardware Example
# All ESPHome-supported onboard peripherals enabled in the most basic way
# =============================================================================
#
# Hardware list:
#   1. 10.3" 16-level grayscale ePaper display (1872x1404, IT8951)
#   2. 3x buttons (GPIO3, GPIO4, GPIO5)
#   3. Buzzer (GPIO45, PWM)
#   4. Onboard LED (GPIO16)
#   5. Battery voltage (GPIO1 ADC + GPIO40 EN)
#   6. SHT4x temp & humidity sensor (I2C)
#   7. PCF8563 RTC (I2C addr 0x51, CR1220 backup)
#   8. PDM Microphone (CLK=42, DATA=41, EN=38)
#   9. MicroSD card slot (SPI + DET=15, EN=39)
#  10. Deep sleep with button wake-up
#
# Requires ESPHome >= 2026.7.0 for the it8951 display platform.
# GT911 capacitive touch is available through the ESPHome touchscreen component.
#
# Serial debug: UART0 via CH340K USB bridge
# =============================================================================`,
      },
      E1004: {
        deviceName: "reterminal-e1004",
        friendlyName: "reTerminal_E1004",
        apSsid: "reTerminal-E1004",
        board: "seeed_xiao_esp32s3",
        framework: "esp-idf",
        frameworkOptions: `    sdkconfig_options:
      CONFIG_ESP_CONSOLE_UART_NUM: "0"
      CONFIG_ESP_CONSOLE_UART_TX_GPIO: "43"
      CONFIG_ESP_CONSOLE_UART_RX_GPIO: "44"`,
        onBootPriority: -100,
        psramConfig: `# OPI PSRAM stores the 6-color display framebuffer.
psram:
  mode: octal`,
        button1Name: "KEY0 Right Direction Button",
        button2Name: "KEY1 Left Direction Button",
        button3Name: "KEY2 Refresh Button",
        deepSleepWakeButton: "button_2",
        headerBanner: `# =============================================================================
# reTerminal E1004 - ESPHome Full Hardware Example
# All ESPHome-supported onboard peripherals enabled in the most basic way
# =============================================================================
#
# Hardware list:
#   1. 13.3" 6-color ePaper display (1200x1600, T133A01)
#   2. 3x front buttons (GPIO3, GPIO4, GPIO5)
#   3. Buzzer (GPIO45, PWM)
#   4. Onboard LED (GPIO48)
#   5. Battery voltage (GPIO1 ADC + GPIO21 EN)
#   6. SHT4x temp & humidity sensor (I2C)
#   7. PCF8563 RTC (I2C addr 0x51, CR1220 backup)
#   8. MicroSD card slot (SPI + DET=15, EN=16)
#   9. Deep sleep with GPIO4 button wake-up
#
# Requires ESPHome >= 2026.7.0 for the epaper_spi E1004 model.
#
# Serial debug: UART0 via CH340K USB bridge
# =============================================================================`,
      },
    },
    templateHeader: `{{headerBanner}}
substitutions:
  device_name: {{deviceName}}
  friendly_name: "{{friendlyName}}"

esphome:
  name: \${device_name}
  friendly_name: \${friendly_name}
  on_boot:
    priority: {{onBootPriority}}
    then:
{{onBootActions}}

esp32:
  board: {{board}}
  framework:
    type: {{framework}}
{{frameworkOptions}}

{{psramConfig}}

# Enable serial logging / 启用串口日志
# The reTerminal E series has a CH340K USB-to-UART bridge on UART0.
# Default ESP32-S3 logger uses USB_CDC — won't produce output on the physical port.
# reTerminal E 系列板载 CH340K 桥接芯片，串口走 UART0，非默认的 USB_CDC。
logger:
  hardware_uart: UART0

# =============================================================================
# Fonts / 字体
# =============================================================================

font:
  - file: "gfonts://Inter@700"
    id: font_small
    size: 20
  - file: "gfonts://Inter@700"
    id: font_medium
    size: 32
  - file: "gfonts://Inter@700"
    id: font_large
    size: 48`,
    templateFooter: `# secrets.yaml (create this file alongside your config):
# wifi_ssid: "Your WiFi SSID"
# wifi_password: "Your WiFi Password"
# ota_password: "choose-a-strong-password"
# api_encryption_key: "generate with: openssl rand -base64 32"`,
    templateFileExtension: "yaml",
    templateFileMimeType: "text/yaml",
    templateFilePattern: "esphome-reterminal-{deviceId}",
    templateBuses: {
      spi: `# SPI — shared by ePaper display and SD card
# SPI — 墨水屏和 SD 卡共用
spi:
  id: epaper_spi_bus
  clk_pin: GPIO7
  mosi_pin: GPIO9
  # MISO is needed for SD card reading (ePaper is write-only)
  # MISO 用于 SD 卡读取（墨水屏只写不读）
  miso_pin: GPIO8`,
      i2c: `# I2C — shared by SHT4x sensor, PCF8563 RTC
# I2C — SHT4x 传感器和 PCF8563 实时时钟共用
i2c:
  scl: GPIO20
  sda: GPIO19`,
      i2s_audio: `# I2S audio bus — for the onboard PDM microphone
# I2S 音频总线 — 用于板载 PDM 麦克风
# i2s_lrclk_pin serves as the PDM clock output in PDM mode
# PDM 模式下 i2s_lrclk_pin 充当 PDM 时钟输出
i2s_audio:
  i2s_lrclk_pin: GPIO42`,
    },
    templateSectionOrder: {
      buses: ["spi", "i2c", "i2s_audio"],
      outputs: ["bsp_led", "bsp_sd_enable", "bsp_battery_enable", "buzzer_pwm", "mic_power_enable"],
      sensors: ["temp_sensor", "battery_voltage", "battery_level"],
      binarySensors: ["button_1", "button_2", "button_3", "sd_card_detect"],
      lights: ["onboard_led", "buzzer"],
      times: ["rtc_time", "platform:homeassistant"],
      blocks: ["api", "ota", "wifi", "captive_portal", "microphone", "touchscreen"],
      onBoot: [
        "output.turn_on: bsp_sd_enable",
        "output.turn_on: bsp_battery_enable",
        "output.turn_on: mic_power_enable",
        "delay: 200ms",
        "component.update: sht4x_sensor",
        "wait_until:",
        "component.update: battery_voltage",
        "component.update: battery_level",
        "pcf8563.read_time",
        "light.turn_on: onboard_led",
        "brightness: 50%",
        "delay: 250ms",
        "light.turn_off: buzzer",
        "light.turn_off: onboard_led",
      ],
      displayLambda: ["rtc", "temp_humidity", "battery", "sd_detect", "microphone", "buttons"],
    },
    templateOptions: [
      {
        id: "wifi_ota",
        label: "Wi-Fi + OTA + captive portal",
        defaultChecked: true,
        description: "Wi-Fi, OTA updates, and fallback AP provisioning",
        requires: [],
        contributes: {
          blocks: [`# OTA (Over-The-Air) firmware update / 空中固件更新
ota:
  - platform: esphome
    password: !secret ota_password`, `# Wi-Fi settings / Wi-Fi 设置
wifi:
  ssid: {{wifiSsidValue}}
  password: {{wifiPasswordValue}}
  ap:
    ssid: "{{apSsid}}"
    password: "ChangeMe123"`, `captive_portal:`],
        },
      },
      {
        id: "ha_api",
        label: "Home Assistant API",
        defaultChecked: true,
        description: "Native encrypted integration with Home Assistant",
        requires: ["wifi_ota"],
        contributes: {
          blocks: [`# Home Assistant native API / Home Assistant 原生 API
api:
  encryption:
    key: !secret api_encryption_key`],
        },
      },
      {
        id: "display",
        label: "ePaper dashboard",
        defaultChecked: true,
        description: "Device-specific reTerminal ePaper dashboard",
        requires: [],
        contributes: {
          buses: ["spi"],
        },
        perDevice: {
          E1001: {
            contributes: {
              display: `# =============================================================================
# [1] ePaper display (7.5" B/W, 800x480)
# 墨水屏（7.5 英寸黑白，800×480）
# =============================================================================

display:
  - platform: waveshare_epaper
    id: epaper_display
    model: 7.50inv2
    cs_pin: GPIO10
    dc_pin: GPIO11
    reset_pin:
      number: GPIO12
      inverted: false
    busy_pin:
      number: GPIO13
      inverted: true
    update_interval: 300s
    lambda: |-
      // ---- Log all sensor values / 打印所有传感器值到日志 ----
      ESP_LOGD("display", "=== ePaper display refresh ===");

      // ---- Title / 标题 ----
      it.printf(400, 15, id(font_medium), TextAlign::TOP_CENTER,
                "reTerminal E1001 Dashboard");
      it.line(20, 55, 780, 55);

{{displayLambda}}

      // ---- Footer / 页脚 ----
      it.printf(400, 458, id(font_small), TextAlign::TOP_CENTER,
                "Selected reTerminal hardware features enabled");`,
            },
          },
          E1002: {
            contributes: {
              display: `# =============================================================================
# [1] ePaper display (7.5" COLOR, 800x480)
# 墨水屏（7.5 英寸彩色，800×480）
# Requires ESPHome >= 2025.11.1 / 需要 ESPHome >= 2025.11.1
# =============================================================================

display:
  - platform: epaper_spi
    id: epaper_display
    model: Seeed-reTerminal-E1002
    update_interval: 300s
    lambda: |-
      // Define available colors / 定义可用颜色
      const auto BLACK   = Color(0,   0,   0,   0);
      const auto RED     = Color(255, 0,   0,   0);
      const auto GREEN   = Color(0,   255, 0,   0);
      const auto BLUE    = Color(0,   0,   255, 0);
      const auto YELLOW  = Color(255, 255, 0,   0);

      // ---- Log all sensor values / 打印所有传感器值到日志 ----
      ESP_LOGD("display", "=== ePaper display refresh ===");

      // ---- Title (BLUE) / 标题（蓝色）----
      it.printf(400, 15, id(font_medium), BLUE, TextAlign::TOP_CENTER,
                "reTerminal E1002 Dashboard");
      it.line(20, 55, 780, 55, BLACK);

{{displayLambda}}

      // ---- Footer (BLUE) / 页脚（蓝色）----
      it.printf(400, 458, id(font_small), BLUE, TextAlign::TOP_CENTER,
                "Selected reTerminal hardware features enabled");`,
            },
          },
          E1003: {
            contributes: {
              display: `# =============================================================================
# [1] ePaper display (10.3" 16-level grayscale, 1872x1404, IT8951)
# Requires ESPHome >= 2026.7.0
# =============================================================================

display:
  - platform: it8951
    id: epaper_display
    spi_id: epaper_spi_bus
    model: seeed-reterminal-e1003
    update_interval: never
    full_update_every: 30
    grayscale: true
    dithering: true
    update_mode: GC16
    transform:
      mirror_x: true
      mirror_y: false
    lambda: |-
      ESP_LOGD("display", "=== ePaper display refresh ===");
      it.fill(Color::WHITE);

      it.printf(936, 35, id(font_large), Color::BLACK, TextAlign::TOP_CENTER,
                "reTerminal E1003 Dashboard");
      it.line(70, 120, 1802, 120, Color::BLACK);

{{displayLambda}}

      it.printf(936, 1350, id(font_small), Color::BLACK, TextAlign::TOP_CENTER,
                "Selected reTerminal hardware features enabled");`,
              onBoot: [`      - delay: 2s`, `      - it8951.update:
          id: epaper_display
          mode: GC16`],
            },
          },
          E1004: {
            contributes: {
              display: `# =============================================================================
# [1] ePaper display (13.3" 6-color, 1200x1600, T133A01)
# Requires ESPHome >= 2026.7.0
# =============================================================================

display:
  - platform: epaper_spi
    id: epaper_display
    spi_id: epaper_spi_bus
    model: seeed-reterminal-e1004
    update_interval: 300s
    lambda: |-
      const auto BLACK   = Color(0,   0,   0,   0);
      const auto RED     = Color(255, 0,   0,   0);
      const auto GREEN   = Color(0,   255, 0,   0);
      const auto BLUE    = Color(0,   0,   255, 0);
      const auto YELLOW  = Color(255, 255, 0,   0);

      ESP_LOGD("display", "=== ePaper display refresh ===");
      it.fill(Color::WHITE);

      it.printf(600, 35, id(font_large), BLUE, TextAlign::TOP_CENTER,
                "reTerminal E1004 Dashboard");
      it.line(60, 110, 1140, 110, BLACK);

{{displayLambda}}

      it.printf(600, 1540, id(font_small), BLUE, TextAlign::TOP_CENTER,
                "Selected reTerminal hardware features enabled");`,
            },
          },
        },
      },
      {
        id: "buttons",
        label: "3 buttons",
        defaultChecked: true,
        description: "Three active-low GPIO buttons exposed as binary sensors",
        requires: [],
        contributes: {
          binarySensors: [`  # KEY0 (GPIO3)
  - platform: gpio
    pin:
      number: GPIO3
{{buttonKey0SharedPin}}      mode: INPUT
      inverted: true
    id: button_1
    name: "{{button1Name}}"
    filters:
      - delayed_on: 20ms
      - delayed_off: 20ms
    on_press:
      then:
        - logger.log: "KEY0 (GPIO3) pressed"`, `  # KEY1 (GPIO4)
  - platform: gpio
    pin:
      number: GPIO4
{{buttonKey1SharedPin}}      mode: INPUT
      inverted: true
    id: button_2
    name: "{{button2Name}}"
    filters:
      - delayed_on: 20ms
      - delayed_off: 20ms
    on_press:
      then:
        - logger.log: "KEY1 (GPIO4) pressed"`, `  # KEY2 (GPIO5)
  - platform: gpio
    pin:
      number: GPIO5
      mode: INPUT
      inverted: true
    id: button_3
    name: "{{button3Name}}"
    filters:
      - delayed_on: 20ms
      - delayed_off: 20ms
    on_press:
      then:
        - logger.log: "KEY2 (GPIO5) pressed"`],
          displayLambda: `      // ---- Button hints / 按钮提示 ----
      it.line(20, 370, 780, 370);
      it.printf(30, 380, id(font_small), "KEY0 GPIO3: Right green button");
      it.printf(30, 405, id(font_small), "KEY1 GPIO4: Middle button");
      it.printf(30, 430, id(font_small), "KEY2 GPIO5: Left button");`,
        },
        perDevice: {
          E1002: {
            contributes: {
              displayLambda: `      // ---- Button hints (BLACK) / 按钮提示（黑色）----
      it.line(20, 370, 780, 370, BLUE);
      it.printf(30, 380, id(font_small), BLACK, "KEY0 GPIO3: Right green button");
      it.printf(30, 405, id(font_small), BLACK, "KEY1 GPIO4: Middle button");
      it.printf(30, 430, id(font_small), BLACK, "KEY2 GPIO5: Left button");`,
            },
          },
          E1003: {
            contributes: {
              displayLambda: `      it.line(70, 1080, 1802, 1080, Color::BLACK);
      it.printf(100, 1110, id(font_small), Color::BLACK, "KEY0 GPIO3: Right green button");
      it.printf(100, 1150, id(font_small), Color::BLACK, "KEY1 GPIO4: Middle button");
      it.printf(100, 1190, id(font_small), Color::BLACK, "KEY2 GPIO5: Left button");`,
            },
          },
          E1004: {
            contributes: {
              displayLambda: `      it.line(60, 1180, 1140, 1180, BLACK);
      it.printf(80, 1220, id(font_medium), BLACK, "GPIO3: Right direction button");
      it.printf(80, 1280, id(font_medium), BLACK, "GPIO4: Left direction button");
      it.printf(80, 1340, id(font_medium), BLACK, "GPIO5: Refresh button");`,
            },
          },
        },
      },
      {
        id: "buzzer_led",
        label: "Buzzer + onboard LED",
        defaultChecked: true,
        description: "Onboard active-low LED and PWM buzzer with a startup self-test",
        requires: [],
        contributes: {
          onBoot: [`      # Run a short LED and buzzer self-test / 运行 LED 与蜂鸣器短时自检
      - light.turn_on: onboard_led
      - light.turn_on:
          id: buzzer
          brightness: 50%
      - delay: 250ms
      - light.turn_off: buzzer
      - light.turn_off: onboard_led`],
          lights: [`  - platform: binary
    name: "Onboard LED"
    output: bsp_led
    id: onboard_led`, `  # Buzzer wrapped as a "light": brightness = volume
  # 蜂鸣器包装成"灯"实体：亮度 = 音量
  - platform: monochromatic
    output: buzzer_pwm
    name: "Buzzer"
    id: buzzer
    default_transition_length: 0s`],
        },
        perDevice: {
          E1001: {
            contributes: {
              outputs: [`  # [4] Onboard LED (active low) / 板载 LED（低电平有效）
  - platform: gpio
    pin: GPIO6
    id: bsp_led
    inverted: true`, `  # [3] Buzzer PWM output / 蜂鸣器 PWM 输出
  # 'ledc' is ESP32 hardware PWM / 'ledc' 是 ESP32 硬件 PWM 外设
  - platform: ledc
    pin: GPIO45
    id: buzzer_pwm
    frequency: 1000Hz`],
            },
          },
          E1002: {
            contributes: {
              outputs: [`  # [4] Onboard LED (active low) / 板载 LED（低电平有效）
  - platform: gpio
    pin: GPIO6
    id: bsp_led
    inverted: true`, `  # [3] Buzzer PWM output / 蜂鸣器 PWM 输出
  # 'ledc' is ESP32 hardware PWM / 'ledc' 是 ESP32 硬件 PWM 外设
  - platform: ledc
    pin: GPIO45
    id: buzzer_pwm
    frequency: 1000Hz`],
            },
          },
          E1003: {
            contributes: {
              outputs: [`  # [4] Onboard LED (active low) / 板载 LED（低电平有效）
  - platform: gpio
    pin: GPIO16
    id: bsp_led
    inverted: true`, `  # [3] Buzzer PWM output
  - platform: ledc
    pin: GPIO45
    id: buzzer_pwm
    frequency: 1000Hz`],
            },
          },
          E1004: {
            contributes: {
              outputs: [`  # [4] Onboard LED (active low)
  - platform: gpio
    pin: GPIO48
    id: bsp_led
    inverted: true`, `  # [3] Buzzer PWM output
  - platform: ledc
    pin: GPIO45
    id: buzzer_pwm
    frequency: 1000Hz`],
            },
          },
        },
      },
      {
        id: "battery",
        label: "Battery monitor",
        defaultChecked: true,
        description: "Battery measurement enable, ADC voltage, and percentage estimate",
        requires: [],
        contributes: {
          sensors: [`  # --- Battery voltage (ADC on GPIO1) ---
  - platform: adc
    pin: GPIO1
    name: "Battery Voltage"
    id: battery_voltage
    update_interval: 60s
    attenuation: 12db
    filters:
      # Compensate for onboard voltage divider (1:2)
      # 补偿板载分压电阻（1:2 比例）
      - multiply: 2.0`, `  # --- Battery level (percentage) ---
  - platform: template
    name: "Battery Level"
    id: battery_level
    unit_of_measurement: "%"
    icon: "mdi:battery"
    device_class: battery
    state_class: measurement
    lambda: 'return id(battery_voltage).state;'
    update_interval: 60s
    filters:
      - calibrate_linear:
          - 4.15 -> 100.0
          - 3.96 -> 90.0
          - 3.91 -> 80.0
          - 3.85 -> 70.0
          - 3.80 -> 60.0
          - 3.75 -> 50.0
          - 3.68 -> 40.0
          - 3.58 -> 30.0
          - 3.49 -> 20.0
          - 3.41 -> 10.0
          - 3.30 -> 5.0
          - 3.27 -> 0.0
      - clamp:
          min_value: 0
          max_value: 100`],
          onBoot: [
            `      # Wait for voltages to stabilize / 等待电压稳定
      - delay: 200ms`,
            `      # Take first battery reading / 采集首次电池读数
      - component.update: battery_voltage
      - component.update: battery_level`,
          ],
          displayLambda: `      // ---- Battery / 电池 ----
      if (id(battery_level).has_state()) {
        ESP_LOGD("display", "Battery: %.0f%%  Voltage: %.2fV",
                 id(battery_level).state, id(battery_voltage).state);
        it.printf(30, 260, id(font_medium), "Battery: %.0f%%  (%.2fV)",
                  id(battery_level).state, id(battery_voltage).state);
      } else {
        it.printf(30, 260, id(font_medium), "Battery: --");
      }`,
        },
        perDevice: {
          E1001: {
            contributes: {
              outputs: [`  # [5] Battery measurement enable / 电池测量使能
  - platform: gpio
    pin: GPIO21
    id: bsp_battery_enable`],
              onBoot: [`      # Turn on battery measurement circuit / 打开电池测量电路
      - output.turn_on: bsp_battery_enable`],
            },
          },
          E1002: {
            contributes: {
              outputs: [`  # [5] Battery measurement enable / 电池测量使能
  - platform: gpio
    pin: GPIO21
    id: bsp_battery_enable`],
              onBoot: [`      # Turn on battery measurement circuit / 打开电池测量电路
      - output.turn_on: bsp_battery_enable`],
              displayLambda: `      // ---- Battery (YELLOW) / 电池（黄色）----
      if (id(battery_level).has_state()) {
        ESP_LOGD("display", "Battery: %.0f%%  Voltage: %.2fV",
                 id(battery_level).state, id(battery_voltage).state);
        it.printf(30, 260, id(font_medium), YELLOW, "Battery: %.0f%%  (%.2fV)",
                  id(battery_level).state, id(battery_voltage).state);
      } else {
        it.printf(30, 260, id(font_medium), YELLOW, "Battery: --");
      }`,
            },
          },
          E1003: {
            contributes: {
              outputs: [`  # [5] Battery measurement enable
  - platform: gpio
    pin: GPIO40
    id: bsp_battery_enable`],
              onBoot: [`      # Turn on battery measurement circuit
      - output.turn_on: bsp_battery_enable`],
              displayLambda: `      if (id(battery_level).has_state()) {
        ESP_LOGD("display", "Battery: %.0f%%  Voltage: %.2fV",
                 id(battery_level).state, id(battery_voltage).state);
        it.printf(100, 600, id(font_medium), Color::BLACK, "Battery: %.0f%%  (%.2fV)",
                  id(battery_level).state, id(battery_voltage).state);
      } else {
        it.printf(100, 600, id(font_medium), Color::BLACK, "Battery: --");
      }`,
            },
          },
          E1004: {
            contributes: {
              outputs: [`  # [5] Battery measurement enable
  - platform: gpio
    pin: GPIO21
    id: bsp_battery_enable`],
              onBoot: [`      # Turn on battery measurement circuit
      - output.turn_on: bsp_battery_enable`],
              displayLambda: `      if (id(battery_level).has_state()) {
        ESP_LOGD("display", "Battery: %.0f%%  Voltage: %.2fV",
                 id(battery_level).state, id(battery_voltage).state);
        it.printf(80, 500, id(font_medium), YELLOW, "Battery: %.0f%%  (%.2fV)",
                  id(battery_level).state, id(battery_voltage).state);
      } else {
        it.printf(80, 500, id(font_medium), YELLOW, "Battery: --");
      }`,
            },
          },
        },
      },
      {
        id: "temp_humidity",
        label: "SHT4x temperature + humidity",
        defaultChecked: true,
        description: "SHT4x temperature and humidity sensor on I2C",
        requires: [],
        contributes: {
          buses: ["i2c"],
          sensors: [`  # --- SHT4x temperature & humidity (I2C) ---
  - platform: sht4x
    id: sht4x_sensor
    temperature:
      name: "Temperature"
      id: temp_sensor
    humidity:
      name: "Relative Humidity"
      id: hum_sensor
    update_interval: 60s`],
          displayLambda: `      // ---- Temperature / 温度 ----
      if (id(temp_sensor).has_state()) {
        ESP_LOGD("display", "Temperature: %.1f C", id(temp_sensor).state);
        it.printf(30, 120, id(font_large), "Temp: %.1f C", id(temp_sensor).state);
      } else {
        ESP_LOGW("display", "Temperature: NO DATA");
        it.printf(30, 120, id(font_large), "Temp: -- C");
      }

      // ---- Humidity / 湿度 ----
      if (id(hum_sensor).has_state()) {
        ESP_LOGD("display", "Humidity: %.1f %%", id(hum_sensor).state);
        it.printf(30, 185, id(font_large), "Hum:  %.1f %%", id(hum_sensor).state);
      } else {
        ESP_LOGW("display", "Humidity: NO DATA");
        it.printf(30, 185, id(font_large), "Hum:  -- %%");
      }`,
        },
        perDevice: {
          E1002: {
            contributes: {
              displayLambda: `      // ---- Temperature (RED) / 温度（红色）----
      if (id(temp_sensor).has_state()) {
        ESP_LOGD("display", "Temperature: %.1f C", id(temp_sensor).state);
        it.printf(30, 120, id(font_large), RED, "Temp: %.1f C", id(temp_sensor).state);
      } else {
        ESP_LOGW("display", "Temperature: NO DATA");
        it.printf(30, 120, id(font_large), RED, "Temp: -- C");
      }

      // ---- Humidity (GREEN) / 湿度（绿色）----
      if (id(hum_sensor).has_state()) {
        ESP_LOGD("display", "Humidity: %.1f %%", id(hum_sensor).state);
        it.printf(30, 185, id(font_large), GREEN, "Hum:  %.1f %%", id(hum_sensor).state);
      } else {
        ESP_LOGW("display", "Humidity: NO DATA");
        it.printf(30, 185, id(font_large), GREEN, "Hum:  -- %%");
      }`,
            },
          },
          E1003: {
            contributes: {
              onBoot: [`      # Take the first temperature and humidity reading
      # 采集首次温湿度读数
      - component.update: sht4x_sensor
      - wait_until:
          condition:
            lambda: return id(temp_sensor).has_state() && id(hum_sensor).has_state();
          timeout: 5s`],
              displayLambda: `      if (id(temp_sensor).has_state()) {
        ESP_LOGD("display", "Temperature: %.1f C", id(temp_sensor).state);
        it.printf(100, 300, id(font_large), Color::BLACK, "Temp: %.1f C", id(temp_sensor).state);
      } else {
        ESP_LOGW("display", "Temperature: NO DATA");
        it.printf(100, 300, id(font_large), Color::BLACK, "Temp: -- C");
      }

      if (id(hum_sensor).has_state()) {
        ESP_LOGD("display", "Humidity: %.1f %%", id(hum_sensor).state);
        it.printf(100, 430, id(font_large), Color::BLACK, "Hum:  %.1f %%", id(hum_sensor).state);
      } else {
        ESP_LOGW("display", "Humidity: NO DATA");
        it.printf(100, 430, id(font_large), Color::BLACK, "Hum:  -- %%");
      }`,
            },
          },
          E1004: {
            contributes: {
              onBoot: [`      # Take the first temperature and humidity reading
      - component.update: sht4x_sensor
      - wait_until:
          condition:
            lambda: return id(temp_sensor).has_state() && id(hum_sensor).has_state();
          timeout: 5s`],
              displayLambda: `      if (id(temp_sensor).has_state()) {
        ESP_LOGD("display", "Temperature: %.1f C", id(temp_sensor).state);
        it.printf(80, 260, id(font_large), RED, "Temp: %.1f C", id(temp_sensor).state);
      } else {
        ESP_LOGW("display", "Temperature: NO DATA");
        it.printf(80, 260, id(font_large), RED, "Temp: -- C");
      }

      if (id(hum_sensor).has_state()) {
        ESP_LOGD("display", "Humidity: %.1f %%", id(hum_sensor).state);
        it.printf(80, 370, id(font_large), GREEN, "Hum:  %.1f %%", id(hum_sensor).state);
      } else {
        ESP_LOGW("display", "Humidity: NO DATA");
        it.printf(80, 370, id(font_large), GREEN, "Hum:  -- %%");
      }`,
            },
          },
        },
      },
      {
        id: "rtc",
        label: "PCF8563 RTC",
        defaultChecked: true,
        description: "Hardware RTC plus Home Assistant time sync",
        requires: ["ha_api"],
        contributes: {
          buses: ["i2c"],
          times: [`  # PCF8563 is at I2C address 0x51 with a CR1220 coin cell backup.
  # On boot we read the RTC; when HA syncs, we write back to the RTC.
  # PCF8563 在 I2C 地址 0x51，由 CR1220 纽扣电池备份。
  # 启动时读取 RTC；当 HA 同步时间后，回写到 RTC。
  - platform: pcf8563
    id: rtc_time
    address: 0x51
    # No periodic re-reads needed; HA sync handles it
    # 无需定期重读；HA 同步来处理
    update_interval: never`, `  - platform: homeassistant
    # When HA pushes a time sync, write it to the hardware RTC
    # 当 HA 推送时间同步时，写入硬件 RTC
    on_time_sync:
      then:
        - pcf8563.write_time:`],
          onBoot: [`      # Read RTC time on boot / 启动时读取 RTC 时间
      - pcf8563.read_time:`],
          displayLambda: `      // ---- RTC Time / RTC 时间 ----
      auto now = id(rtc_time).now();
      if (now.is_valid()) {
        it.strftime(400, 65, id(font_medium), TextAlign::TOP_CENTER,
                    "%Y-%m-%d  %H:%M", now);
        ESP_LOGD("display", "RTC time: %04d-%02d-%02d %02d:%02d",
                 now.year, now.month, now.day_of_month, now.hour, now.minute);
      } else {
        it.printf(400, 65, id(font_medium), TextAlign::TOP_CENTER,
                  "RTC: waiting for sync...");
        ESP_LOGW("display", "RTC: not synced yet");
      }`,
        },
        perDevice: {
          E1002: {
            contributes: {
              displayLambda: `      // ---- RTC Time (BLACK) / RTC 时间（黑色）----
      auto now = id(rtc_time).now();
      if (now.is_valid()) {
        it.strftime(400, 65, id(font_medium), BLACK, TextAlign::TOP_CENTER,
                    "%Y-%m-%d  %H:%M", now);
        ESP_LOGD("display", "RTC time: %04d-%02d-%02d %02d:%02d",
                 now.year, now.month, now.day_of_month, now.hour, now.minute);
      } else {
        it.printf(400, 65, id(font_medium), BLACK, TextAlign::TOP_CENTER,
                  "RTC: waiting for sync...");
        ESP_LOGW("display", "RTC: not synced yet");
      }`,
            },
          },
          E1003: {
            contributes: {
              displayLambda: `      auto now = id(rtc_time).now();
      if (now.is_valid()) {
        it.strftime(936, 160, id(font_medium), Color::BLACK, TextAlign::TOP_CENTER,
                    "%Y-%m-%d  %H:%M", now);
        ESP_LOGD("display", "RTC time: %04d-%02d-%02d %02d:%02d",
                 now.year, now.month, now.day_of_month, now.hour, now.minute);
      } else {
        it.printf(936, 160, id(font_medium), Color::BLACK, TextAlign::TOP_CENTER,
                  "RTC: waiting for sync...");
        ESP_LOGW("display", "RTC: not synced yet");
      }`,
            },
          },
          E1004: {
            contributes: {
              displayLambda: `      auto now = id(rtc_time).now();
      if (now.is_valid()) {
        it.strftime(600, 140, id(font_medium), BLACK, TextAlign::TOP_CENTER,
                    "%Y-%m-%d  %H:%M", now);
        ESP_LOGD("display", "RTC time: %04d-%02d-%02d %02d:%02d",
                 now.year, now.month, now.day_of_month, now.hour, now.minute);
      } else {
        it.printf(600, 140, id(font_medium), BLACK, TextAlign::TOP_CENTER,
                  "RTC: waiting for sync...");
        ESP_LOGW("display", "RTC: not synced yet");
      }`,
            },
          },
        },
      },
      {
        id: "microphone",
        label: "PDM microphone",
        defaultChecked: true,
        description: "Onboard PDM microphone power and I2S audio input",
        supportedDevices: ["E1001", "E1002", "E1003"],
        requires: [],
        contributes: {
          buses: ["i2s_audio"],
          outputs: [`  # [8] Microphone power enable (TPS22916 load switch)
  # 麦克风供电使能（TPS22916 负载开关）
  # Must be HIGH before recording / 录音前必须拉高
  - platform: gpio
    pin: GPIO38
    id: mic_power_enable`],
          blocks: [`# =============================================================================
# [8] PDM Microphone / PDM 麦克风
# =============================================================================
# The onboard PDM mic outputs a 1-bit sigma-delta stream.
# ESP32-S3 built-in PDM peripheral decodes it — no external codec needed.
# 板载 PDM 麦克风输出 1 位 sigma-delta 流。
# ESP32-S3 内置 PDM 外设解码 — 无需外部编解码器。
#
# In HA, this microphone can be used with Voice Assistant / Assist Pipeline.
# 在 HA 中，此麦克风可配合语音助手 / Assist 管道使用。

microphone:
  - platform: i2s_audio
    id: onboard_mic
    adc_type: external
    pdm: true
    i2s_din_pin: GPIO41`],
          onBoot: [`      # Turn on microphone power / 打开麦克风供电
      - output.turn_on: mic_power_enable`],
          displayLambda: `      // ---- Microphone status / 麦克风状态 ----
      it.printf(30, 335, id(font_small), "PDM Microphone: enabled (GPIO41/42)");`,
        },
        perDevice: {
          E1002: {
            contributes: {
              displayLambda: `      // ---- Microphone status (BLACK) / 麦克风状态（黑色）----
      it.printf(30, 335, id(font_small), BLACK, "PDM Microphone: enabled (GPIO41/42)");`,
            },
          },
          E1003: {
            contributes: {
              displayLambda: `      it.printf(100, 840, id(font_small), Color::BLACK, "PDM Microphone: enabled (GPIO41/42)");`,
            },
          },
        },
      },
      {
        id: "touchscreen",
        label: "GT911 capacitive touch",
        defaultChecked: true,
        description: "E1003 touchscreen with GT911 touch events",
        supportedDevices: ["E1003"],
        requires: ["display"],
        contributes: {},
        perDevice: {
          E1003: {
            contributes: {
              buses: ["i2c"],
              blocks: [`# =============================================================================
# [11] GT911 capacitive touchscreen
# =============================================================================

touchscreen:
  - platform: gt911
    id: e1003_touch
    display: epaper_display
    interrupt_pin: GPIO2
    reset_pin: GPIO48
    transform:
      mirror_x: true
    on_touch:
      - logger.log:
          format: "Touch: x=%d, y=%d"
          args: ["touch.x", "touch.y"]`],
            },
          },
        },
      },
      {
        id: "sd_detect",
        label: "MicroSD detect",
        defaultChecked: true,
        description: "MicroSD power enable and card-detect input",
        requires: [],
        contributes: {
          buses: ["spi"],
          binarySensors: [`  # [9] SD card detect (LOW = card present)
  # SD 卡检测（低电平 = 卡已插入）
  #
  # NOTE on SD card in ESPHome:
  # ESPHome cannot directly access the SD card file system (read/write files,
  # create directories, etc.) the way Arduino can. In ESPHome, the SD card is
  # used indirectly by specific components:
  #   - online_image: caches downloaded images to SD card
  #   - media_player: plays audio files stored on the card
  #   - Works with PSRAM for large buffer allocation
  # For direct file operations (e.g. recording WAV files), use the Arduino framework.
  #
  # ESPHome 中 SD 卡的限制：
  # ESPHome 不能像 Arduino 那样直接操作 SD 卡文件系统（读写文件、创建目录等）。
  # SD 卡在 ESPHome 中由特定组件间接使用：
  #   - online_image：将下载的图片缓存到 SD 卡
  #   - media_player：播放卡上存储的音频文件
  #   - 配合 PSRAM 做大缓冲
  # 如需直接操作文件（如录音存 WAV），请使用 Arduino 框架。
  - platform: gpio
    pin:
      number: GPIO15
      mode: INPUT_PULLUP
      inverted: true
    id: sd_card_detect
    name: "SD Card Detected"`],
          onBoot: [`      # Turn on SD card power rail / 打开 SD 卡供电
      - output.turn_on: bsp_sd_enable`],
          displayLambda: `      // ---- SD card status / SD 卡状态 ----
      if (id(sd_card_detect).state) {
        it.printf(30, 305, id(font_small), "SD Card: inserted");
      } else {
        it.printf(30, 305, id(font_small), "SD Card: not detected");
      }`,
        },
        perDevice: {
          E1002: {
            contributes: {
              outputs: [`  # [9] SD card power enable / SD 卡供电使能
  - platform: gpio
    pin: GPIO16
    id: bsp_sd_enable`],
              displayLambda: `      // ---- SD card status (BLACK) / SD 卡状态（黑色）----
      if (id(sd_card_detect).state) {
        it.printf(30, 305, id(font_small), BLACK, "SD Card: inserted");
      } else {
        it.printf(30, 305, id(font_small), BLACK, "SD Card: not detected");
      }`,
            },
          },
          E1001: {
            contributes: {
              outputs: [`  # [9] SD card power enable / SD 卡供电使能
  - platform: gpio
    pin: GPIO16
    id: bsp_sd_enable`],
            },
          },
          E1003: {
            contributes: {
              outputs: [`  # [9] SD card power enable
  - platform: gpio
    pin: GPIO39
    id: bsp_sd_enable`],
              displayLambda: `      if (id(sd_card_detect).state) {
        it.printf(100, 760, id(font_small), Color::BLACK, "SD Card: inserted");
      } else {
        it.printf(100, 760, id(font_small), Color::BLACK, "SD Card: not detected");
      }`,
            },
          },
          E1004: {
            contributes: {
              outputs: [`  # [9] SD card power enable
  - platform: gpio
    pin: GPIO16
    id: bsp_sd_enable`],
              displayLambda: `      if (id(sd_card_detect).state) {
        it.printf(80, 620, id(font_medium), BLACK, "SD Card: inserted");
      } else {
        it.printf(80, 620, id(font_medium), BLACK, "SD Card: not detected");
      }`,
            },
          },
        },
      },
      {
        id: "deep_sleep",
        label: "Deep sleep",
        defaultChecked: true,
        description: "Deep sleep with the device-specific front-button wake source",
        requires: [],
        contributes: {},
        perDevice: {
          E1001: {
            contributes: {
              deepSleep: `# =============================================================================
# [10] Deep sleep / 深度睡眠
# The device wakes for run_duration, updates sensors & display, then sleeps.
# Press the right green KEY0 button (GPIO3) to wake manually at any time.
# 设备醒来 run_duration 时间后进入睡眠。按右侧绿色 KEY0 按键可手动唤醒。
# =============================================================================

deep_sleep:
  id: deep_sleep_1
  run_duration: 30s
  sleep_duration: 5min
  # ESP32-S3 only supports ext1 wakeup (ext0 not available)
  # ESP32-S3 仅支持 ext1 唤醒（ext0 不可用）
  esp32_ext1_wakeup:
    pins:
      - number: GPIO3
{{deepSleepWakeSharedPin}}        mode: INPUT_PULLUP
    mode: ANY_LOW`,
            },
          },
          E1002: {
            contributes: {
              deepSleep: `# =============================================================================
# [10] Deep sleep / 深度睡眠
# The device wakes for run_duration, updates sensors & display, then sleeps.
# Press the right green KEY0 button (GPIO3) to wake manually at any time.
# Color ePaper full refresh takes 25-40s — run_duration must exceed that.
# 设备醒来 run_duration 时间后进入睡眠。按右侧绿色 KEY0 按键可手动唤醒。
# 彩色墨水屏全刷需要 25-40 秒 — run_duration 必须大于此值。
# =============================================================================

deep_sleep:
  id: deep_sleep_1
  run_duration: 150s
  sleep_duration: 5min
  # ESP32-S3 only supports ext1 wakeup (ext0 not available)
  # ESP32-S3 仅支持 ext1 唤醒（ext0 不可用）
  esp32_ext1_wakeup:
    pins:
      - number: GPIO3
{{deepSleepWakeSharedPin}}        mode: INPUT_PULLUP
    mode: ANY_LOW`,
            },
          },
          E1003: {
            contributes: {
              deepSleep: `# =============================================================================
# [10] Deep sleep
# The device wakes, updates sensors and display, then sleeps.
# Press the right green KEY0 button (GPIO3) to wake manually at any time.
# =============================================================================

deep_sleep:
  id: deep_sleep_1
  run_duration: 90s
  sleep_duration: 5min
  esp32_ext1_wakeup:
    pins:
      - number: GPIO3
{{deepSleepWakeSharedPin}}        mode: INPUT_PULLUP
    mode: ANY_LOW`,
            },
          },
          E1004: {
            contributes: {
              deepSleep: `# =============================================================================
# [9] Deep sleep
# The device wakes, updates sensors and display, then sleeps.
# Press the front GPIO4 direction button to wake manually at any time.
# =============================================================================

deep_sleep:
  id: deep_sleep_1
  run_duration: 150s
  sleep_duration: 5min
  esp32_ext1_wakeup:
    pins:
      - number: GPIO4
{{deepSleepWakeSharedPin}}        mode: INPUT_PULLUP
    mode: ANY_LOW`,
            },
          },
        },
      },
    ],
    firmwareOptions: [],
  },
  {
    id: "trmnl",
    group: "official",
    name: "TRMNL",
    tagline: "Cloud-connected ePaper dashboard firmware for always-on information panels.",
    source: {
      label: "Official website",
      url: "https://trmnl.com/",
    },
    wiki: {
      label: "Wiki",
      url: "https://wiki.seeedstudio.com/reterminal_e10xx_trmnl/",
    },
    description:
      "TRMNL provides ready-to-run dashboard firmware for publishing calendar, task, metric, and plugin-based content to reTerminal ePaper displays.",
    logo: "assets/platforms/trmnl-logo.svg",
    preview: "assets/platforms/trmnl-preview.png",
    previewAlt: "TRMNL dashboard firmware preview",
    accent: "#3D3D3E",
    highlight: "#F8654B",
    supportedDevices: ["E1001", "E1002", "E1003", "E1004"],
    installReady: true,
    bullets: [
      "Official TRMNL firmware workflow",
      "Web-flashable device builds",
      "Available for E1001, E1002, E1003, and E1004",
    ],
    versions: [
      {
        version: "1.8.10",
        label: "Stable",
      },
    ],
    configFields: [],
    firmwareOptions: [
      {
        id: "TRMNL_reTerminal_E1001",
        name: "TRMNL Firmware",
        description: "Install TRMNL dashboard firmware for reTerminal E1001.",
        category: "Dashboard",
        compatible: ["E1001"],
        defaultVersion: "1.8.10",
        notes: [
          { type: "info", text: "After flashing, follow the TRMNL setup flow to connect Wi-Fi and pair the device with your TRMNL account." },
        ],
      },
      {
        id: "TRMNL_reTerminal_E1002",
        name: "TRMNL Firmware",
        description: "Install TRMNL dashboard firmware for reTerminal E1002.",
        category: "Dashboard",
        compatible: ["E1002"],
        defaultVersion: "1.8.10",
        notes: [
          { type: "info", text: "After flashing, follow the TRMNL setup flow to connect Wi-Fi and pair the device with your TRMNL account." },
        ],
      },
      {
        id: "TRMNL_reTerminal_E1003",
        name: "TRMNL Firmware",
        description: "Install TRMNL dashboard firmware for reTerminal E1003.",
        category: "Dashboard",
        compatible: ["E1003"],
        defaultVersion: "1.8.10",
        notes: [
          { type: "info", text: "After flashing, follow the TRMNL setup flow to connect Wi-Fi and pair the device with your TRMNL account." },
        ],
      },
      {
        id: "TRMNL_reTerminal_E1004",
        name: "TRMNL Firmware",
        description: "Install TRMNL dashboard firmware for reTerminal E1004.",
        category: "Dashboard",
        compatible: ["E1004"],
        defaultVersion: "1.8.10",
        notes: [
          { type: "info", text: "After flashing, follow the TRMNL setup flow to connect Wi-Fi and pair the device with your TRMNL account." },
        ],
      },
    ],
  },
  {
    id: "eezstudio",
    group: "official",
    name: "EEZ Studio",
    tagline: "Visual LVGL UI design and code generation for ePaper displays.",
    source: {
      label: "Official website",
      url: "https://www.envox.eu/studio/studio-introduction/",
    },
    wiki: {
      label: "Wiki",
      url: "https://wiki.seeedstudio.com/reterminal_e10xx_with_eezstudio/",
    },
    description:
      "EEZ Studio provides a visual drag-and-drop environment for designing LVGL-based UIs. Export your screen layout as C code, drop it into the project template, and compile with PlatformIO.",
    logo: "assets/platforms/eezstudio-logo.png",
    preview: "assets/platforms/eezstudio-preview.jpg",
    previewAlt: "EEZ Studio EcoLife dashboard on reTerminal ePaper display",
    accent: "#004966",
    highlight: "#00AEEF",
    supportedDevices: ["E1001", "E1002", "E1003", "E1004"],
    installReady: false,
    downloadMode: true,
    downloadUrl: "downloads/EEZStudio.zip",
    downloadSteps: [
      {
        title: "Download project template",
        description: "Click the button below to download the PlatformIO project template pre-configured for {deviceName}.",
      },
      {
        title: "Design your UI in EEZ Studio",
        description: "Open EEZ Studio, design your screen layout with widgets and images, then export the project as LVGL v9 C source code.",
      },
      {
        title: "Replace the UI folder",
        description: "Copy the exported files into the project's src/ui/ directory, replacing the default Hello World example.",
      },
      {
        title: "Compile and flash with PlatformIO",
        description: "Open the project in VS Code with PlatformIO, select the {deviceId} environment, click Build, then Upload to flash your custom UI.",
      },
    ],
    bullets: [
      "Visual drag-and-drop LVGL v9 UI editor",
      "Export C code directly into the project",
      "PlatformIO build workflow for all E-series devices",
    ],
    versions: [],
    configFields: [],
    firmwareOptions: [],
  },
  {
    id: "lvgl-epaper-status-panel",
    group: "official",
    name: "LVGL",
    tagline: "Ready-to-run LVGL status dashboard for reTerminal ePaper displays.",
    source: {
      label: "Official website",
      url: "https://lvgl.io/",
    },
    wiki: {
      label: "Wiki",
      url: "https://wiki.seeedstudio.com/epaper_work_with_lvgl",
    },
    description:
      "LVGL ePaper Status Panel renders a static device, network, and battery dashboard through LVGL 9 and the Seeed_GFX ePaper driver.",
    logo: "assets/platforms/lvgl-logo-colored.png",
    preview: "assets/platforms/lvgl-epaper-status-panel-preview.jpg",
    previewAlt: "LVGL ePaper status panel running on a reTerminal display",
    accent: "#353A40",
    highlight: "#4466F2",
    supportedDevices: ["E1001", "E1002", "E1003", "E1004"],
    detailTags: ["LVGL 9.5.0"],
    installReady: true,
    bullets: [
      "Static LVGL 9 status panel",
      "Seeed_GFX ePaper display pipeline",
      "Web-flashable builds for every E-Series display",
    ],
    versions: [
      {
        version: "1.0.0",
        label: "Stable",
      },
    ],
    configFields: [],
    firmwareOptions: [
      {
        id: "LVGL_StatusPanel_E1001",
        name: "LVGL Status Panel",
        description: "Install the LVGL status panel firmware for reTerminal E1001.",
        category: "Dashboard",
        compatible: ["E1001"],
        notes: [
          { type: "info", text: "After flashing, the device renders a static LVGL dashboard with device, network, and battery demo panels." },
        ],
      },
      {
        id: "LVGL_StatusPanel_E1002",
        name: "LVGL Status Panel",
        description: "Install the LVGL status panel firmware for reTerminal E1002.",
        category: "Dashboard",
        compatible: ["E1002"],
        notes: [
          { type: "info", text: "After flashing, the device renders a static LVGL dashboard with device, network, and battery demo panels." },
        ],
      },
      {
        id: "LVGL_StatusPanel_E1003",
        name: "LVGL Status Panel",
        description: "Install the LVGL status panel firmware for reTerminal E1003.",
        category: "Dashboard",
        compatible: ["E1003"],
        notes: [
          { type: "info", text: "After flashing, the device renders a static LVGL dashboard with device, network, and battery demo panels." },
        ],
      },
      {
        id: "LVGL_StatusPanel_E1004",
        name: "LVGL Status Panel",
        description: "Install the LVGL status panel firmware for reTerminal E1004.",
        category: "Dashboard",
        compatible: ["E1004"],
        notes: [
          { type: "info", text: "After flashing, the device renders a static LVGL dashboard with device, network, and battery demo panels." },
        ],
      },
    ],
  },
  {
    id: "zephyr",
    group: "official",
    name: "Zephyr",
    tagline: "RTOS board support for local firmware development.",
    source: {
      label: "Official website",
      url: "https://www.zephyrproject.org/",
    },
    wiki: {
      label: "Wiki",
      url: "https://wiki.seeedstudio.com/epaper_work_with_zephyr/",
    },
    description:
      "Zephyr provides upstream board documentation for reTerminal E1001, E1002, and E1003, including west-based build, flash, and monitor commands for ESP32-S3 development.",
    externalTool: {
      stepTitle: "Official docs",
      label: "Open Zephyr Board Docs",
      url: "https://docs.zephyrproject.org/latest/boards/seeed/reterminal_e1001/doc/index.html",
      urlsByDevice: {
        E1001: "https://docs.zephyrproject.org/latest/boards/seeed/reterminal_e1001/doc/index.html",
        E1002: "https://docs.zephyrproject.org/latest/boards/seeed/reterminal_e1002/doc/index.html",
        E1003: "https://docs.zephyrproject.org/latest/boards/seeed/reterminal_e1003/doc/index.html",
      },
      title: "Use the official Zephyr board documentation",
      description: "Open the selected board's Zephyr documentation to set up the west workspace, build samples, flash firmware, and monitor logs with the official Zephyr workflow.",
    },
    logo: "assets/platforms/zephyr-logo.png",
    preview: "assets/platforms/zephyr-preview.svg",
    previewAlt: "Zephyr board documentation and west workflow preview",
    accent: "#1B6CA8",
    highlight: "#5DBB63",
    supportedDevices: ["E1001", "E1002", "E1003"],
    detailTags: ["Zephyr RTOS"],
    installReady: false,
    bullets: [
      "Official upstream board documentation",
      "Local west build and flash workflow",
      "RTOS development path for ESP32-S3 projects",
    ],
    versions: [],
    configFields: [],
    firmwareOptions: [],
  },
  {
    id: "squareline",
    group: "official",
    name: "SquareLine Vision",
    tagline: "Visual UI workflow for embedded screen experiences.",
    source: {
      label: "Official website",
      url: "https://app.vision.squareline.io/",
    },
    wiki: {
      label: "Wiki",
      url: "https://wiki.seeedstudio.com/reterminal_e10xx_with_squareline_vision/",
    },
    description:
      "SquareLine Vision focuses on designing embedded interfaces visually, then preparing UI assets and implementation output for screen-based products.",
    logo: "assets/platforms/squareline-logo.png",
    preview: "assets/platforms/squareline-preview-43.png",
    previewAlt: "SquareLine Vision product preview",
    accent: "#004966",
    highlight: "#8FC31F",
    supportedDevices: ["E1002", "E1003"],
    installReady: false,
    bullets: [
      "Visual UI design workflow",
      "Useful for screen-first product demos",
      "Best with display-capable devices",
    ],
    versions: [
      {
        version: "1.3.0",
        label: "Preview",
      },
    ],
    configFields: [],
    firmwareOptions: [],
  },
  {
    id: "opendisplay",
    group: "official",
    name: "OpenDisplay",
    tagline: "Open-source ePaper firmware and protocol for BLE display control.",
    source: {
      label: "Official website",
      url: "https://www.opendisplay.org/",
    },
    wiki: {
      label: "Wiki",
      url: "https://wiki.seeedstudio.com/EN04_opendisplay/",
    },
    description:
      "OpenDisplay provides firmware and browser tools for low-power ePaper display projects, including BLE control, configuration, and image upload flows.",
    externalTool: {
      label: "Open OpenDisplay Toolbox",
      url: "https://opendisplay.org/firmware/toolbox/index.html",
      title: "Use the official OpenDisplay toolbox",
      description: "OpenDisplay firmware and browser tools are maintained by the OpenDisplay project. Continue there to install firmware, configure BLE workflows, and upload images.",
    },
    logo: "assets/platforms/opendisplay-logo-card-v2.png",
    preview: "assets/platforms/opendisplay-screen-enhanced.png",
    previewAlt: "OpenDisplay browser upload flow",
    accent: "#004966",
    highlight: "#8FC31F",
    supportedDevices: ["E1001", "E1002", "E1003", "EN04", "EN05"],
    installReady: false,
    bullets: [
      "BLE-oriented ePaper control",
      "Browser-based configuration and image upload",
      "Good for always-on information panels",
    ],
    versions: [
      {
        version: "0.1.0",
        label: "Preview",
      },
    ],
    configFields: [],
    firmwareOptions: [],
  },
  {
    id: "muse",
    group: "official",
    name: "Meta Muse",
    tagline: "Meta's personal AI agent, painting photos, weather and todo cards on your ePaper.",
    source: {
      label: "Muse Gadget SDK",
      url: "https://github.com/Seeed-Projects/seeedstudio-muse-gadget-sdk",
    },
    description:
      "Muse runs in Meta's cloud and turns a reTerminal ePaper into its always-on terminal: photos, weather cards, time and todo lists pushed right to the display. Flash the firmware with the official Muse web flasher, provision your SDK token, then pair the device in the Muse app.",
    externalTool: {
      label: "Open the Muse Web Flasher",
      url: "https://seeed-projects.github.io/seeedstudio-muse-gadget-sdk/",
      title: "Flash Muse firmware and provision your SDK token",
      description: "Muse needs an SDK token from gadgets.muse.ai (Account > SDK tokens). The official flasher handles flashing, token provisioning and pairing guidance in one flow.",
    },
    logo: "assets/platforms/muse-logo.png",
    preview: "assets/platforms/muse-preview.jpg",
    previewAlt: "Muse-pushed weather cards running on reTerminal E1001 and E1002",
    accent: "#004966",
    highlight: "#8FC31F",
    supportedDevices: ["E1001", "E1002"],
    installReady: false,
    bullets: [
      "Muse cloud agent pushes photos, weather, time and todo cards",
      "Free SDK token required from gadgets.muse.ai",
      "Region availability: US, Canada, Singapore (18+)",
    ],
    versions: [
      {
        version: "Follows the Muse Gadget SDK",
        label: "Upstream",
      },
    ],
    configFields: [],
    firmwareOptions: [],
  },
  {
    id: "tesserae",
    group: "official",
    name: "Tesserae",
    tagline: "Self-hosted ePaper dashboards in full colour and greyscale, with Home Assistant built in.",
    source: {
      label: "Official website",
      url: "https://tesserae.ink/",
    },
    wiki: {
      label: "Wiki",
      url: "https://wiki.seeedstudio.com/reterminal_e10xx_tesserae/",
    },
    description:
      "Tesserae is an open-source dashboard server you run at home as a Home Assistant App, a Docker container or a plain install. Compose dashboards in the browser from widgets and templates, and each device paints its frame and sleeps: all six Spectra 6 colours on the E1002, E1004 and EE02, and 16 greys on the E1003 and EE03. Firmware updates arrive over the air from your own server.",
    externalTool: {
      stepTitle: "Tesserae flasher",
      label: "Open the Tesserae flasher",
      url: "https://tesserae.ink/flash",
      urlsByDevice: {
        E1001: "https://tesserae.ink/flash?device=seeed-reterminal-e1001",
        E1002: "https://tesserae.ink/flash?device=seeed-reterminal-e1002",
        E1003: "https://tesserae.ink/flash?device=seeed-reterminal-e1003",
        E1004: "https://tesserae.ink/flash?device=seeed-reterminal-e1004",
        EE02: "https://tesserae.ink/flash?device=seeed-ee02",
        EE03: "https://tesserae.ink/flash?device=seeed-ee03",
      },
      title: "Flash with the Tesserae web flasher",
      description: "The Tesserae flasher installs the signed firmware for the selected device from Chrome or Edge, then can send your Wi-Fi and server address over the same USB cable. Set up the Tesserae server first; the Wiki guide covers every step from install to first dashboard.",
    },
    logo: "assets/platforms/tesserae-logo.svg",
    preview: "assets/platforms/tesserae-preview.jpg",
    previewAlt: "reTerminal E-series devices and XIAO ePaper kits painting Tesserae dashboards",
    accent: "#004966",
    highlight: "#8FC31F",
    supportedDevices: ["E1001", "E1002", "E1003", "E1004", "EE02", "EE03"],
    installReady: false,
    bullets: [
      "Self-hosted, with an optional hosted Cloud",
      "Full Spectra 6 colour and 16-level greyscale",
      "Home Assistant App, buttons and over-the-air updates",
    ],
    versions: [],
    configFields: [],
    firmwareOptions: [],
  },
  {
    id: "frameos",
    group: "official",
    name: "FrameOS",
    tagline: "An open-source operating system for ePaper frames, with scenes and touch UIs that run on the device.",
    source: {
      label: "Official website",
      url: "https://frameos.net/",
    },
    description:
      "FrameOS is an open-source operating system for smart frames. Scenes are small programs written in JavaScript or JSX with Tailwind classes, and the device draws them itself: large photos, calendars, games, and PDF and ePub readers, with touch on the E1003. The frame installs more scenes from its own scene store. It runs on its own, or you can link it to FrameOS Cloud or a self-hosted FrameOS server to manage it remotely, get over-the-air updates, build scenes with AI and use voice control on the E1001, E1002 and E1003.",
    externalTool: {
      stepTitle: "FrameOS flasher",
      label: "Open the FrameOS flasher",
      url: "https://flash.frameos.net/",
      urlsByDevice: {
        E1001: "https://flash.frameos.net/?board=seeed_reterminal_e1001",
        E1002: "https://flash.frameos.net/?board=seeed_reterminal_e1002",
        E1003: "https://flash.frameos.net/?board=seeed_reterminal_e1003",
        E1004: "https://flash.frameos.net/?board=seeed_reterminal_e1004",
        EE02: "https://flash.frameos.net/?board=seeed_xiao_ee02",
        EE03: "https://flash.frameos.net/?board=seeed_xiao_ee03",
        EE04: "https://flash.frameos.net/?board=seeed_xiao_ee04",
        EE05: "https://flash.frameos.net/?board=seeed_xiao_ee05",
      },
      title: "Flash with the FrameOS web flasher",
      description: "The FrameOS flasher checks the release signature, installs the firmware for the selected device from Chrome or Edge, then sends your Wi-Fi and a first set of scenes over the same USB cable. No account is needed. On the EE04 and EE05, pick the panel you plugged in on the flasher page too. You can link the frame to FrameOS Cloud or your own server later from its settings.",
    },
    logo: "assets/platforms/frameos-logo.svg",
    preview: "assets/platforms/frameos-preview.jpg",
    previewAlt: "FrameOS scenes rendered for the reTerminal E1004, E1003 and E1002",
    accent: "#1C7C66",
    highlight: "#8BAA3A",
    supportedDevices: ["E1001", "E1002", "E1003", "E1004", "EE02", "EE03", "EE04", "EE05"],
    installReady: false,
    bullets: [
      "Runs on its own, no server or account needed",
      "Scenes and touch UIs in JavaScript, drawn on the device",
      "Optional FrameOS Cloud or self-hosted server",
    ],
    versions: [],
    configFields: [],
    firmwareOptions: [],
  },
  {
    id: "voice-memo-reminder",
    group: "community",
    name: "Voice Memo Reminder",
    tagline: "Community AI voice memo project for ePaper reminder lists.",
    author: "limengdu",
    source: {
      label: "limengdu/ePaper-Voice-Memo",
      url: "https://github.com/limengdu/ePaper-Voice-Memo",
    },
    description:
      "Voice Memo Reminder records a spoken memo, sends it to Groq Whisper and Llama 3.3, then turns it into a sorted ePaper reminder list.",
    logo: "assets/brand/reterminal-epaper-icon.svg",
    preview: "assets/devices/reterminal-e1003.jpg",
    previewAlt: "reTerminal E1003 running an ePaper reminder workflow",
    accent: "#004966",
    highlight: "#8FC31F",
    supportedDevices: ["E1001", "E1002", "E1003"],
    installReady: true,
    bullets: [
      "Community project",
      "Voice-to-reminder workflow",
      "Requires Wi-Fi and a Groq API key",
    ],
    versions: [
      {
        version: "1.0.0",
        label: "Stable",
      },
    ],
    configFields: [],
    firmwareOptions: [
      {
        id: "ePaper_VoiceMemo_E1001",
        name: "Voice Memo Reminder",
        baseName: "Voice Memo Reminder",
        variantGroup: "ePaper_VoiceMemo_E1001",
        language: "en",
        languageLabel: "English",
        description: "AI-powered voice memo to ePaper reminder list. Hold KEY0 to record, release to create a sorted to-do item via Groq Whisper + Llama 3.3.",
        category: "Application",
        compatible: ["E1001"],
        configFields: [
          { id: "cfgWifiSsid", nvsKey: "wifiSsid", nvsType: "string", label: "Wi-Fi SSID", type: "text", defaultValue: "", placeholder: "Your Wi-Fi network name" },
          { id: "cfgWifiPass", nvsKey: "wifiPass", nvsType: "string", label: "Wi-Fi Password", type: "text", defaultValue: "", placeholder: "Your Wi-Fi password" },
          { id: "cfgApiKey", nvsKey: "apiKey", nvsType: "string", label: "Groq API Key", type: "text", defaultValue: "", placeholder: "gsk_..." },
        ],
        notes: [
          { type: "warning", text: "Requires a free Groq API key. Get one at https://console.groq.com — the free tier includes Whisper and Llama 3.3." },
          { type: "info", text: "Hold KEY0 to record (up to 20s), release to process. Reminders persist across reboots via NVS. The screen auto-refreshes every 5 minutes." },
        ],
      },
      {
        id: "ePaper_VoiceMemo_E1001_ZH",
        name: "Voice Memo Reminder (Chinese)",
        baseName: "Voice Memo Reminder",
        variantGroup: "ePaper_VoiceMemo_E1001",
        language: "zh",
        languageLabel: "Simplified Chinese",
        description: "Chinese language voice memo reminder with embedded TrueType font rendering. Hold KEY0 to record in Chinese.",
        category: "Application",
        compatible: ["E1001"],
        configFields: [
          { id: "cfgWifiSsid", nvsKey: "wifiSsid", nvsType: "string", label: "Wi-Fi SSID", type: "text", defaultValue: "", placeholder: "Your Wi-Fi network name" },
          { id: "cfgWifiPass", nvsKey: "wifiPass", nvsType: "string", label: "Wi-Fi Password", type: "text", defaultValue: "", placeholder: "Your Wi-Fi password" },
          { id: "cfgApiKey", nvsKey: "apiKey", nvsType: "string", label: "Groq API Key", type: "text", defaultValue: "", placeholder: "gsk_..." },
        ],
        notes: [
          { type: "warning", text: "Requires a free Groq API key. Get one at https://console.groq.com — the free tier includes Whisper and Llama 3.3." },
          { type: "info", text: "This firmware includes an embedded Chinese TrueType font. The E1001 layout uses a compact 4-card page without touch controls." },
        ],
      },
      {
        id: "ePaper_VoiceMemo_E1002",
        name: "Voice Memo Reminder",
        baseName: "Voice Memo Reminder",
        variantGroup: "ePaper_VoiceMemo_E1002",
        language: "en",
        languageLabel: "English",
        description: "AI-powered voice memo to ePaper reminder list. Hold KEY0 to record, release to create a sorted to-do item via Groq Whisper + Llama 3.3.",
        category: "Application",
        compatible: ["E1002"],
        configFields: [
          { id: "cfgWifiSsid", nvsKey: "wifiSsid", nvsType: "string", label: "Wi-Fi SSID", type: "text", defaultValue: "", placeholder: "Your Wi-Fi network name" },
          { id: "cfgWifiPass", nvsKey: "wifiPass", nvsType: "string", label: "Wi-Fi Password", type: "text", defaultValue: "", placeholder: "Your Wi-Fi password" },
          { id: "cfgApiKey", nvsKey: "apiKey", nvsType: "string", label: "Groq API Key", type: "text", defaultValue: "", placeholder: "gsk_..." },
        ],
        notes: [
          { type: "warning", text: "Requires a free Groq API key. Get one at https://console.groq.com — the free tier includes Whisper and Llama 3.3." },
          { type: "info", text: "Hold KEY0 to record (up to 20s), release to process. Reminders persist across reboots via NVS. The screen auto-refreshes every 5 minutes." },
        ],
      },
      {
        id: "ePaper_VoiceMemo_E1002_ZH",
        name: "Voice Memo Reminder (Chinese)",
        baseName: "Voice Memo Reminder",
        variantGroup: "ePaper_VoiceMemo_E1002",
        language: "zh",
        languageLabel: "Simplified Chinese",
        description: "Chinese language voice memo reminder with embedded TrueType font rendering. Hold KEY0 to record in Chinese.",
        category: "Application",
        compatible: ["E1002"],
        configFields: [
          { id: "cfgWifiSsid", nvsKey: "wifiSsid", nvsType: "string", label: "Wi-Fi SSID", type: "text", defaultValue: "", placeholder: "Your Wi-Fi network name" },
          { id: "cfgWifiPass", nvsKey: "wifiPass", nvsType: "string", label: "Wi-Fi Password", type: "text", defaultValue: "", placeholder: "Your Wi-Fi password" },
          { id: "cfgApiKey", nvsKey: "apiKey", nvsType: "string", label: "Groq API Key", type: "text", defaultValue: "", placeholder: "gsk_..." },
        ],
        notes: [
          { type: "warning", text: "Requires a free Groq API key. Get one at https://console.groq.com — the free tier includes Whisper and Llama 3.3." },
          { type: "info", text: "This firmware includes an embedded Chinese TrueType font. The E1002 layout uses a compact 4-card color page without touch controls." },
        ],
      },
      {
        id: "ePaper_VoiceMemo_E1003",
        name: "Voice Memo Reminder",
        baseName: "Voice Memo Reminder",
        variantGroup: "ePaper_VoiceMemo_E1003",
        language: "en",
        languageLabel: "English",
        description: "AI-powered voice memo to ePaper reminder list with touch checkboxes. Hold KEY0 to record, tap checkboxes to mark items done.",
        category: "Application",
        compatible: ["E1003"],
        configFields: [
          { id: "cfgWifiSsid", nvsKey: "wifiSsid", nvsType: "string", label: "Wi-Fi SSID", type: "text", defaultValue: "", placeholder: "Your Wi-Fi network name" },
          { id: "cfgWifiPass", nvsKey: "wifiPass", nvsType: "string", label: "Wi-Fi Password", type: "text", defaultValue: "", placeholder: "Your Wi-Fi password" },
          { id: "cfgApiKey", nvsKey: "apiKey", nvsType: "string", label: "Groq API Key", type: "text", defaultValue: "", placeholder: "gsk_..." },
        ],
        notes: [
          { type: "warning", text: "Requires a free Groq API key. Get one at https://console.groq.com — the free tier includes Whisper and Llama 3.3." },
          { type: "info", text: "Hold KEY0 to record (up to 20s), release to process. Tap a checkbox to mark it done. Reminders persist across reboots. The screen auto-refreshes every 5 minutes." },
        ],
      },
      {
        id: "ePaper_VoiceMemo_E1003_ZH",
        name: "Voice Memo Reminder (Chinese)",
        baseName: "Voice Memo Reminder",
        variantGroup: "ePaper_VoiceMemo_E1003",
        language: "zh",
        languageLabel: "Simplified Chinese",
        description: "Chinese language voice memo reminder with embedded TrueType font rendering. Hold KEY0 to record in Chinese, tap checkboxes to mark items done.",
        category: "Application",
        compatible: ["E1003"],
        configFields: [
          { id: "cfgWifiSsid", nvsKey: "wifiSsid", nvsType: "string", label: "Wi-Fi SSID", type: "text", defaultValue: "", placeholder: "Your Wi-Fi network name" },
          { id: "cfgWifiPass", nvsKey: "wifiPass", nvsType: "string", label: "Wi-Fi Password", type: "text", defaultValue: "", placeholder: "Your Wi-Fi password" },
          { id: "cfgApiKey", nvsKey: "apiKey", nvsType: "string", label: "Groq API Key", type: "text", defaultValue: "", placeholder: "gsk_..." },
        ],
        notes: [
          { type: "warning", text: "Requires a free Groq API key. Get one at https://console.groq.com — the free tier includes Whisper and Llama 3.3." },
          { type: "info", text: "This firmware includes an embedded Chinese TrueType font (~800KB). It renders Chinese text natively via OpenFontRender." },
        ],
      },
    ],
  },
  {
    id: "bus-arrival-display",
    group: "community",
    name: "Bus Arrival Display",
    tagline: "Live Singapore and Hong Kong bus arrivals for reTerminal E1001.",
    author: "Clair2929",
    source: {
      label: "Clair2929/A_Clear_idea",
      url: "https://github.com/Clair2929/A_Clear_idea",
    },
    description:
      "A configurable ePaper bus-arrival display using Singapore ArriveLah or the Hong Kong KMB/LWB API.",
    logo: "assets/brand/reterminal-epaper-icon.svg",
    preview: "assets/devices/reterminal-e1001.jpg",
    previewAlt: "reTerminal E1001 bus arrival display",
    accent: "#004966",
    highlight: "#8FC31F",
    supportedDevices: ["E1001"],
    installReady: true,
    bullets: [
      "Live bus arrivals on ePaper",
      "Singapore ArriveLah or Hong Kong KMB/LWB",
      "Wi-Fi and stop settings entered before flashing",
    ],
    versions: [],
    configFields: [],
    firmwareOptions: [
      {
        id: "Bus_Arrival_Display",
        name: "Bus Arrival Display",
        description: "Shows the current time, stop name, and upcoming bus arrivals on E1001.",
        category: "Application",
        compatible: ["E1001"],
        configFields: [
          { id: "cfgWifiSsid", nvsKey: "wifiSsid", nvsType: "string", label: "Wi-Fi SSID", type: "text", defaultValue: "", placeholder: "Your Wi-Fi network name" },
          { id: "cfgWifiPassword", nvsKey: "wifiPassword", nvsType: "string", label: "Wi-Fi password", type: "password", defaultValue: "", placeholder: "Your Wi-Fi password" },
          { id: "cfgBusProvider", nvsKey: "busProvider", nvsType: "string", label: "Bus provider", type: "text", defaultValue: "singapore", placeholder: "singapore or hongkongkmb" },
          { id: "cfgBusId", nvsKey: "busId", nvsType: "string", label: "Bus stop ID", type: "text", defaultValue: "", placeholder: "Provider-specific stop ID" },
          { id: "cfgBusName", nvsKey: "busName", nvsType: "string", label: "Bus stop name", type: "text", defaultValue: "", placeholder: "Name shown on the display" },
          { id: "cfgRefreshSeconds", nvsKey: "refreshSeconds", nvsType: "i32", label: "Refresh interval (seconds)", type: "number", defaultValue: 120, placeholder: "30 to 3600" },
        ],
        notes: [
          { type: "info", text: "Enter the Wi-Fi and bus-stop settings before flashing. Refresh values outside 30 to 3600 seconds are limited by the firmware." },
          { type: "warning", text: "Singapore and Hong Kong bus-stop IDs are not interchangeable. Use singapore or hongkongkmb for the matching API." },
        ],
      },
    ],
  },
  {
    id: "photoframe",
    group: "community",
    name: "ESP32 PhotoFrame",
    tagline: "Community ePaper photo frame firmware with measured-palette image quality and a web UI.",
    author: "aitjcize",
    source: {
      label: "esp32-photoframe",
      url: "https://aitjcize.github.io/esp32-photoframe/",
    },
    description:
      "ESP32 PhotoFrame replaces the stock firmware with a measured-palette dithering pipeline, a drag-and-drop web interface, deep-sleep power management, SD card and URL image sources, and Home Assistant integration.",
    logo: "assets/platforms/photoframe-logo.svg",
    preview: "assets/platforms/photoframe-preview.png",
    previewAlt: "ESP32 PhotoFrame web interface running on a reTerminal ePaper display",
    accent: "#5A3A1E",
    highlight: "#C8843C",
    supportedDevices: ["E1002", "E1003", "E1004"],
    installReady: true,
    // Versions mirror the latest upstream GitHub release at deploy time, so the
    // list comes exclusively from firmware/versions.json — no hardcoded fallback.
    requiresVersionManifest: true,
    bullets: [
      "Measured-palette dithering for accurate ePaper color",
      "Drag-and-drop web UI, REST API, and Home Assistant integration",
      "Deep-sleep power management with SD card and URL image sources",
    ],
    versions: [],
    configFields: [],
    firmwareOptions: [
      {
        id: "PhotoFrame_reTerminal_E1002",
        name: "ESP32 PhotoFrame",
        description: "Full-color photo frame firmware for the reTerminal E1002 (7.3\" Spectra 6). Includes the web interface, REST API, and Home Assistant integration.",
        category: "Application",
        compatible: ["E1002"],
        recommendedInstallMode: "erase",
        flashNotes: [
          { type: "warning", text: "This replaces the stock firmware and rewrites the partition table. Use the \"Erase + flash\" mode so the full-chip image at 0x0 writes over the stock layout cleanly." },
        ],
        notes: [
          { type: "info", text: "After flashing, the device starts a Wi-Fi setup portal. Join it (or use the companion app) to connect your network, then open the web interface to upload images and configure auto-rotation." },
        ],
      },
      {
        id: "PhotoFrame_reTerminal_E1003",
        name: "ESP32 PhotoFrame",
        description: "Grayscale photo frame firmware for the reTerminal E1003 (10.3\" 16-level grayscale). Includes the web interface, REST API, and Home Assistant integration.",
        category: "Application",
        compatible: ["E1003"],
        recommendedInstallMode: "erase",
        flashNotes: [
          { type: "warning", text: "This replaces the stock firmware and rewrites the partition table. Use the \"Erase + flash\" mode so the full-chip image at 0x0 writes over the stock layout cleanly." },
        ],
        notes: [
          { type: "info", text: "After flashing, the device starts a Wi-Fi setup portal. Join it (or use the companion app) to connect your network, then open the web interface to upload images and configure auto-rotation." },
        ],
      },
      {
        id: "PhotoFrame_reTerminal_E1004",
        name: "ESP32 PhotoFrame",
        description: "Full-color photo frame firmware for the reTerminal E1004 (13.3\" Spectra 6). Includes the web interface, REST API, and Home Assistant integration.",
        category: "Application",
        compatible: ["E1004"],
        recommendedInstallMode: "erase",
        flashNotes: [
          { type: "warning", text: "This replaces the stock firmware and rewrites the partition table. Use the \"Erase + flash\" mode so the full-chip image at 0x0 writes over the stock layout cleanly." },
        ],
        notes: [
          { type: "info", text: "After flashing, the device starts a Wi-Fi setup portal. Join it (or use the companion app) to connect your network, then open the web interface to upload images and configure auto-rotation." },
        ],
      },
    ],
  },
];

if (typeof module !== "undefined") {
  module.exports = {
    DEVICES,
    BOARDS,
    KITS,
    PANELS,
    HARDWARE_SERIES,
    DIY_KIT_BOARD_IDS,
    PLATFORM_GROUPS,
    PLATFORM_CARDS,
    getHardware,
    getBoard,
    getPanel,
    getEffectiveBoardId,
    getEffectivePanelId,
    isDriverBoard,
    getCompatiblePanels,
    resolveComboFirmwareId,
    groupSupportedHardware,
    getCompatiblePlatforms,
  };
}
