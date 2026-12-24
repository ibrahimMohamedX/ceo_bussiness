/**
 * Hardware content for the homepage.
 *
 * Every entry is either already published on the live site (MyCard NFC is in
 * the public portfolio) or is a capability line built from the technology the
 * site itself claims (ARM Cortex-M, Zephyr/FreeRTOS, BLE, LoRaWAN, Thread,
 * MQTT, Modbus, OPC UA). Nothing here invents a product, a customer, a price
 * or a certification.
 *
 * Photos: `image` is empty until a real photo of the board or device exists.
 * While it is empty the card renders a technical plate with its hardware code
 * instead of a stock image. Drop a Cloudinary publicId or a /public path into
 * `image` and the photo takes over the plate with no other change.
 */

export type HardwareCategory = "embedded" | "identity" | "iot" | "industrial";

export interface HardwareItem {
  slug: string;
  code: string;
  name: { en: string; ar: string };
  category: HardwareCategory;
  status?: { en: string; ar: string };
  image?: string;
  imageAlt?: { en: string; ar: string };
  specs: { en: string; ar: string }[];
  href?: string;
}

export const HARDWARE_CATEGORIES: {
  id: "all" | HardwareCategory;
  label: { en: string; ar: string };
}[] = [
  { id: "all", label: { en: "All hardware", ar: "كل الهاردوير" } },
  { id: "embedded", label: { en: "Embedded", ar: "Embedded" } },
  { id: "identity", label: { en: "Identity", ar: "الهوية" } },
  { id: "iot", label: { en: "IoT", ar: "IoT" } },
  { id: "industrial", label: { en: "Industrial", ar: "صناعي" } },
];

export const HARDWARE_ITEMS: HardwareItem[] = [
  {
    slug: "mycard-nfc",
    code: "HW-01",
    name: { en: "MyCard NFC", ar: "MyCard NFC" },
    category: "identity",
    status: { en: "Shipped", ar: "متسلّم" },
    specs: [
      { en: "NFC card with a dynamic QR", ar: "كارت NFC مع QR ديناميكي" },
      { en: "Hardware UID binding", ar: "ربط الهوية بمعرّف العتاد" },
      { en: "Admin dashboard for cards and limits", ar: "لوحة تحكم للكروت والصلاحيات" },
    ],
    href: "/portfolio/mycard-nfc-digital-cards",
  },
  {
    slug: "control-boards",
    code: "HW-02",
    name: { en: "Control boards", ar: "بوردات تحكم" },
    category: "embedded",
    specs: [
      { en: "ARM Cortex-M class microcontrollers", ar: "متحكمات ARM Cortex-M" },
      { en: "Multilayer PCB, schematic to bring-up", ar: "بورد متعدد الطبقات من المخطط للتشغيل" },
      { en: "Firmware in C/C++ on Zephyr or FreeRTOS", ar: "فيرموير C/C++ على Zephyr أو FreeRTOS" },
    ],
  },
  {
    slug: "edge-devices",
    code: "HW-03",
    name: { en: "Edge devices", ar: "أجهزة طرفية" },
    category: "iot",
    specs: [
      { en: "BLE, LoRaWAN and Thread radios", ar: "راديو BLE وLoRaWAN وThread" },
      { en: "Telemetry over MQTT", ar: "إرسال البيانات عبر MQTT" },
      { en: "Field firmware updates", ar: "تحديث الفيرموير من الميدان" },
    ],
  },
  {
    slug: "industrial-panels",
    code: "HW-04",
    name: { en: "Industrial panels", ar: "لوحات صناعية" },
    category: "industrial",
    specs: [
      { en: "Modbus and OPC UA on the plant network", ar: "Modbus وOPC UA على شبكة المصنع" },
      { en: "HMI built for a factory floor", ar: "شاشة تشغيل مصممة لأرضية المصنع" },
      { en: "Panel layout, wiring and labelling", ar: "تخطيط اللوحة والتوصيل والترقيم" },
    ],
  },
];

export interface HardwarePart {
  id: string;
  name: { en: string; ar: string };
  role: { en: string; ar: string };
  stack: string[];
  deliver: { en: string; ar: string };
}

export const HARDWARE_PARTS: HardwarePart[] = [
  {
    id: "01",
    name: { en: "Compute", ar: "المعالجة" },
    role: { en: "The microcontroller the device is built around.", ar: "المتحكم اللي الجهاز مبني عليه." },
    stack: ["ARM Cortex-M", "FPGA", "VHDL / Verilog", "C / C++"],
    deliver: {
      en: "Schematic review, board layout, and bring-up on the bench before any code ships.",
      ar: "مراجعة المخطط، تخطيط البورد، وتشغيله على الترابيزة قبل أي كود.",
    },
  },
  {
    id: "02",
    name: { en: "Firmware", ar: "الفيرموير" },
    role: { en: "Deterministic code that runs for years without a reboot.", ar: "كود حتمي يشتغل سنين من غير ما يتقفل." },
    stack: ["Zephyr RTOS", "FreeRTOS", "C / C++"],
    deliver: {
      en: "Task design, drivers, watchdog behaviour and update paths written to be maintained, not rewritten.",
      ar: "تصميم المهام والدريفرات وسلوك الواتش دوج ومسار التحديث، مكتوب يتصان مش يتعاد.",
    },
  },
  {
    id: "03",
    name: { en: "Radio", ar: "الراديو" },
    role: { en: "How the device talks when there is no cable.", ar: "إزاي الجهاز يتكلم من غير سلك." },
    stack: ["BLE", "LoRaWAN", "Thread", "MQTT"],
    deliver: {
      en: "Range and power budget tested in the field, not assumed from the datasheet.",
      ar: "المدى واستهلاك البطارية بيتقاسوا في الميدان مش من الداتاشيت.",
    },
  },
  {
    id: "04",
    name: { en: "Fieldbus", ar: "شبكة المصنع" },
    role: { en: "The wiring that connects the panel to the plant.", ar: "التوصيل اللي بيربط اللوحة بالمصنع." },
    stack: ["Modbus", "OPC UA", "MQTT"],
    deliver: {
      en: "Register maps documented, so the plant's own team can integrate without calling us.",
      ar: "خرايط الريجسترات موثّقة، فريق المصنع يربط بنفسه من غير ما يكلمنا.",
    },
  },
  {
    id: "05",
    name: { en: "Power", ar: "التغذية" },
    role: { en: "Rails, protection and heat inside the enclosure.", ar: "الجهد والحماية والحرارة جوه العلبة." },
    stack: ["Battery", "PoE", "24V industrial"],
    deliver: {
      en: "Measured draw and thermal headroom reported per unit, with the limits written down.",
      ar: "استهلاك مقاس وهامش حراري لكل وحدة، والحدود مكتوبة.",
    },
  },
  {
    id: "06",
    name: { en: "Validation", ar: "الاختبار" },
    role: { en: "Proof the device survives where it is installed.", ar: "إثبات إن الجهاز يعيش في مكان تركيبه." },
    stack: ["Bench rigs", "Soak tests", "Field logs"],
    deliver: {
      en: "Test records handed over with the device: what was run, on what, and what failed.",
      ar: "سجلات الاختبار بتتسلّم مع الجهاز: اختبرنا إيه، على إيه، وإيه اللي فشل.",
    },
  },
];

export const HW_COPY = {
  lineup: {
    eyebrow: { en: "HARDWARE", ar: "الهاردوير" },
    line1: { en: "Boards, devices", ar: "بوردات وأجهزة" },
    line2: { en: "and panels.", ar: "ولوحات تحكم." },
    description: {
      en: "Software is half the product. The other half is the board it runs on, the enclosure it sits in, and the panel on the factory floor.",
      ar: "السوفتوير نص المنتج. النص التاني هو البورد اللي بيشتغل عليه، والعلبة اللي قاعد فيها، واللوحة اللي على أرضية المصنع.",
    },
    slot: { en: "photo pending", ar: "الصورة لسه" },
    cta: { en: "See the hardware work", ar: "شوف شغل الهاردوير" },
  },
  parts: {
    eyebrow: { en: "PARTS & SPECS", ar: "الأجزاء والمواصفات" },
    line1: { en: "Every part,", ar: "كل جزء،" },
    line2: { en: "named.", ar: "باسمه." },
    description: {
      en: "What goes into one of our devices, why we pick each part, and what we hand over with it. Pick a part on the left.",
      ar: "اللي بيدخل في أي جهاز بنعمله، ليه بنختار كل جزء، وبنقابل إيه معاه. اختار جزء من الشمال.",
    },
    stackLabel: { en: "Built with", ar: "بيتبني بـ" },
    deliverLabel: { en: "What you get", ar: "بتاخد إيه" },
    cta: { en: "Send this spec to Archai", ar: "ابعت المواصفات دي لأركاي" },
  },
};
