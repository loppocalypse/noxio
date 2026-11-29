export type ProductCategory = "pc-desk" | "automotive" | "wearable" | "interior";

export interface MaterialOption {
  name: string;
  code: string;
  priceDelta: number;
  thermalRating: string;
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
  category: ProductCategory;
  categoryLabel: string;
  basePrice: number;
  leadTime: string;
  status: "in-stock" | "made-to-order" | "sold-out";
  editionTotal?: number;
  editionRemaining?: number;
  shortDesc: string;
  longDesc: string;
  meshType: "monolith" | "grille" | "visor" | "intake" | "planter" | "chassis";
  materials: MaterialOption[];
  colorways: ColorwayOption[];
  specs: { label: string; value: string }[];
  compatibility?: string[];
}

export interface MaterialSpec {
  code: string;
  name: string;
  tagline: string;
  thermalRating: string;
  uvResistance: string;
  layerTolerance: string;
  tensileStrength: string;
  finish: string;
  bestFor: string[];
  scoreThermal: number; // 1-100
  scoreStrength: number; // 1-100
  scoreUV: number; // 1-100
}

export const PRODUCTS: Product[] = [
  {
    slug: "monolith-gpu-brace",
    sku: "NX-PC-01",
    name: "Monolith GPU Anti-Sag Column",
    series: "Series_01",
    category: "pc-desk",
    categoryLabel: "PC Architecture",
    basePrice: 28,
    leadTime: "48h Dispatch",
    status: "in-stock",
    editionTotal: 50,
    editionRemaining: 19,
    shortDesc:
      "Brutalist telescopic GPU support monolith with magnetic base and micro-ribbed thermal channeling.",
    longDesc:
      "Engineered to eliminate PCB flex on triple-slot RTX 4080/4090 and 50-series GPUs. Precision-threaded internal core adjusts smoothly from 68mm to 125mm with embedded N52 neodymium base magnets and silicone contact pad.",
    meshType: "monolith",
    materials: [
      { name: "Matte PLA-Pro", code: "PLA", priceDelta: 0, thermalRating: "60°C" },
      { name: "PETG Carbon Fiber", code: "PETG-CF", priceDelta: 10, thermalRating: "85°C" },
      { name: "PA-CF Nylon", code: "PA-CF", priceDelta: 18, thermalRating: "115°C" },
    ],
    colorways: [
      { name: "Obsidian Matte", hex: "#141414", accentHex: "#3f3f46" },
      { name: "Tungsten Grey", hex: "#3a3d42", accentHex: "#71717a" },
      { name: "Signal White", hex: "#d4d4d8", accentHex: "#ffffff" },
    ],
    specs: [
      { label: "Height Range", value: "68mm – 125mm (Threaded)" },
      { label: "Layer Tolerance", value: "0.08mm Core-XY" },
      { label: "Base Retention", value: "Dual N52 Neodymium" },
      { label: "Weight", value: "84g" },
    ],
    compatibility: [
      "RTX 4070 Ti / 4080 / 4090 & 50-Series",
      "RX 7900 XT / XTX Triple-Slot",
      "ATX, mATX & SFF / ITX Steel Chassis",
    ],
  },
  {
    slug: "vortex-120-hex-grille",
    sku: "NX-PC-02",
    name: "Vortex-120 Parametric Fan Grille",
    series: "Series_01",
    category: "pc-desk",
    categoryLabel: "PC Architecture",
    basePrice: 24,
    leadTime: "48h Dispatch",
    status: "in-stock",
    editionTotal: 100,
    editionRemaining: 42,
    shortDesc:
      "Low-turbulence 120mm / 140mm acoustic fan shroud with angled acoustic blades.",
    longDesc:
      "Designed in Blender using algorithmic lofting to reduce intake whistle while adding brutalist depth to open-frame ITX and radiator builds. Includes black oxide M3 countersunk hardware.",
    meshType: "grille",
    materials: [
      { name: "Matte PLA-Pro", code: "PLA", priceDelta: 0, thermalRating: "60°C" },
      { name: "Industrial ASA", code: "ASA", priceDelta: 8, thermalRating: "105°C" },
      { name: "PETG Carbon Fiber", code: "PETG-CF", priceDelta: 12, thermalRating: "85°C" },
    ],
    colorways: [
      { name: "Obsidian Matte", hex: "#121212", accentHex: "#27272a" },
      { name: "Carbon Graphite", hex: "#26282b", accentHex: "#52525b" },
      { name: "Cobalt Rim", hex: "#172554", accentHex: "#3b82f6" },
    ],
    specs: [
      { label: "Mount Standard", value: "120mm (105mm pitch)" },
      { label: "Open Airflow Area", value: "86.4%" },
      { label: "Profile Depth", value: "11.5mm" },
      { label: "Hardware", value: "4x Black Oxide M3" },
    ],
    compatibility: [
      "Standard 120mm PC Fans & Radiators",
      "Noctua NF-A12x25 / Phanteks T30",
      "FormD T1, NCASE M2, NR200P",
    ],
  },
  {
    slug: "kuro-01-cyber-visor",
    sku: "NX-WR-01",
    name: "KURO-01 Sculptural Cyber Mask",
    series: "Series_02",
    category: "wearable",
    categoryLabel: "Wearable Artifacts",
    basePrice: 89,
    leadTime: "5–7 Days",
    status: "made-to-order",
    editionTotal: 25,
    editionRemaining: 7,
    shortDesc:
      "Numbered collector mask with recessed El-Wire neon channels, matte carbon finish, and magnetic buckle harness.",
    longDesc:
      "Each KURO-01 mask is fabricated in multi-part composite shells, hand-sanded to zero visible layer lines, and wired with replaceable low-heat El-Wire optics powered by a concealed 2xAAA inverter pack.",
    meshType: "visor",
    materials: [
      { name: "PETG Carbon Fiber", code: "PETG-CF", priceDelta: 0, thermalRating: "85°C" },
      { name: "PA-CF Nylon", code: "PA-CF", priceDelta: 26, thermalRating: "115°C" },
    ],
    colorways: [
      { name: "Obsidian / Ice Blue LED", hex: "#111114", accentHex: "#3b82f6" },
      { name: "Obsidian / Emerald LED", hex: "#111412", accentHex: "#10b981" },
      { name: "Raw Carbon / Ghost White", hex: "#232326", accentHex: "#f4f4f5" },
    ],
    specs: [
      { label: "Edition Size", value: "25 Numbered Units" },
      { label: "Optics", value: "2.3mm El-Wire (3 Modes)" },
      { label: "Strap System", value: "Fidlock-Style Magnetic" },
      { label: "Finish", value: "Hand-Finished Matte" },
    ],
    compatibility: [
      "Adjustable Dual-Axis Head Harness (54–62cm)",
      "Breathable Lower Vent Matrix",
      "Includes Serialized Aluminum Plate",
    ],
  },
  {
    slug: "e30-gauge-pod-asa",
    sku: "NX-AU-01",
    name: "E30 / Classic Center Vent Gauge Pod",
    series: "Series_02",
    category: "automotive",
    categoryLabel: "Automotive Trim",
    basePrice: 65,
    leadTime: "3–5 Days",
    status: "made-to-order",
    editionTotal: 40,
    editionRemaining: 14,
    shortDesc:
      "UV-stable, 105°C-rated ASA dual 52mm gauge housing angled toward the driver with OEM clip retention.",
    longDesc:
      "Built for classic cockpits that bake in direct summer sun. Chamber-printed in automotive-grade ASA to prevent warping, fading, or rattling—snap-fits directly into the OEM center vent bezel with zero permanent dash cutting.",
    meshType: "intake",
    materials: [
      { name: "Industrial ASA", code: "ASA", priceDelta: 0, thermalRating: "105°C" },
      { name: "PA-CF Nylon", code: "PA-CF", priceDelta: 22, thermalRating: "120°C" },
    ],
    colorways: [
      { name: "OEM Satin Black", hex: "#171717", accentHex: "#404040" },
      { name: "Anthracite Grain", hex: "#27272a", accentHex: "#52525b" },
    ],
    specs: [
      { label: "Gauge Cutout", value: "Dual 52mm (2-1/16\")" },
      { label: "Thermal Shield", value: "105°C Continuous" },
      { label: "UV Stability", value: "ISO 4892-2 Outdoor Rated" },
      { label: "Install", value: "Direct OEM Clip Fit" },
    ],
    compatibility: [
      "BMW E30 (1982–1994) LHD / RHD",
      "Fits VDO, AEM, Innovate, Stack 52mm",
      "Custom Chassis Fitment via Custom Lab",
    ],
  },
  {
    slug: "strata-self-watering-planter",
    sku: "NX-IN-01",
    name: "STRATA-04 Architectural Planter",
    series: "Series_01",
    category: "interior",
    categoryLabel: "Interior Objects",
    basePrice: 38,
    leadTime: "48h Dispatch",
    status: "in-stock",
    editionTotal: 60,
    editionRemaining: 23,
    shortDesc:
      "Ribbed brutalist desk vessel with hidden 300ml sub-irrigation reservoir and cotton capillary wick.",
    longDesc:
      "A monolithic interior piece engineered with a watertight dual-wall chamber. Keeps desk plants hydrated for up to 14 days while hiding drainage lines inside a clean geometric pedestal.",
    meshType: "planter",
    materials: [
      { name: "Matte PLA-Pro", code: "PLA", priceDelta: 0, thermalRating: "60°C" },
      { name: "Watertight PETG-CF", code: "PETG-CF", priceDelta: 12, thermalRating: "85°C" },
    ],
    colorways: [
      { name: "Obsidian Matte", hex: "#141414", accentHex: "#3f3f46" },
      { name: "Raw Concrete Grey", hex: "#52525b", accentHex: "#a1a1aa" },
      { name: "Chalk Bone", hex: "#e4e4e7", accentHex: "#ffffff" },
    ],
    specs: [
      { label: "Dimensions", value: "130mm Ø × 145mm H" },
      { label: "Reservoir", value: "300ml Sub-Irrigation" },
      { label: "Wall Seal", value: "4-Perimeter Watertight" },
      { label: "Drainage", value: "Integrated Wick Core" },
    ],
  },
  {
    slug: "sff-open-frame-spine",
    sku: "NX-PC-03",
    name: "AXON-ITX Modular Open Chassis Spine",
    series: "Series_02",
    category: "pc-desk",
    categoryLabel: "PC Architecture",
    basePrice: 145,
    leadTime: "7–10 Days",
    status: "sold-out",
    editionTotal: 15,
    editionRemaining: 0,
    shortDesc:
      "Carbon-reinforced Mini-ITX vertical test-bench spine with brass heat-set inserts and SFX PSU cage.",
    longDesc:
      "Our flagship Series_02 hardware chassis. Printed in annealed PA-CF Nylon with 24 brass M3/6-32 heat-set inserts for rock-solid motherboard and GPU mounting in under 6.5 liters.",
    meshType: "chassis",
    materials: [
      { name: "PA-CF Nylon", code: "PA-CF", priceDelta: 0, thermalRating: "120°C" },
    ],
    colorways: [
      { name: "Stealth Carbon", hex: "#18181b", accentHex: "#52525b" },
    ],
    specs: [
      { label: "Form Factor", value: "Mini-ITX + SFX PSU" },
      { label: "Hardware", value: "24x Brass Heat-Set Inserts" },
      { label: "GPU Support", value: "Up to 330mm (PCIe 4.0 Riser)" },
      { label: "Edition", value: "15 Units — Batch 01 Sold Out" },
    ],
  },
];

export const MATERIAL_SPECS: MaterialSpec[] = [
  {
    code: "PLA-PRO",
    name: "Matte Architectural PLA-Pro",
    tagline: "Zero-sheen visual perfection for indoor desk & display objects.",
    thermalRating: "60°C",
    uvResistance: "Indoor Only",
    layerTolerance: "0.08mm",
    tensileStrength: "58 MPa",
    finish: "Ultra-Matte Velvet",
    bestFor: ["Desk Organizers", "Architectural Planters", "Low-Heat PC Grilles"],
    scoreThermal: 45,
    scoreStrength: 62,
    scoreUV: 35,
  },
  {
    code: "PETG-CF",
    name: "Carbon-Reinforced PETG",
    tagline: "Stiff, moisture-resistant composite with a micro-textured carbon sheen.",
    thermalRating: "85°C",
    uvResistance: "Moderate",
    layerTolerance: "0.10mm",
    tensileStrength: "68 MPa",
    finish: "Satin Carbon Micro-Texture",
    bestFor: ["GPU Support Monoliths", "Cyber Masks", "Watertight Vessels"],
    scoreThermal: 72,
    scoreStrength: 78,
    scoreUV: 68,
  },
  {
    code: "ASA",
    name: "Automotive-Grade ASA",
    tagline: "Built for harsh sun, cabin heat, and weatherproof outdoor durability.",
    thermalRating: "105°C",
    uvResistance: "ISO Outdoor Rated",
    layerTolerance: "0.10mm",
    tensileStrength: "55 MPa",
    finish: "OEM Satin Automotive",
    bestFor: ["Car Interior Trim", "Gauge Pods", "Exterior Badges & Ducts"],
    scoreThermal: 88,
    scoreStrength: 70,
    scoreUV: 98,
  },
  {
    code: "PA-CF",
    name: "Annealed Carbon Nylon (PA12-CF)",
    tagline: "Structural aerospace-grade stiffness for load-bearing hardware & engine bays.",
    thermalRating: "120°C+",
    uvResistance: "High",
    layerTolerance: "0.12mm",
    tensileStrength: "94 MPa",
    finish: "Industrial Forged Matte",
    bestFor: ["ITX Chassis Spines", "Structural Brackets", "High-Temp Engine Ducts"],
    scoreThermal: 98,
    scoreStrength: 96,
    scoreUV: 86,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
