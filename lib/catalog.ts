export type ProductCategory =
  | "pc-modding"
  | "automotive"
  | "miniatures"
  | "tactical-wearable"
  | "interior";

export type FabricationProcess = "FDM" | "SLA";

export interface MaterialOption {
  name: string;
  code: string;
  priceDelta: number;
  thermalRating: string;
}

export interface FinishTierOption {
  name: string;
  priceDelta: number;
  leadTime: string;
  note: string;
}

export interface ColorwayOption {
  name: string;
  hex: string;
  accentHex?: string;
}

export interface Product {
  slug: string;
  sku: string;
  name: string;
  series: string;
  process: FabricationProcess;
  category: ProductCategory;
  categoryLabel: string;
  basePrice: number;
  leadTime: string;
  status: "in-stock" | "made-to-order" | "sold-out";
  editionTotal?: number;
  editionRemaining?: number;
  shortDesc: string;
  longDesc: string;
  image?: string;
  meshType:
    | "monolith"
    | "grille"
    | "visor"
    | "intake"
    | "planter"
    | "chassis"
    | "engine"
    | "tactical"
    | "bust";
  materials: MaterialOption[];
  finishTiers?: FinishTierOption[];
  colorways: ColorwayOption[];
  specs: { label: string; value: string }[];
  compatibility?: string[];
  complianceNote?: string;
}

export interface MaterialSpec {
  code: string;
  process: FabricationProcess;
  name: string;
  tagline: string;
  thermalRating: string;
  uvResistance: string;
  layerTolerance: string;
  tensileStrength: string;
  finish: string;
  bestFor: string[];
  scoreThermal: number;
  scoreStrength: number;
  scoreUV: number;
}

export const PRODUCTS: Product[] = [
  // =========================================================================
  // 1. AUTOMOTIVE RESTORATION (Otomotiv Restorasyon) — €30 – €80
  // =========================================================================
  {
    slug: "classic-car-interior-trim",
    sku: "NX-AR-01",
    name: "Classic Car OEM Interior Trim Pieces",
    series: "Series_02",
    process: "FDM",
    category: "automotive",
    categoryLabel: "Automotive Restoration",
    basePrice: 45,
    leadTime: "3–5 Days",
    status: "made-to-order",
    editionTotal: 40,
    editionRemaining: 19,
    shortDesc:
      "Discontinued classic car bezels, console trim plates, and vent surrounds fabricated in UV-stable ASA & ABS.",
    longDesc:
      "Direct-fit replacements for brittle, cracked classic interior plastics. Chamber-printed in automotive-grade ASA or ABS to withstand direct summer sun and 105°C cabin temperatures without warping.",
    meshType: "intake",
    materials: [
      { name: "Automotive ASA (UV + Heat)", code: "ASA", priceDelta: 0, thermalRating: "105°C" },
      { name: "Industrial ABS", code: "ABS", priceDelta: 5, thermalRating: "100°C" },
      { name: "PA Nylon Composite", code: "PA-CF", priceDelta: 25, thermalRating: "120°C" },
    ],
    colorways: [
      { name: "OEM Satin Black", hex: "#161616", accentHex: "#404040" },
      { name: "Anthracite Grain", hex: "#2a2b2e", accentHex: "#52525b" },
      { name: "Classic Warm Grey", hex: "#52525b", accentHex: "#a1a1aa" },
    ],
    specs: [
      { label: "Process", value: "Enclosed Core-XY FDM" },
      { label: "Thermal Shield", value: "105°C Cabin Rated" },
      { label: "Tolerance", value: "±0.10mm OEM Fit" },
      { label: "UV Stability", value: "ISO Outdoor Rated" },
    ],
    compatibility: [
      "BMW E30 / E36 / E46 & Classic Mercedes",
      "80s–90s JDM & European Classics",
      "Custom Reverse-Engineering via Custom Lab",
    ],
  },
  {
    slug: "classic-discontinued-plastic-gears",
    sku: "NX-AR-02",
    name: "Rare Replacement Automotive Plastic Gears",
    series: "Series_02",
    process: "FDM",
    category: "automotive",
    categoryLabel: "Automotive Restoration",
    basePrice: 35,
    leadTime: "3–5 Days",
    status: "made-to-order",
    editionTotal: 60,
    editionRemaining: 31,
    shortDesc:
      "Precision-cut odometer, sunroof, HVAC flap, and window regulator gears printed in self-lubricating PA Nylon.",
    longDesc:
      "Replace stripped, impossible-to-source OEM plastic gears with high-wear PA Nylon or ASA reproductions engineered for tight tooth mesh and high thermal endurance.",
    meshType: "grille",
    materials: [
      { name: "PA Nylon (High-Wear)", code: "PA-CF", priceDelta: 15, thermalRating: "120°C" },
      { name: "Automotive ASA", code: "ASA", priceDelta: 0, thermalRating: "105°C" },
      { name: "Industrial ABS", code: "ABS", priceDelta: 5, thermalRating: "100°C" },
    ],
    colorways: [
      { name: "Natural Nylon Black", hex: "#18181b", accentHex: "#52525b" },
      { name: "Technical Graphite", hex: "#33363b", accentHex: "#71717a" },
    ],
    specs: [
      { label: "Tooth Precision", value: "0.08mm Micro-Step" },
      { label: "Wear Rating", value: "High-Cycle Nylon" },
      { label: "Thermal Limit", value: "Up to 120°C" },
      { label: "Applications", value: "Odometer / Sunroof / HVAC" },
    ],
  },
  {
    slug: "classic-cabin-knobs-switches",
    sku: "NX-AR-03",
    name: "Classic Cabin Control Knobs & Switch Caps",
    series: "Series_02",
    process: "FDM",
    category: "automotive",
    categoryLabel: "Automotive Restoration",
    basePrice: 30,
    leadTime: "48h Dispatch",
    status: "in-stock",
    editionTotal: 50,
    editionRemaining: 27,
    shortDesc:
      "Tactile knurled climate dials, radio knobs, and dash switch caps in UV-proof satin ASA.",
    longDesc:
      "Restore missing or sun-faded cabin controls with precision D-shaft fitment and crisp tactile knurling. Heat-proof polymers ensure zero softening in parked summer vehicles.",
    meshType: "monolith",
    materials: [
      { name: "Automotive ASA", code: "ASA", priceDelta: 0, thermalRating: "105°C" },
      { name: "Industrial ABS", code: "ABS", priceDelta: 4, thermalRating: "100°C" },
    ],
    colorways: [
      { name: "OEM Satin Black", hex: "#141414", accentHex: "#3f3f46" },
      { name: "Amber Indicator Accent", hex: "#1c1917", accentHex: "#f59e0b" },
    ],
    specs: [
      { label: "Shaft Fitment", value: "D-Shaft / Splined OEM" },
      { label: "Thermal Shield", value: "105°C Rated" },
      { label: "Surface", value: "Knurled Satin Matte" },
      { label: "Dispatch", value: "48h Turnaround" },
    ],
  },

  // =========================================================================
  // 2. AUTOMOTIVE ACCESSORIES (Otomotiv Aksesuar) — €25 – €60
  // =========================================================================
  {
    slug: "tuning-gauge-pod-panel",
    sku: "NX-AA-01",
    name: "Tuning Dual-Gauge Cockpit Panel",
    series: "Series_02",
    process: "FDM",
    category: "automotive",
    categoryLabel: "Automotive Accessories",
    basePrice: 45,
    leadTime: "48h Dispatch",
    status: "in-stock",
    editionTotal: 50,
    editionRemaining: 22,
    shortDesc:
      "Driver-angled 52mm / 60mm tuning gauge pods printed in heat-resistant PETG and automotive ASA.",
    longDesc:
      "OEM+ vent and pillar gauge housings angled toward the driver for instant boost, AFR, and oil temp readability. Zero permanent dash cutting required.",
    meshType: "intake",
    materials: [
      { name: "Heat-Resistant PETG", code: "PETG-CF", priceDelta: 0, thermalRating: "85°C" },
      { name: "Automotive ASA", code: "ASA", priceDelta: 12, thermalRating: "105°C" },
    ],
    colorways: [
      { name: "OEM Satin Black", hex: "#141414", accentHex: "#3f3f46" },
      { name: "Carbon Matte", hex: "#232528", accentHex: "#52525b" },
    ],
    specs: [
      { label: "Gauge Cutout", value: "Dual 52mm / 60mm" },
      { label: "Thermal Rating", value: "Up to 105°C (ASA)" },
      { label: "Install", value: "Direct Vent / DIN Clip" },
      { label: "Compatibility", value: "AEM, VDO, Stack, Innovate" },
    ],
  },
  {
    slug: "custom-console-cupholder",
    sku: "NX-AA-02",
    name: "Custom Center-Console Cupholder Insert",
    series: "Series_01",
    process: "FDM",
    category: "automotive",
    categoryLabel: "Automotive Accessories",
    basePrice: 30,
    leadTime: "48h Dispatch",
    status: "in-stock",
    editionTotal: 75,
    editionRemaining: 41,
    shortDesc:
      "Drop-in custom dual cupholders engineered for classic and sports cars that left the factory without them.",
    longDesc:
      "Built in warp-resistant PETG or ASA with anti-rattle geometry and optional coin/key tray. Installs cleanly into existing console pockets with zero drilling.",
    meshType: "planter",
    materials: [
      { name: "Heat-Resistant PETG", code: "PETG-CF", priceDelta: 0, thermalRating: "85°C" },
      { name: "Automotive ASA", code: "ASA", priceDelta: 10, thermalRating: "105°C" },
    ],
    colorways: [
      { name: "OEM Satin Black", hex: "#161616", accentHex: "#404040" },
      { name: "Anthracite", hex: "#27272a", accentHex: "#52525b" },
    ],
    specs: [
      { label: "Cup Diameter", value: "72mm – 84mm Dual Fit" },
      { label: "Heat Shield", value: "No Summer Melt (PETG/ASA)" },
      { label: "Install", value: "Drop-In Friction Fit" },
      { label: "Dispatch", value: "48h Turnaround" },
    ],
  },
  {
    slug: "automotive-dash-phone-mount",
    sku: "NX-AA-03",
    name: "Heat-Proof Custom Dash Phone Mount",
    series: "Series_01",
    process: "FDM",
    category: "automotive",
    categoryLabel: "Automotive Accessories",
    basePrice: 25,
    leadTime: "48h Dispatch",
    status: "in-stock",
    editionTotal: 80,
    editionRemaining: 49,
    shortDesc:
      "Vehicle-specific MagSafe & clamp phone mounts printed in high-temp PETG/ASA for zero windshield droop.",
    longDesc:
      "Engineered to clip directly into specific dash seams and vents without cheap suction cups. Never sags or softens under harsh summer cabin heat.",
    meshType: "monolith",
    materials: [
      { name: "Heat-Resistant PETG", code: "PETG-CF", priceDelta: 0, thermalRating: "85°C" },
      { name: "Automotive ASA", code: "ASA", priceDelta: 8, thermalRating: "105°C" },
    ],
    colorways: [
      { name: "Obsidian Matte", hex: "#141414", accentHex: "#3f3f46" },
      { name: "Carbon Graphite", hex: "#26282b", accentHex: "#52525b" },
    ],
    specs: [
      { label: "Mount Interface", value: "17mm Ball / MagSafe Ring" },
      { label: "Thermal Rating", value: "85°C – 105°C" },
      { label: "Vibration", value: "Rigid Zero-Wobble" },
      { label: "Dispatch", value: "48h Turnaround" },
    ],
  },

  // =========================================================================
  // 3. PC MODDING — €150 – €400
  // =========================================================================
  {
    slug: "axon-itx-custom-chassis",
    sku: "NX-PC-01",
    name: "AXON-ITX Scratch-Built Custom PC Case",
    series: "Bespoke",
    process: "FDM",
    category: "pc-modding",
    categoryLabel: "PC Modding",
    basePrice: 185,
    leadTime: "7–10 Days",
    status: "made-to-order",
    editionTotal: 15,
    editionRemaining: 6,
    shortDesc:
      "Small-form-factor Mini-ITX chassis designed from scratch on large-format FDM printers with brass heat-set inserts.",
    longDesc:
      "Architectural SFF PC enclosure engineered for high-airflow custom rigs. Printed in heat-resistant PETG or chamber-annealed ABS with 24+ brass M3 inserts and optional wet-sanded automotive paint.",
    meshType: "chassis",
    materials: [
      { name: "Structural PETG-CF", code: "PETG-CF", priceDelta: 0, thermalRating: "85°C" },
      { name: "Chamber-Annealed ABS", code: "ABS", priceDelta: 45, thermalRating: "100°C" },
      { name: "PA-CF Carbon Nylon", code: "PA-CF", priceDelta: 95, thermalRating: "120°C" },
    ],
    finishTiers: [
      {
        name: "Raw Industrial Matte",
        priceDelta: 0,
        leadTime: "7–10 Days",
        note: "Direct off-bed matte carbon finish with brass inserts installed",
      },
      {
        name: "Hand-Sanded & Painted Pro",
        priceDelta: 120,
        leadTime: "12–16 Days",
        note: "Multi-stage wet sanding, primer & bespoke automotive paint",
      },
    ],
    colorways: [
      { name: "Stealth Carbon", hex: "#161618", accentHex: "#52525b" },
      { name: "Tungsten Grey", hex: "#383b40", accentHex: "#a1a1aa" },
      { name: "Signal White", hex: "#e4e4e7", accentHex: "#ffffff" },
    ],
    specs: [
      { label: "Form Factor", value: "Mini-ITX + SFX / SFX-L" },
      { label: "GPU Clearance", value: "Up to 330mm Triple-Slot" },
      { label: "Hardware", value: "24x Brass M3 Heat-Set" },
      { label: "Volume", value: "6.8 Liters" },
    ],
    compatibility: [
      "All Standard Mini-ITX Motherboards",
      "RTX 4080 / 4090 / 50-Series",
      "240mm AIO or Low-Profile Air Coolers",
    ],
  },

  // =========================================================================
  // 4. PC MODDING ACCESSORIES (PC Modding Aksesuar) — €15 – €45
  // =========================================================================
  {
    slug: "vertical-gpu-anti-sag-bracket",
    sku: "NX-PA-01",
    name: "Vertical GPU Support & Anti-Sag Monolith",
    series: "Series_01",
    process: "FDM",
    category: "pc-modding",
    categoryLabel: "PC Modding Accessories",
    basePrice: 24,
    leadTime: "48h Dispatch",
    status: "in-stock",
    editionTotal: 100,
    editionRemaining: 48,
    shortDesc:
      "Brutalist vertical GPU mounting brackets & telescopic anti-sag columns with magnetic N52 base.",
    longDesc:
      "Eliminate heavy triple-slot GPU sag with precision-threaded height adjustment (68mm–125mm) and silicone contact pads. Available in crisp Matte PLA+ or high-temp PETG.",
    meshType: "monolith",
    materials: [
      { name: "Matte PLA+", code: "PLA-PRO", priceDelta: 0, thermalRating: "60°C" },
      { name: "Heat-Resistant PETG", code: "PETG-CF", priceDelta: 8, thermalRating: "85°C" },
    ],
    colorways: [
      { name: "Obsidian Matte", hex: "#141414", accentHex: "#3f3f46" },
      { name: "Tungsten Grey", hex: "#3a3d42", accentHex: "#71717a" },
      { name: "Signal White", hex: "#d4d4d8", accentHex: "#ffffff" },
    ],
    specs: [
      { label: "Height Range", value: "68mm – 125mm Threaded" },
      { label: "Base Retention", value: "Dual N52 Neodymium" },
      { label: "Tolerance", value: "0.08mm Core-XY" },
      { label: "Dispatch", value: "48h Fast Ship" },
    ],
  },
  {
    slug: "custom-parametric-fan-grille",
    sku: "NX-PA-02",
    name: "Custom Parametric 120mm / 140mm Fan Grille",
    series: "Series_01",
    process: "FDM",
    category: "pc-modding",
    categoryLabel: "PC Modding Accessories",
    basePrice: 16,
    leadTime: "48h Dispatch",
    status: "in-stock",
    editionTotal: 120,
    editionRemaining: 64,
    shortDesc:
      "Low-turbulence architectural PC fan grilles & radiator shrouds with countersunk black oxide hardware.",
    longDesc:
      "Algorithmically lofted hex & brutalist-blade grilles designed to cut intake turbulence while transforming open-frame ITX and liquid-cooled radiators.",
    meshType: "grille",
    materials: [
      { name: "Matte PLA+", code: "PLA-PRO", priceDelta: 0, thermalRating: "60°C" },
      { name: "Heat-Resistant PETG", code: "PETG-CF", priceDelta: 6, thermalRating: "85°C" },
    ],
    finishTiers: [
      {
        name: "Single 120mm / 140mm Grille",
        priceDelta: 0,
        leadTime: "48h Dispatch",
        note: "Includes 4x black oxide M3 countersunk screws",
      },
      {
        name: "3-Pack Radiator Bundle",
        priceDelta: 24,
        leadTime: "48h Dispatch",
        note: "Matched colorway set for 360mm / 420mm radiators",
      },
    ],
    colorways: [
      { name: "Obsidian Matte", hex: "#141414", accentHex: "#3f3f46" },
      { name: "Cobalt Rim", hex: "#172554", accentHex: "#3b82f6" },
      { name: "Signal White", hex: "#d4d4d8", accentHex: "#ffffff" },
    ],
    specs: [
      { label: "Mount Standard", value: "120mm / 140mm Pitch" },
      { label: "Open Area", value: "86.4% High-Airflow" },
      { label: "Profile Depth", value: "11.5mm" },
      { label: "Dispatch", value: "48h Fast Ship" },
    ],
  },

  // =========================================================================
  // 5. ENGINE MINIATURES (Motor Minyatürleri — SLA Resin) — Kit €40–€80 | Painted €150–€300
  // =========================================================================
  {
    slug: "2jz-gte-engine-miniature",
    sku: "NX-MN-01",
    name: "2JZ-GTE Inline-6 Scale Engine Model",
    series: "Series_02",
    process: "SLA",
    category: "miniatures",
    categoryLabel: "Engine Miniatures",
    basePrice: 55,
    leadTime: "4–6 Days",
    status: "made-to-order",
    editionTotal: 30,
    editionRemaining: 11,
    shortDesc:
      "12K SLA resin miniature of the legendary Toyota 2JZ-GTE single-turbo inline-6 — Raw Kit or Airbrush Painted.",
    longDesc:
      "Cured at 0.025mm SLA resin precision capturing the iconic intake plenum, billet-style fuel rail, exposed cam gears, and big single turbocharger.",
    meshType: "engine",
    materials: [
      { name: "ABS-Like Detail Resin (SLA)", code: "SLA-ABS", priceDelta: 0, thermalRating: "75°C" },
      { name: "Tough Collector Resin (SLA)", code: "SLA-TOUGH", priceDelta: 15, thermalRating: "80°C" },
    ],
    finishTiers: [
      {
        name: "Unpainted Builder Kit (Raw SLA)",
        priceDelta: 0,
        leadTime: "4–6 Days",
        note: "UV-cured, supports cleaned, ready for primer & paint",
      },
      {
        name: "Hand-Painted Airbrush Collector Edition",
        priceDelta: 155,
        leadTime: "10–14 Days",
        note: "Metallic airbrush, heat-blued titanium exhaust & serialized stand",
      },
    ],
    colorways: [
      { name: "Supra Crimson Valve Cover", hex: "#27272a", accentHex: "#ef4444" },
      { name: "Raw Billet Aluminum", hex: "#52525b", accentHex: "#d4d4d8" },
      { name: "Midnight Purple Accent", hex: "#1e1b4b", accentHex: "#a855f7" },
    ],
    specs: [
      { label: "Process", value: "12K SLA Photopolymer" },
      { label: "Resolution", value: "0.025mm Micro-Detail" },
      { label: "Scale", value: "1:6 Desktop Display" },
      { label: "Base", value: "Engine Stand Included" },
    ],
  },
  {
    slug: "rb26dett-skyline-engine-miniature",
    sku: "NX-MN-02",
    name: "RB26DETT Skyline Scale Engine Model",
    series: "Series_02",
    process: "SLA",
    category: "miniatures",
    categoryLabel: "Engine Miniatures",
    basePrice: 55,
    leadTime: "4–6 Days",
    status: "made-to-order",
    editionTotal: 30,
    editionRemaining: 14,
    shortDesc:
      "Ultra-detailed SLA resin scale model of the Nissan RB26DETT twin-turbo inline-6 with individual throttle bodies.",
    longDesc:
      "Faithfully captures the signature twin-cam valley cover, 6-runner intake manifold, and twin-turbo piping. Choose the builder's unpainted resin kit or full studio airbrush finish.",
    meshType: "engine",
    materials: [
      { name: "ABS-Like Detail Resin (SLA)", code: "SLA-ABS", priceDelta: 0, thermalRating: "75°C" },
      { name: "Tough Collector Resin (SLA)", code: "SLA-TOUGH", priceDelta: 15, thermalRating: "80°C" },
    ],
    finishTiers: [
      {
        name: "Unpainted Builder Kit (Raw SLA)",
        priceDelta: 0,
        leadTime: "4–6 Days",
        note: "Precision-cured multi-part resin kit",
      },
      {
        name: "Hand-Painted Airbrush Collector Edition",
        priceDelta: 155,
        leadTime: "10–14 Days",
        note: "Nismo-style wrinkle finish, metallic piping & plinth",
      },
    ],
    colorways: [
      { name: "Nismo Wrinkle Black", hex: "#18181b", accentHex: "#ef4444" },
      { name: "Bayside Blue Accent", hex: "#172554", accentHex: "#3b82f6" },
      { name: "Nur Gold Cam Cover", hex: "#292524", accentHex: "#eab308" },
    ],
    specs: [
      { label: "Process", value: "12K SLA Photopolymer" },
      { label: "Resolution", value: "0.025mm Micro-Detail" },
      { label: "Scale", value: "1:6 Desktop Display" },
      { label: "Induction", value: "Twin-Turbo + ITB Detail" },
    ],
  },
  {
    slug: "twin-turbo-v8-engine-miniature",
    sku: "NX-MN-03",
    name: "Twin-Turbo V8 Scale Engine Model",
    series: "Series_02",
    process: "SLA",
    category: "miniatures",
    categoryLabel: "Engine Miniatures",
    basePrice: 65,
    leadTime: "5–7 Days",
    status: "made-to-order",
    editionTotal: 25,
    editionRemaining: 9,
    shortDesc:
      "High-detail SLA resin V8 performance block with dual-bank headers, front-mount twin turbos, and serpentine pulleys.",
    longDesc:
      "A centerpiece desktop sculpture for motorsport builders. Printed in 12K ABS-Like Resin with crisp finned valve covers and braided-look oil lines.",
    meshType: "engine",
    materials: [
      { name: "ABS-Like Detail Resin (SLA)", code: "SLA-ABS", priceDelta: 0, thermalRating: "75°C" },
      { name: "Tough Collector Resin (SLA)", code: "SLA-TOUGH", priceDelta: 15, thermalRating: "80°C" },
    ],
    finishTiers: [
      {
        name: "Unpainted Builder Kit (Raw SLA)",
        priceDelta: 0,
        leadTime: "5–7 Days",
        note: "UV-cured resin kit ready for custom painting",
      },
      {
        name: "Hand-Painted Airbrush Collector Edition",
        priceDelta: 185,
        leadTime: "12–16 Days",
        note: "Full airbrushed cast-iron/aluminum block, copper headers & display base",
      },
    ],
    colorways: [
      { name: "Cast Gunmetal / Amber", hex: "#262626", accentHex: "#f59e0b" },
      { name: "Carbon / Racing Red", hex: "#18181b", accentHex: "#dc2626" },
    ],
    specs: [
      { label: "Process", value: "12K SLA Photopolymer" },
      { label: "Resolution", value: "0.025mm Micro-Detail" },
      { label: "Scale", value: "1:6 Desktop Display" },
      { label: "Stand", value: "Heavy Display Cradle" },
    ],
  },

  // =========================================================================
  // 6. AIRSOFT ACCESSORIES (Airsoft Aksesuar) — €80 – €200
  // =========================================================================
  {
    slug: "custom-airsoft-stock-pacf",
    sku: "NX-AS-01",
    name: "Custom PA-CF Tactical Airsoft Stock",
    series: "Series_02",
    process: "FDM",
    category: "tactical-wearable",
    categoryLabel: "Airsoft Accessories",
    basePrice: 85,
    leadTime: "4–6 Days",
    status: "made-to-order",
    editionTotal: 30,
    editionRemaining: 13,
    shortDesc:
      "Skeletonized, impact-resistant custom Airsoft stocks printed in PA-CF Carbon Nylon or Ultra-Tough PETG.",
    longDesc:
      "Engineered for CQB agility and field durability with integrated battery compartment routing and matte non-reflective carbon texture.",
    meshType: "tactical",
    materials: [
      { name: "Ultra-Tough PETG-CF", code: "PETG-CF", priceDelta: 0, thermalRating: "85°C" },
      { name: "PA-CF Carbon Fiber Nylon", code: "PA-CF", priceDelta: 35, thermalRating: "120°C" },
    ],
    colorways: [
      { name: "Forged Carbon Black", hex: "#141416", accentHex: "#3f3f46" },
      { name: "Tactical Olive", hex: "#2d3528", accentHex: "#5a6b4e" },
      { name: "FDE Sand", hex: "#6b5d4d", accentHex: "#a8957e" },
    ],
    specs: [
      { label: "Material", value: "PA12-CF / Tough PETG" },
      { label: "Mount", value: "Standard AEG Buffer / 1913" },
      { label: "Weight", value: "215g Ultralight" },
      { label: "Infill", value: "High-Impact Gyroid" },
    ],
    complianceNote:
      "Non-ballistic 3D-printed polymer replica accessory — strictly for Airsoft / recreational sport use only. Not compatible with real firearms.",
  },
  {
    slug: "custom-airsoft-handguard-mlok",
    sku: "NX-AS-02",
    name: "Custom M-LOK Airsoft Handguard Shroud",
    series: "Series_02",
    process: "FDM",
    category: "tactical-wearable",
    categoryLabel: "Airsoft Accessories",
    basePrice: 95,
    leadTime: "5–7 Days",
    status: "made-to-order",
    editionTotal: 25,
    editionRemaining: 10,
    shortDesc:
      "Ergonomic modular Airsoft handguards with M-LOK style accessory slots and reinforced PA-CF rigidity.",
    longDesc:
      "Designed for AEG and GBB Airsoft platforms needing lightweight front-end balance and aggressive sci-fi / brutalist lines.",
    meshType: "tactical",
    materials: [
      { name: "Ultra-Tough PETG-CF", code: "PETG-CF", priceDelta: 0, thermalRating: "85°C" },
      { name: "PA-CF Carbon Fiber Nylon", code: "PA-CF", priceDelta: 40, thermalRating: "120°C" },
    ],
    colorways: [
      { name: "Forged Carbon Black", hex: "#141416", accentHex: "#3f3f46" },
      { name: "Tactical Olive", hex: "#2d3528", accentHex: "#5a6b4e" },
    ],
    specs: [
      { label: "Length", value: "7\" / 9.5\" / 12\" Options" },
      { label: "Slots", value: "Modular M-LOK Pattern" },
      { label: "Hardware", value: "Stainless M4 + Brass Inserts" },
      { label: "Impact Rating", value: "Field-Tested PA-CF" },
    ],
    complianceNote:
      "Non-ballistic 3D-printed polymer replica accessory — strictly for Airsoft / recreational sport use only. Not compatible with real firearms.",
  },
  {
    slug: "airsoft-tactical-conversion-kit",
    sku: "NX-AS-03",
    name: "PA-CF Tactical Airsoft Conversion Kit",
    series: "Series_02",
    process: "FDM",
    category: "tactical-wearable",
    categoryLabel: "Airsoft Accessories",
    basePrice: 145,
    leadTime: "6–9 Days",
    status: "made-to-order",
    editionTotal: 20,
    editionRemaining: 7,
    shortDesc:
      "Complete carbine conversion kit turning standard Airsoft pistols (AAP-01 / Hi-Capa / G-Series) into cyberpunk SMGs.",
    longDesc:
      "Full drop-in polymer chassis with top optic rail, folding stock mount, and tracer-ready front shroud. Annealed in PA-CF Carbon Nylon for uncompromising stiffness.",
    meshType: "tactical",
    materials: [
      { name: "Ultra-Tough PETG-CF", code: "PETG-CF", priceDelta: 0, thermalRating: "85°C" },
      { name: "PA-CF Carbon Fiber Nylon", code: "PA-CF", priceDelta: 55, thermalRating: "120°C" },
    ],
    colorways: [
      { name: "Forged Carbon Black", hex: "#141416", accentHex: "#3f3f46" },
      { name: "Urban Tungsten", hex: "#383b40", accentHex: "#71717a" },
      { name: "FDE Sand", hex: "#6b5d4d", accentHex: "#a8957e" },
    ],
    specs: [
      { label: "Platforms", value: "AAP-01 / Hi-Capa / G-Series" },
      { label: "Material", value: "PA12-CF Carbon Nylon" },
      { label: "Weight", value: "420g Complete Body" },
      { label: "Hardware", value: "Full Stainless Bolt Pack" },
    ],
    complianceNote:
      "Non-ballistic 3D-printed polymer replica accessory — strictly for Airsoft / recreational sport use only. Not compatible with real firearms.",
  },

  // =========================================================================
  // 7. POP CULTURE & ANIME (Pop Kültür & Anime — SLA Resin) — Kit €50–€100 | Painted €200–€500+
  // =========================================================================
  {
    slug: "limited-anime-manga-figure",
    sku: "NX-PC-08",
    name: "Limited Edition Anime / Manga Collector Figure",
    series: "Series_02",
    process: "SLA",
    category: "miniatures",
    categoryLabel: "Pop Culture & Anime",
    basePrice: 75,
    leadTime: "5–8 Days",
    status: "made-to-order",
    editionTotal: 20,
    editionRemaining: 6,
    shortDesc:
      "Numbered 12K SLA Tough Resin full-scale manga collector figures — Unpainted Garage Kit or Studio Airbrushed.",
    longDesc:
      "Sculpted and cured in impact-resistant Tough Resin so intricate capes, blades, and dynamic hair strands remain durable. Commission our studio painters for gallery-grade shading and custom display bases.",
    meshType: "bust",
    materials: [
      { name: "ABS-Like Detail Resin (SLA)", code: "SLA-ABS", priceDelta: 0, thermalRating: "75°C" },
      { name: "Anti-Brittle Tough Resin (SLA)", code: "SLA-TOUGH", priceDelta: 20, thermalRating: "80°C" },
    ],
    finishTiers: [
      {
        name: "Unpainted Garage Kit (Raw SLA)",
        priceDelta: 0,
        leadTime: "5–8 Days",
        note: "Keyed multi-part resin kit, washed & cured ready for painting",
      },
      {
        name: "Studio Hand-Painted Pro Edition",
        priceDelta: 245,
        leadTime: "16–24 Days",
        note: "Full airbrush skin/armor shading, matte/gloss seal & numbered plinth",
      },
    ],
    colorways: [
      { name: "Raw Studio Grey", hex: "#52525b", accentHex: "#a1a1aa" },
      { name: "Obsidian Collector Edition", hex: "#18181b", accentHex: "#8b5cf6" },
    ],
    specs: [
      { label: "Process", value: "12K SLA Tough Resin" },
      { label: "Scale", value: "1:7 / 1:8 (240mm – 300mm)" },
      { label: "Edition", value: "20 Numbered Units" },
      { label: "Layer Height", value: "0.025mm Seamless" },
    ],
  },
  {
    slug: "gaming-character-collector-bust",
    sku: "NX-PC-09",
    name: "Gaming Character Collector Bust",
    series: "Series_02",
    process: "SLA",
    category: "miniatures",
    categoryLabel: "Pop Culture & Anime",
    basePrice: 60,
    leadTime: "4–7 Days",
    status: "made-to-order",
    editionTotal: 25,
    editionRemaining: 8,
    shortDesc:
      "High-resolution SLA resin busts inspired by dark sci-fi & RPG worlds — Raw Kit or Hand-Painted Pro.",
    longDesc:
      "Designed for desk showcases and collector shelves. Hollowed and weighted for premium heft, printed in Tough Resin to protect sharp armor and collar geometry.",
    meshType: "bust",
    materials: [
      { name: "ABS-Like Detail Resin (SLA)", code: "SLA-ABS", priceDelta: 0, thermalRating: "75°C" },
      { name: "Anti-Brittle Tough Resin (SLA)", code: "SLA-TOUGH", priceDelta: 15, thermalRating: "80°C" },
    ],
    finishTiers: [
      {
        name: "Unpainted Garage Kit (Raw SLA)",
        priceDelta: 0,
        leadTime: "4–7 Days",
        note: "Supports removed, UV-cured & primed-ready",
      },
      {
        name: "Studio Hand-Painted Pro Edition",
        priceDelta: 180,
        leadTime: "14–20 Days",
        note: "Weathered metallic airbrush, OSL glow accents & display pedestal",
      },
    ],
    colorways: [
      { name: "Raw Grey Resin", hex: "#52525b", accentHex: "#a1a1aa" },
      { name: "Cyber Bronze Patina", hex: "#292524", accentHex: "#06b6d4" },
    ],
    specs: [
      { label: "Process", value: "12K SLA Tough Resin" },
      { label: "Height", value: "170mm – 210mm" },
      { label: "Edition", value: "25 Numbered Units" },
      { label: "Detail", value: "0.025mm Micro-Resolution" },
    ],
  },

  // =========================================================================
  // 8. HOME DECOR (Ev Dekorasyon) — €20 – €50
  // =========================================================================
  {
    slug: "strata-self-watering-planter",
    sku: "NX-HD-01",
    name: "STRATA Self-Watering Smart Planter",
    series: "Series_01",
    process: "FDM",
    category: "interior",
    categoryLabel: "Home Decor",
    basePrice: 28,
    leadTime: "48h Dispatch",
    status: "in-stock",
    editionTotal: 80,
    editionRemaining: 42,
    shortDesc:
      "Architectural self-watering planters with hidden 300ml reservoir in Matte PLA, Wood Filament, or watertight PETG.",
    longDesc:
      "Ready-to-display minimalist vessel straight off our calibrated Core-XY printers. Keeps indoor plants hydrated for up to 14 days with a concealed capillary wick core.",
    meshType: "planter",
    materials: [
      { name: "Matte Architectural PLA", code: "PLA-PRO", priceDelta: 0, thermalRating: "60°C" },
      { name: "Organic Wood Filament", code: "WOOD-PLA", priceDelta: 8, thermalRating: "60°C" },
      { name: "Watertight PETG", code: "PETG-CF", priceDelta: 12, thermalRating: "85°C" },
    ],
    colorways: [
      { name: "Obsidian Matte", hex: "#141414", accentHex: "#3f3f46" },
      { name: "Raw Walnut Wood", hex: "#5c4433", accentHex: "#8c684e" },
      { name: "Chalk Bone", hex: "#e4e4e7", accentHex: "#ffffff" },
    ],
    specs: [
      { label: "Dimensions", value: "130mm Ø × 145mm H" },
      { label: "Reservoir", value: "300ml (14-Day Hydration)" },
      { label: "Wall Seal", value: "4-Perimeter Watertight" },
      { label: "Dispatch", value: "48h Ready-to-Ship" },
    ],
  },
  {
    slug: "geometric-minimalist-decor-vessel",
    sku: "NX-HD-02",
    name: "Geometric Minimalist Desk & Shelf Sculpture",
    series: "Series_01",
    process: "FDM",
    category: "interior",
    categoryLabel: "Home Decor",
    basePrice: 22,
    leadTime: "48h Dispatch",
    status: "in-stock",
    editionTotal: 90,
    editionRemaining: 53,
    shortDesc:
      "Parametric geometric vases, desk trays, and lighting diffusers in zero-sheen Matte PLA & natural Wood Filament.",
    longDesc:
      "Clean brutalist interior accents printed with seamless fuzzy-skin or ultra-matte finishes — zero sanding or painting required, ready to elevate modern desks and shelves.",
    meshType: "monolith",
    materials: [
      { name: "Matte Architectural PLA", code: "PLA-PRO", priceDelta: 0, thermalRating: "60°C" },
      { name: "Organic Wood Filament", code: "WOOD-PLA", priceDelta: 6, thermalRating: "60°C" },
      { name: "Translucent / Satin PETG", code: "PETG-CF", priceDelta: 10, thermalRating: "85°C" },
    ],
    colorways: [
      { name: "Obsidian Matte", hex: "#141414", accentHex: "#3f3f46" },
      { name: "Raw Concrete", hex: "#52525b", accentHex: "#a1a1aa" },
      { name: "Natural Oak Wood", hex: "#7c5c43", accentHex: "#a68062" },
    ],
    specs: [
      { label: "Finish", value: "Zero-Sheen Matte / Wood" },
      { label: "Tolerance", value: "0.10mm Parametric" },
      { label: "Post-Process", value: "Direct Off-Bed Ready" },
      { label: "Dispatch", value: "48h Ready-to-Ship" },
    ],
  },

  // =========================================================================
  // 9. GAMING & COSPLAY MASKS (Oyuncu & Cosplay Maskeleri) — €60 – €120
  // =========================================================================
  {
    slug: "iconic-rp-heist-mask",
    sku: "NX-MK-01",
    name: "Iconic RP / Heist Sculptural Mask",
    series: "Series_02",
    process: "FDM",
    category: "tactical-wearable",
    categoryLabel: "Gaming & Cosplay Masks",
    basePrice: 65,
    leadTime: "4–6 Days",
    status: "made-to-order",
    editionTotal: 40,
    editionRemaining: 16,
    shortDesc:
      "GTA Online / RP inspired iconic heist masks with weathered hand-painted finishes and comfort foam lining.",
    longDesc:
      "Wearable collector-grade heist masks printed in reinforced PLA+ or PETG, complete with breathable lower vents, interior comfort padding, and adjustable elastic/magnetic straps.",
    meshType: "visor",
    materials: [
      { name: "Reinforced Matte PLA+", code: "PLA-PRO", priceDelta: 0, thermalRating: "60°C" },
      { name: "Impact PETG Shell", code: "PETG-CF", priceDelta: 12, thermalRating: "85°C" },
    ],
    finishTiers: [
      {
        name: "Matte Collector Shell",
        priceDelta: 0,
        leadTime: "4–6 Days",
        note: "Clean matte shell with foam padding & adjustable strap",
      },
      {
        name: "Weathered Hand-Painted Pro",
        priceDelta: 40,
        leadTime: "7–10 Days",
        note: "Wet-sanded, battle-worn metallic paint & clear coat",
      },
    ],
    colorways: [
      { name: "Obsidian Matte", hex: "#141416", accentHex: "#71717a" },
      { name: "Heist Crimson", hex: "#261214", accentHex: "#ef4444" },
      { name: "Chalk Bone", hex: "#d4d4d8", accentHex: "#ffffff" },
    ],
    specs: [
      { label: "Fitment", value: "54–62cm Adjustable Strap" },
      { label: "Lining", value: "Breathable EVA Comfort Pad" },
      { label: "Weight", value: "285g Balanced Shell" },
      { label: "Use", value: "Cosplay / Streaming / Display" },
    ],
  },
  {
    slug: "led-elwire-neon-cyber-mask",
    sku: "NX-MK-02",
    name: "LED / El-Wire Neon Cyber Mask",
    series: "Series_02",
    process: "FDM",
    category: "tactical-wearable",
    categoryLabel: "Gaming & Cosplay Masks",
    basePrice: 75,
    leadTime: "5–7 Days",
    status: "made-to-order",
    editionTotal: 35,
    editionRemaining: 11,
    shortDesc:
      "Viral-ready cyberpunk wearable mask wired with glowing El-Wire neon optics or LED strips and concealed battery pack.",
    longDesc:
      "Engineered with recessed optical channels for cool-running El-Wire neon or addressable LED strips, 3-mode controller (solid / pulse / strobe), and quick-release magnetic buckle.",
    meshType: "visor",
    materials: [
      { name: "Reinforced Matte PLA+", code: "PLA-PRO", priceDelta: 0, thermalRating: "60°C" },
      { name: "Carbon PETG Shell", code: "PETG-CF", priceDelta: 15, thermalRating: "85°C" },
    ],
    finishTiers: [
      {
        name: "El-Wire Neon Integrated",
        priceDelta: 0,
        leadTime: "5–7 Days",
        note: "Wired with 2.3mm El-Wire optics & 3-mode inverter pack",
      },
      {
        name: "Premium Painted + Dual LED Pro",
        priceDelta: 43,
        leadTime: "8–12 Days",
        note: "Wet-sanded metallic paint + high-brightness rechargeable LED strip",
      },
    ],
    colorways: [
      { name: "Obsidian / Cyber Blue", hex: "#111114", accentHex: "#3b82f6" },
      { name: "Obsidian / Toxic Emerald", hex: "#111412", accentHex: "#10b981" },
      { name: "Obsidian / Neon Violet", hex: "#16111c", accentHex: "#a855f7" },
    ],
    specs: [
      { label: "Optics", value: "El-Wire Neon / LED Strip" },
      { label: "Light Modes", value: "Solid / Pulse / Strobe" },
      { label: "Power", value: "Concealed 2xAAA / USB-C" },
      { label: "Weight", value: "320g Including Optics" },
    ],
  },
];

export const MATERIAL_SPECS: MaterialSpec[] = [
  {
    code: "PLA-PRO",
    process: "FDM",
    name: "Matte PLA+ & Wood Filament",
    tagline: "Zero-sheen architectural finish & organic wood-composite aesthetics for indoor objects.",
    thermalRating: "60°C",
    uvResistance: "Indoor Only",
    layerTolerance: "0.08mm",
    tensileStrength: "58 MPa",
    finish: "Ultra-Matte / Organic Wood",
    bestFor: ["Smart Planters", "Geometric Decor", "PC Fan Grilles", "Cosplay Masks"],
    scoreThermal: 45,
    scoreStrength: 62,
    scoreUV: 35,
  },
  {
    code: "PETG-CF",
    process: "FDM",
    name: "Ultra-Tough PETG / Carbon",
    tagline: "Impact-resistant, watertight composite with micro-textured satin carbon surface.",
    thermalRating: "85°C",
    uvResistance: "Moderate",
    layerTolerance: "0.10mm",
    tensileStrength: "68 MPa",
    finish: "Satin Carbon Micro-Texture",
    bestFor: ["Custom ITX Cases", "Cupholders & Mounts", "Airsoft Parts", "Watertight Planters"],
    scoreThermal: 72,
    scoreStrength: 80,
    scoreUV: 68,
  },
  {
    code: "ASA",
    process: "FDM",
    name: "Automotive-Grade ASA / ABS",
    tagline: "Engineered for hot car cabins, harsh summer UV exposure, and OEM interior durability.",
    thermalRating: "105°C",
    uvResistance: "ISO Outdoor Rated",
    layerTolerance: "0.10mm",
    tensileStrength: "56 MPa",
    finish: "OEM Satin Automotive",
    bestFor: ["Classic Car Trim & Knobs", "52mm Gauge Pods", "Custom Cupholders"],
    scoreThermal: 88,
    scoreStrength: 70,
    scoreUV: 98,
  },
  {
    code: "PA-CF",
    process: "FDM",
    name: "Carbon Fiber Nylon (PA12-CF)",
    tagline: "Aerospace-grade stiffness and impact endurance for load-bearing mechanical & tactical parts.",
    thermalRating: "120°C+",
    uvResistance: "High",
    layerTolerance: "0.12mm",
    tensileStrength: "94 MPa",
    finish: "Industrial Forged Matte",
    bestFor: ["Airsoft Stocks & Conversion Kits", "Classic Plastic Gears", "ITX Structural Spines"],
    scoreThermal: 98,
    scoreStrength: 96,
    scoreUV: 86,
  },
  {
    code: "SLA-ABS",
    process: "SLA",
    name: "12K ABS-Like Photopolymer Resin",
    tagline: "Injection-mold smoothness at 0.025mm resolution for intricate mechanical miniatures.",
    thermalRating: "75°C",
    uvResistance: "UV-Cured Indoor",
    layerTolerance: "0.025mm",
    tensileStrength: "62 MPa",
    finish: "Zero-Layer Micro-Smooth",
    bestFor: ["2JZ-GTE / RB26 / V8 Engine Models", "Scale Turbo & Mechanical Kits"],
    scoreThermal: 60,
    scoreStrength: 72,
    scoreUV: 55,
  },
  {
    code: "SLA-TOUGH",
    process: "SLA",
    name: "Anti-Brittle Tough Collector Resin",
    tagline: "High-detail resin formulated with flex resilience so fine collector sculpts never snap.",
    thermalRating: "80°C",
    uvResistance: "UV-Cured Indoor",
    layerTolerance: "0.025mm",
    tensileStrength: "74 MPa",
    finish: "Studio Paint-Ready Matte",
    bestFor: ["Limited Anime / Manga Figures", "Gaming Character Busts", "Airbrushed Collectibles"],
    scoreThermal: 65,
    scoreStrength: 84,
    scoreUV: 60,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
