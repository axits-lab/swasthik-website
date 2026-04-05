// ─── Industries Data ────────────────────────────────────────────────────────────

import {
  UtensilsCrossed,
  FlaskConical,
  Atom,
  Flame,
  Fuel,
  Building2,
  FileText,
  Leaf,
  Pill,
  Droplets,
  Candy,
  HardHat,
  Ship,
  Zap,
  Factory,
  Cog,
  type LucideIcon,
} from "lucide-react";

export interface Industry {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  icon: LucideIcon;
  description: string;
  challenges: string[];
  solutions: string[];
  relevantProductSlugs: string[];
  image: string;
}

export const INDUSTRIES: Industry[] = [
  {
    id: "food-beverages",
    slug: "food-beverages",
    name: "Food & Beverages",
    shortName: "Food & Bev",
    icon: UtensilsCrossed,
    description:
      "Hygienic-grade stainless steel solutions for food processing plants, dairy facilities, and beverage manufacturing. Our products meet FDA and food-grade compliance standards.",
    challenges: [
      "Strict hygiene and corrosion resistance requirements",
      "Need for food-safe materials that resist chemical cleaning agents",
      "High-temperature sterilization compatibility",
    ],
    solutions: [
      "SS 304/316L dairy fittings and TC clamps",
      "Electropolished pipes and tubes for sanitary applications",
      "Food-grade valves with certifications",
    ],
    relevantProductSlugs: ["pipe-tubes", "dairy-fittings", "valves", "ferrule-fittings"],
    image: "/images/industries/food-beverages.jpg",
  },
  {
    id: "chemical-petrochemical",
    slug: "chemical-petrochemical",
    name: "Chemical & Petrochemical",
    shortName: "Chemical",
    icon: FlaskConical,
    description:
      "Corrosion-resistant materials for handling aggressive chemicals, acids, and petrochemical processes. Specialized alloys that withstand extreme environments.",
    challenges: [
      "Exposure to highly corrosive chemicals and acids",
      "High-pressure and high-temperature operating conditions",
      "Stringent safety and regulatory compliance",
    ],
    solutions: [
      "Hastelloy and Inconel pipes for extreme environments",
      "SS 316L/904L for acid resistance",
      "High-pressure flanges and fittings rated to 2500#",
    ],
    relevantProductSlugs: ["pipe-tubes", "flanges", "buttweld-fittings", "valves"],
    image: "/images/industries/chemical.jpg",
  },
  {
    id: "nuclear-power",
    slug: "nuclear-power",
    name: "Nuclear Power",
    shortName: "Nuclear",
    icon: Atom,
    description:
      "Precision-grade materials meeting nuclear safety standards for reactor components, coolant systems, and containment structures.",
    challenges: [
      "Nuclear-grade material traceability and documentation",
      "Radiation-resistant material requirements",
      "Zero-defect quality standards",
    ],
    solutions: [
      "IBR-approved pipes and fittings",
      "Full material test certificates (MTC) with traceability",
      "Seamless pipes in nuclear-grade alloys",
    ],
    relevantProductSlugs: ["pipe-tubes", "flanges", "buttweld-fittings"],
    image: "/images/industries/nuclear.jpg",
  },
  {
    id: "thermal-power",
    slug: "thermal-power",
    name: "Thermal Power",
    shortName: "Thermal",
    icon: Flame,
    description:
      "High-temperature alloy steel solutions for boilers, heat exchangers, and steam generation systems in thermal power plants.",
    challenges: [
      "Extreme temperature cycling and thermal stress",
      "Boiler-quality material requirements (IBR compliance)",
      "Long service life under harsh conditions",
    ],
    solutions: [
      "Alloy steel P11/P22/P91 for high-temp service",
      "IBR-certified pipes, fittings, and flanges",
      "Boiler tubes with full material certification",
    ],
    relevantProductSlugs: ["pipe-tubes", "flanges", "buttweld-fittings", "valves"],
    image: "/images/industries/thermal-power.jpg",
  },
  {
    id: "oil-gas",
    slug: "oil-gas",
    name: "Oil & Gas Refineries",
    shortName: "Oil & Gas",
    icon: Fuel,
    description:
      "API-compliant piping solutions for refineries, upstream exploration, and downstream processing facilities.",
    challenges: [
      "Sour service and hydrogen sulfide resistance",
      "API 5L and NACE MR0175 compliance",
      "Subsea and offshore durability requirements",
    ],
    solutions: [
      "API 5L pipes (X42–X70 grades)",
      "Duplex and super duplex stainless steel",
      "NACE-compliant valves and fittings",
    ],
    relevantProductSlugs: ["pipe-tubes", "flanges", "valves", "buttweld-fittings"],
    image: "/images/industries/oil-gas.jpg",
  },
  {
    id: "cement",
    slug: "cement",
    name: "Cement",
    shortName: "Cement",
    icon: Building2,
    description:
      "Wear-resistant and high-strength materials for cement manufacturing, kiln systems, and material handling equipment.",
    challenges: [
      "Abrasive material handling requiring wear resistance",
      "High-temperature kiln environments",
      "Dust-laden and corrosive atmospheres",
    ],
    solutions: [
      "Carbon steel and alloy pipes for high-wear applications",
      "Heavy-duty flanges and fittings",
      "Customized structural steel solutions",
    ],
    relevantProductSlugs: ["pipe-tubes", "sheet-plate", "bars", "flanges"],
    image: "/images/industries/cement.jpg",
  },
  {
    id: "paper-pulp",
    slug: "paper-pulp",
    name: "Paper & Pulp",
    shortName: "Paper & Pulp",
    icon: FileText,
    description:
      "Chemical-resistant piping and fittings for bleaching, pulping, and paper manufacturing processes.",
    challenges: [
      "Chlorine and bleach chemical exposure",
      "High moisture and humidity environments",
      "Continuous process reliability requirements",
    ],
    solutions: [
      "SS 316L piping for chemical resistance",
      "Duplex stainless steel for chloride environments",
      "Reliable valve solutions for process control",
    ],
    relevantProductSlugs: ["pipe-tubes", "valves", "buttweld-fittings"],
    image: "/images/industries/paper-pulp.jpg",
  },
  {
    id: "fertilizers",
    slug: "fertilizers",
    name: "Fertilizers",
    shortName: "Fertilizers",
    icon: Leaf,
    description:
      "Specialized materials for ammonia, urea, and phosphate fertilizer production with superior corrosion resistance.",
    challenges: [
      "Ammonia and urea corrosion resistance",
      "High-pressure synthesis loop requirements",
      "Bi-metallic corrosion in mixed environments",
    ],
    solutions: [
      "SS 304/316L for ammonia service",
      "Alloy steel pipes for high-pressure reactors",
      "Corrosion-resistant fittings and valves",
    ],
    relevantProductSlugs: ["pipe-tubes", "flanges", "valves", "buttweld-fittings"],
    image: "/images/industries/fertilizers.jpg",
  },
  {
    id: "pharmaceuticals",
    slug: "pharmaceuticals",
    name: "Pharmaceuticals",
    shortName: "Pharma",
    icon: Pill,
    description:
      "Ultra-clean, electropolished stainless steel solutions for pharmaceutical manufacturing, cleanrooms, and biotech facilities.",
    challenges: [
      "cGMP compliance and validation requirements",
      "Electropolished surface finish standards (Ra ≤ 0.4 µm)",
      "Clean-in-place (CIP) and steam-in-place (SIP) compatibility",
    ],
    solutions: [
      "Electropolished SS 316L tubes and fittings",
      "Sanitary TC fittings and diaphragm valves",
      "Full material and surface finish documentation",
    ],
    relevantProductSlugs: ["pipe-tubes", "ferrule-fittings", "dairy-fittings", "valves"],
    image: "/images/industries/pharma.jpg",
  },
  {
    id: "water-treatment",
    slug: "water-treatment",
    name: "Water Treatment",
    shortName: "Water",
    icon: Droplets,
    description:
      "Durable piping solutions for water treatment plants, desalination, and wastewater management systems.",
    challenges: [
      "Chloride-induced pitting and crevice corrosion",
      "Microbiological-influenced corrosion (MIC)",
      "Long service life in buried or submerged applications",
    ],
    solutions: [
      "SS 304/316L pipes for potable water systems",
      "Duplex stainless steel for desalination",
      "PVC-lined and coated carbon steel options",
    ],
    relevantProductSlugs: ["pipe-tubes", "valves", "flanges", "buttweld-fittings"],
    image: "/images/industries/water-treatment.jpg",
  },
  {
    id: "sugar",
    slug: "sugar",
    name: "Sugar",
    shortName: "Sugar",
    icon: Candy,
    description:
      "Process piping and equipment materials for sugar mills, refineries, and ethanol production facilities.",
    challenges: [
      "Acidic juice and syrup handling",
      "High-temperature evaporation processes",
      "Seasonal operation maintenance windows",
    ],
    solutions: [
      "SS pipes and fittings for juice handling",
      "Carbon steel for structural and utility systems",
      "Quick-turnaround supply for maintenance shutdowns",
    ],
    relevantProductSlugs: ["pipe-tubes", "flanges", "valves", "sheet-plate"],
    image: "/images/industries/sugar.jpg",
  },
  {
    id: "construction",
    slug: "construction",
    name: "Construction",
    shortName: "Construction",
    icon: HardHat,
    description:
      "Structural steel, railings, and architectural metals for commercial, residential, and industrial construction projects.",
    challenges: [
      "Diverse material specifications across project phases",
      "Tight project timelines requiring immediate availability",
      "Quality consistency across large-volume orders",
    ],
    solutions: [
      "Structural steel angles, channels, and beams",
      "SS railings and handrail systems",
      "TMT bars and reinforcement steel",
    ],
    relevantProductSlugs: ["bars", "sheet-plate", "angle-channel", "fasteners"],
    image: "/images/industries/construction.jpg",
  },
  {
    id: "shipbuilding",
    slug: "shipbuilding",
    name: "Shipbuilding & Marine",
    shortName: "Marine",
    icon: Ship,
    description:
      "Marine-grade materials resistant to saltwater corrosion for shipbuilding, offshore platforms, and port infrastructure.",
    challenges: [
      "Severe saltwater corrosion environment",
      "Stringent marine classification standards",
      "Weldability and impact toughness requirements",
    ],
    solutions: [
      "Marine-grade SS 316 and duplex alloys",
      "Copper-nickel pipes for seawater systems",
      "High-strength structural steel for hulls",
    ],
    relevantProductSlugs: ["pipe-tubes", "sheet-plate", "flanges", "non-ferrous-metal"],
    image: "/images/industries/marine.jpg",
  },
  {
    id: "power-generation",
    slug: "power-generation",
    name: "Power Generation",
    shortName: "Power",
    icon: Zap,
    description:
      "Materials for solar, wind, and renewable energy infrastructure along with conventional power generation equipment.",
    challenges: [
      "Diverse material requirements across energy sources",
      "Long design life and reliability standards",
      "Environmental resistance for outdoor installations",
    ],
    solutions: [
      "Galvanized structural steel for solar farms",
      "High-strength flanges for wind turbine foundations",
      "Stainless steel for balance-of-plant systems",
    ],
    relevantProductSlugs: ["pipe-tubes", "flanges", "sheet-plate", "fasteners"],
    image: "/images/industries/power.jpg",
  },
  {
    id: "automotive",
    slug: "automotive",
    name: "Automotive & Manufacturing",
    shortName: "Automotive",
    icon: Factory,
    description:
      "Precision metals for automotive components, machine building, and general manufacturing applications.",
    challenges: [
      "Tight dimensional tolerances",
      "High-volume repeat order consistency",
      "Just-in-time delivery requirements",
    ],
    solutions: [
      "Precision cold-drawn bars and rods",
      "Sheet and plate in exact cut sizes",
      "Fasteners and hardware in bulk quantities",
    ],
    relevantProductSlugs: ["bars", "sheet-plate", "fasteners", "pipe-tubes"],
    image: "/images/industries/automotive.jpg",
  },
  {
    id: "mining",
    slug: "mining",
    name: "Mining & Minerals",
    shortName: "Mining",
    icon: Cog,
    description:
      "Abrasion-resistant and high-strength materials for mining equipment, conveyor systems, and mineral processing.",
    challenges: [
      "Extreme abrasion and impact conditions",
      "Remote location supply logistics",
      "Heavy-duty structural requirements",
    ],
    solutions: [
      "Wear-resistant carbon steel plates",
      "Heavy-wall pipes for slurry transport",
      "High-strength bolting and fasteners",
    ],
    relevantProductSlugs: ["pipe-tubes", "sheet-plate", "flanges", "fasteners"],
    image: "/images/industries/mining.jpg",
  },
];

export const INDUSTRY_SLUGS = INDUSTRIES.map((i) => i.slug);
