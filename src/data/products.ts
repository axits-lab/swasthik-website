// ─── Product Data - Extracted from SMI Catalog (24 pages) ─────────────────────
// All specifications sourced from the official Swastik Metal Industries catalog

export interface ProductSpec {
  label: string;
  value: string;
}

export interface SubProduct {
  id: string;
  name: string;
  image: string;
}

export interface SpecTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface ProductDownload {
  label: string;
  fileUrl: string;
  fileSize: string;
  fileType: string;
}

export interface ProductCategory {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  /** Prefix shown before the product name in the page title. Defaults to "Stainless Steel". */
  titlePrefix?: string;
  description: string;
  detailedDescription?: string;
  image: string;
  specifications: ProductSpec[];
  subProducts?: SubProduct[];
  specTables?: SpecTable[];
  downloads?: ProductDownload[];
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  // ── 1. Pipe & Tubes ───
  {
    id: "pipe-tubes",
    slug: "pipe-tubes",
    name: "Pipe & Tubes",
    shortName: "Pipes",
    description:
      "Complete range of seamless and welded pipes & tubes in stainless steel, carbon steel, alloy steel, nickel alloys, and non-ferrous metals.",
    detailedDescription: "Swastik Metal Industries is a leading stockist and supplier of seamless and welded pipes & tubes in stainless steel, carbon steel, alloy steel, nickel alloys, and non-ferrous metals. Our comprehensive inventory includes round, square, and rectangular tubes ranging from 1/2\" to 24\" NB in wall thicknesses from Sch. 5S to Sch. XXS. We cater to industries including oil & gas, petrochemical, chemical processing, power generation, and food & beverage with ASTM A312, A53, A106, A335 grade pipes. Every pipe leaving our facility undergoes rigorous quality inspection to ensure dimensional accuracy and material integrity.",
    image: "/images/products/pipe-tubes.jpg",
    specifications: [
      {
        label: "Stainless Steel",
        value: "ASTM A312 TP 202/304/304L/304H/316/316L/317/317L/321/310/347/904L",
      },
      {
        label: "Carbon Steel",
        value: "ASTM A53 GR.B / A106 GR.B / API 5L GR.X42/46/52/56/60/65/70",
      },
      {
        label: "Low Temp Carbon Steel",
        value: "A333 Gr.3 / Gr.6",
      },
      {
        label: "Alloy Steel",
        value: "ASTM A335 GR. P1/P5/P9/P11/P22/P91",
      },
      {
        label: "Nickel Alloys",
        value: "Monel, Nickel, Inconel, Hastelloy, Titanium, Tantalum, Bismuth, Aluminium, High Speed Steel, 904L, Alloy 20",
      },
      {
        label: "Non Ferrous",
        value: "Copper, Aluminium, Brass, Bronze, Zinc, Lead",
      },
      { label: "Types", value: "Round, Square, Rectangular" },
      {
        label: "Size",
        value: '1/2" to 24" NB (Seamless & Welded)',
      },
      {
        label: "Wall Thickness",
        value: "Sch. 5S to Sch. XXS",
      },
    ],
    specTables: [
      {
        title: "C.S./A.S./S.S. Pipe & Tubes Schedule Dimensions, Wall Thickness, Wt./mtr. (kg)",
        headers: ["Size (inch)", "O.D. (mm)", "5S mm", "5S kg/m", "10S mm", "10S kg/m", "10 mm", "10 kg/m", "20 mm", "20 kg/m", "30 mm", "30 kg/m", "40 mm", "40 kg/m", "Std mm", "Std kg/m", "XS mm", "XS kg/m", "D. Tube Size P."],
        rows: [
          ["1/8\"", "10.3", "—", "—", "1.28", "0.28", "—", "—", "1.60", "0.345", "—", "—", "1.78", "0.36", "1.73", "0.36", "2.41", "0.46", "1/8\""],
          ["1/4\"", "13.7", "—", "—", "1.65", "0.49", "—", "—", "2.00", "0.580", "—", "—", "2.24", "0.63", "2.24", "0.63", "3.02", "0.80", "1/4\""],
          ["3/8\"", "17.1", "—", "—", "1.65", "0.63", "—", "—", "2.00", "0.750", "—", "—", "2.31", "0.85", "2.31", "0.85", "3.20", "1.10", "3/8\""],
          ["1/2\"", "21.3", "1.65", "0.80", "2.11", "1.00", "—", "—", "2.0", "0.957", "—", "—", "2.77", "1.26", "2.77", "1.26", "3.73", "1.62", "1/2\""],
          ["3/4\"", "26.7", "1.65", "1.03", "2.11", "1.28", "—", "—", "2.5", "1.500", "—", "—", "2.87", "1.68", "2.87", "1.68", "3.91", "2.19", "3/4\""],
          ["1\"", "33.4", "1.65", "1.29", "2.77", "2.08", "—", "—", "2.5", "1.916", "—", "—", "3.38", "2.50", "3.38", "2.50", "4.55", "3.23", "1\""],
          ["1 1/4\"", "42.2", "1.65", "1.65", "2.77", "2.69", "—", "—", "3.00", "2.910", "—", "—", "3.56", "3.33", "3.56", "3.38", "4.48", "4.46", "1 1/4\""],
          ["1 1/2\"", "48.8", "1.65", "1.90", "2.77", "3.12", "—", "—", "3.0", "3.370", "—", "—", "3.08", "4.05", "3.68", "4.05", "5.08", "5.40", "1 1/2\""],
          ["2\"", "60.3", "1.65", "2.38", "2.77", "3.94", "—", "—", "3.0", "4.263", "—", "—", "3.91", "5.43", "3.91", "5.43", "5.54", "7.47", "2\""],
          ["2 1/2\"", "73.0", "2.11", "3.70", "3.05", "5.26", "—", "—", "4.00", "6.846", "—", "—", "5.16", "8.62", "5.16", "8.62", "7.01", "11.40", "2 1/2\""],
          ["3\"", "88.9", "2.11", "4.50", "3.05", "6.45", "—", "—", "4.00", "8.423", "—", "—", "5.49", "11.28", "5.49", "11.28", "7.62", "15.25", "3\""],
          ["3 1/2\"", "101.6", "2.11", "5.20", "3.05", "7.40", "—", "—", "4.5", "10.838", "—", "—", "5.74", "13.56", "5.74", "13.56", "8.08", "18.62", "3 1/2\""],
          ["4\"", "114.3", "2.11", "5.61", "3.05", "8.34", "—", "—", "4.5", "12.255", "—", "—", "6.02", "16.06", "6.02", "16.06", "8.56", "22.29", "4\""],
          ["5\"", "141.3", "2.77", "9.45", "3.40", "11.56", "—", "—", "5.00", "16.900", "—", "—", "6.55", "21.76", "6.55", "21.76", "9.52", "30.92", "5\""],
          ["6\"", "168.3", "2.77", "11.31", "3.40", "13.82", "—", "—", "6.35", "24.150", "—", "—", "7.11", "28.23", "7.11", "28.23", "10.97", "42.52", "6\""],
          ["8\"", "219.1", "2.77", "14.78", "3.76", "19.94", "—", "—", "6.35", "33.28", "7.04", "36.76", "8.18", "42.49", "8.18", "42.49", "12.70", "64.57", "8\""],
          ["10\"", "273.1", "3.40", "22.62", "4.19", "27.83", "—", "—", "6.35", "41.73", "7.80", "50.96", "9.27", "60.24", "9.27", "60.24", "12.70", "81.46", "10\""],
          ["12\"", "323.9", "3.96", "33.00", "4.57", "36.00", "—", "—", "6.35", "49.68", "8.38", "65.14", "10.31", "79.71", "9.52", "73.76", "12.70", "97.66", "12\""],
          ["14\"", "355.6", "3.96", "34.23", "4.78", "41.18", "6.35", "54.63", "7.92", "67.98", "9.52", "81.21", "11.13", "94.31", "9.52", "81.21", "12.70", "107.28", "14\""],
          ["16\"", "406.4", "4.19", "41.60", "4.78", "47.33", "6.35", "62.58", "7.92", "77.92", "9.52", "93.13", "12.70", "123.18", "9.52", "93.13", "12.70", "123.18", "16\""],
          ["18\"", "457.2", "4.19", "46.83", "4.78", "53.18", "6.35", "70.53", "7.92", "87.85", "11.13", "122.12", "14.21", "155.90", "9.52", "105.05", "12.70", "139.07", "18\""],
          ["20\"", "508.0", "4.78", "59.22", "5.54", "68.50", "6.35", "78.47", "9.52", "116.97", "12.70", "154.97", "15.09", "183.14", "9.52", "116.97", "12.70", "154.97", "20\""],
          ["22\"", "558.8", "4.78", "63.75", "5.54", "73.81", "6.35", "86.42", "9.52", "128.89", "12.70", "170.86", "—", "—", "9.52", "128.89", "12.70", "170.86", "22\""],
          ["24\"", "609.6", "5.54", "82.60", "6.35", "94.37", "6.35", "94.37", "9.52", "140.81", "14.27", "209.54", "17.48", "254.74", "9.52", "140.81", "12.70", "202.75", "24\""],
          ["26\"", "660.4", "—", "—", "—", "—", "7.92", "127.58", "12.70", "202.65", "—", "—", "—", "—", "9.52", "152.73", "12.70", "202.65", "26\""],
          ["28\"", "711.2", "—", "—", "—", "—", "7.92", "137.52", "12.70", "218.54", "15.88", "271.94", "—", "—", "9.52", "152.73", "12.70", "218.54", "28\""],
          ["30\"", "762.0", "—", "—", "—", "—", "7.92", "147.45", "12.70", "234.44", "15.88", "219.81", "—", "—", "9.52", "164.65", "12.70", "234.44", "30\""],
          ["32\"", "812.8", "—", "—", "—", "—", "7.92", "157.39", "12.70", "250.33", "15.88", "311.67", "17.48", "342.17", "9.52", "176.57", "12.70", "234.44", "32\""],
          ["34\"", "863.6", "—", "—", "—", "—", "7.92", "157.32", "12.70", "266.22", "15.88", "331.54", "17.48", "364.01", "9.52", "188.50", "12.70", "250.83", "34\""],
          ["36\"", "914.4", "—", "—", "—", "—", "7.92", "177.26", "12.70", "282.12", "15.88", "351.41", "19.05", "420.21", "9.52", "212.34", "12.70", "282.12", "36\""],
        ],
      },
      {
        title: "Mild Steel Pipes Confirming to IS:1239 (Part-1)",
        headers: ["Nominal Bore (inch)", "Nominal Bore (mm)", "Outside Diameter (in)", "Outside Diameter (mm)", "Light Thickness (mm)", "Light Weight (kg/mtr)", "Medium Thickness (mm)", "Medium Weight (kg/mtr)", "Heavy Thickness (mm)", "Heavy Weight (kg/mtr)"],
        rows: [
          ["1/8\"", "3 mm", "0.406", "10.32", "1.80", "0.361", "2.00", "0.407", "2.65", "0.493"],
          ["1/4\"", "6 mm", "0532", "13.49", "1.80", "0.517", "2.35", "0.650", "2.90", "0.769"],
          ["3/8\"", "10 mm", "0.872", "17.10", "1.80", "0674", "2.35", "0.852", "2.90", "1.02"],
          ["1/2\"", "15 mm", "0.844", "21.43", "2.00", "0.952", "2.65", "1.122", "3.25", "1.45"],
          ["3/4\"", "20 mm", "1.094", "27.20", "2.35", "1.410", "2.65", "1.580", "3.25", "1.90"],
          ["1\"", "25 mm", "1.312", "33.80", "2.65", "2.010", "3.25", "2.440", "4.05", "2.97"],
          ["1.1/4\"", "32 mm", "1.656", "42.90", "2.65", "2.580", "3.25", "3.140", "4.05", "3.84"],
          ["1.1/2\"", "40 mm", "1.906", "48.40", "2.90", "3.25", "3.25", "3.610", "4.05", "4.43"],
          ["2\"", "50 mm", "2.375", "60.30", "2.90", "4.110", "3.65", "5.100", "4.47", "6.17"],
          ["2.1/2\"", "65 mm", "3.004", "76.20", "3.25", "5.840", "3.65", "6.610", "4.47", "7.90"],
          ["3\"", "80 mm", "3.500", "88.90", "3.25", "6.810", "4.05", "8.470", "4.85", "10.1"],
          ["4\"", "100 mm", "4.500", "114.30", "3.65", "9.890", "4.50", "12.110", "5.40", "14.4"],
          ["5\"", "125 mm", "5.00", "139.70", "-", "-", "4.85", "16.20", "5.40", "17.8"],
          ["6\"", "150 mm", "6.500", "165.10", "-", "-", "4.85", "19.20", "5.40", "21.2"],
        ],
      },
      {
        title: "Big Diameter ERW Pipes Confirming to IS 3589 Grade 410",
        headers: ["Wall Thickness (mm)", "7\" NB / 193.7mm OD (kg/mtr)", "8\" NB / 219.1mm OD (kg/mtr)", "10\" NB / 273mm OD (kg/mtr)", "12\" NB / 323.7mm OD (kg/mtr)", "14\" NB / 355.6mm OD (kg/mtr)", "16\" NB / 406.4mm OD (kg/mtr)", "18\" NB / 457mm OD (kg/mtr)", "20\" NB / 508mm OD (kg/mtr)"],
        rows: [
          ["4.85", "22.59", "25.62", "32.07", "38.13", "-", "-", "-", "-"],
          ["5.20", "24.17", "27.43", "34.34", "40.85", "-", "-", "-", "-"],
          ["5.60", "26.00", "29.28", "36.93", "43.93", "48.11", "-", "-", "-"],
          ["6.00", "27.88", "31.53", "39.50", "47.02", "51.49", "51.00", "69.00", "-"],
          ["6.35", "29.34", "33.28", "41.73", "49.67", "54.43", "62.35", "70.50", "78.50"],
          ["7.04", "32.27", "36.76", "46.43", "55.45", "61.82", "69.04", "-", "-"],
          ["7.94", "-", "41.00", "50.95", "61.85", "67.98", "77.92", "87.80", "-"],
          ["8.18", "-", "42.56", "53.42", "65.12", "-", "-", "-", "-"],
          ["9.53", "-", "51.50", "60.24", "73.75", "81.21", "93.13", "105.00", "117.00"],
          ["12.70", "-", "-", "-", "-", "107.28", "123.30", "139.00", "115.00"],
        ],
      },
    ],
  },
  // ── 2. Bars ───
  {
    id: "bars",
    slug: "bars",
    name: "Bars",
    shortName: "Bars",
    description:
      "Stainless steel, nickel alloy, and duplex bars in round, square, hex, and wire forms with tight tolerances.",
    detailedDescription: "We offer an extensive range of stainless steel round bars, square bars, hex bars, and flat bars in grades 202, 304, 304L, 316, 316L, 316Ti, 317, 317L, 321, 310, 347, and 904L. Our bars are available in sizes from 3mm to 75mm diameter in cold drawn, annealed, export bright & black finishes. Widely used in automotive, aerospace, construction, and general engineering applications, our bars meet ASTM A276 and A479 standards. We maintain ready stock for immediate dispatch with full material test certificates.",
    image: "/images/products/bars.jpg",
    specifications: [
      {
        label: "Stainless Steel",
        value: "ASTM A276 & A479 Grade 202/304/304L/316/316L/316Ti/317/317L/321/310/347/410/416/420/430/440C/904/303/17-4PH, 15-5 PH",
      },
      {
        label: "Nickel Alloys",
        value: "Monel, Inconel, Hastelloy, Nickel, Titanium, Alloy 20",
      },
      {
        label: "Duplex & Super Duplex",
        value: "UNS 32205, 31803, 32750, 32760",
      },
      { label: "Types", value: "Round, Square, Hex, Wire" },
      { label: "Size", value: "3mm - 75mm dia ready stock" },
      {
        label: "Process",
        value: "Cold Drawn, Annealed, Export Bright & Black",
      },
      { label: "Tolerance", value: "H9, H11" },
    ],
  },
  // ── 3. Sheet / Plate ───
  {
    id: "sheet-plate",
    slug: "sheet-plate",
    name: "Sheet / Plate",
    shortName: "Sheets",
    description:
      "Stainless steel coils, sheets & plates, alloy steel plates, carbon/boiler quality plates, and high nickel alloy sheets.",
    detailedDescription: "Swastik Metal Industries supplies premium quality stainless steel coils, sheets, and plates conforming to ASTM A312 standards in grades 202, 304, 304L, 304H, 316, 316L, 317, 317L, 321, 310, 347, and 904L. We also stock alloy steel plates (ASTM A387), carbon steel and boiler quality plates (IS 2062, ASTM A516), and high nickel alloy sheets. Available in various finishes including 2B, BA, No.1, No.4, mirror, and hairline. Custom cutting and sizing services are available for all orders.",
    image: "/images/products/sheet-plate-new.jpg?v=5",
    specifications: [
      {
        label: "SS Coils/Sheets/Plates",
        value: "ASTM A312 TP 202/304/304L/304H/316/316L/317/317L/321/310/347/904L",
      },
      {
        label: "Alloy Steel Plates",
        value: "ASTM A387 Gr. 2, 5, 9, 11, 12 & 22 in Class 1 & 2, ASTM A204, DIN 17175 Gr.15Mo3 & 16Mo3",
      },
      {
        label: "Carbon/Boiler Quality",
        value: "IS 2062, IS 2002 Gr.1 & 2, ASTM A516 Gr.60 & 70, ASTM A515 Gr.70",
      },
      {
        label: "High Nickel Alloy",
        value: "Monel, Nickel, Inconel, Hastelloy, Copper, Brass, Bronze, Titanium, Tantalum, Bismuth, Aluminium",
      },
      {
        label: "Duplex & Super Duplex",
        value: "UNS S31803, S32750, S32760, 904L, Alloy 20",
      },
      { label: "Types", value: "Sheet, Plates, Strips" },
    ],
    subProducts: [
      { id: "ss-sheet-plate", name: "Stainless Steel Sheets & Plates", image: "/images/products/sub/ss-sheet.jpg?v=5" },
      { id: "ss-coil", name: "Stainless Steel Coils", image: "/images/products/sub/ss-coil.jpg?v=5" },
      { id: "carbon-steel-plate", name: "Carbon Steel Plates", image: "/images/products/sub/carbon-steel-plate-new.webp" },
      { id: "alloy-steel-plate", name: "Alloy Steel Plates", image: "/images/products/sub/alloy-steel-plate.jpg?v=5" },
      { id: "ss-chequered-plate", name: "SS Chequered Plates", image: "/images/products/sub/ss-chequered-plate.jpg" },
      { id: "ss-perforated-sheet", name: "Perforated Sheets", image: "/images/products/sub/perforated-sheet-types.jpg" },
      { id: "ss-perforated-sheet-rolls", name: "Perforated Sheet Rolls", image: "/images/products/sub/perforated-sheet-rolls.jpg" },
      { id: "ss-designing-colouring-sheet", name: "Designing & Colouring Sheets", image: "/images/products/sub/ss-designing-colouring-sheet.jpg" },
    ],
  },
  // ── 4. Fasteners ───
  {
    id: "fasteners",
    slug: "fasteners",
    name: "Fasteners",
    shortName: "Fasteners",
    description:
      "Complete range of industrial fasteners in stainless steel, alloy steel, carbon steel, and non-ferrous materials.",
    detailedDescription: "We offer a comprehensive range of stainless steel, alloy steel, carbon steel, and non-ferrous metal fasteners. Our range includes bolts, nuts, washers, anchor fasteners, stud bolts, eye bolts, studs, threaded rods, cotter pins, socket screws, and foundation fasteners in SS grades 302, 304, 316, 316L, 310, 321, 347, and 904L.",
    image: "/images/products/fasteners.jpg",
    specifications: [
      {
        label: "Stainless Steel",
        value: "AISI 302, 304, 304L, 316, 316L, 310, 317, 321, 347, 410, 420, 904L",
      },
      {
        label: "Alloy Steel",
        value: "4.6, 5.6, 6.6, 8.8, 10.9 & 12.9 (R, S, T Conditions)",
      },
      {
        label: "Carbon Steel",
        value: "Bare, Galvanized, Phosphatized, Cadmium Plating, Hot Dip Galvanized, Bloodied, Nickel Chrome Plated",
      },
      {
        label: "Non-Ferrous",
        value: "Copper, Brass, Aluminium, Titanium, Nichrome, Al-Bronze, Phosphorous Bronze",
      },
      {
        label: "Types",
        value: "Bolts, Nuts, Washers, Anchor Fasteners, Stud Bolts, Eye Bolt, Stud, Threaded Rod, Cotter Pin, Socket, Screw, Fine Fasteners & Spares, Foundation Fasteners",
      },
    ],
  },
  // ── 5. Angle / Channel ───
  {
    id: "angle-channel",
    slug: "angle-channel",
    name: "Angle / Channel",
    shortName: "Angles",
    description:
      "Stainless steel and alloy angles and channels available in all sizes and thicknesses for structural applications.",
    detailedDescription: "We stock structural stainless steel angles and channels in SA 240 TP 304/304L/316/316L grades. Our range also includes nickel, monel, inconel, hastelloy, and duplex metals for construction and fabrication.",
    image: "/images/products/angle-channel.jpg",
    specifications: [
      {
        label: "Stainless Steel",
        value: "SA 240 TP 304/304L/304H/316/316L/316Ti/317/317L/321/309/310/347/409/410/430/904L",
      },
      {
        label: "Others",
        value: "Nickel, Monel, Inconel, Hastelloy, Alloy 20, Incoloy, Duplex & Super Duplex, 5M06-254, Carbon Steel, Alloy Steel, Copper, Brass, Cupro Nickel, Aluminium, Titanium",
      },
      { label: "Types", value: "Available in All Sizes & Thickness" },
    ],
  },
  // ── 6. SS Grating ───
  {
    id: "ss-grating",
    slug: "ss-grating",
    name: "SS Grating",
    shortName: "SS Grating",
    description:
      "Premium stainless steel grating manufactured with A-Grade SS304/316L sourcing, automated pressure welding, and superior surface treatment for industrial, drainage, and architectural applications.",
    detailedDescription: "Swastik Metal Industries is a leading manufacturer and supplier of premium Stainless Steel Grating — the gold standard in corrosion-resistant flooring and drainage solutions. We source only A-Grade SS304/316L from top-tier mills, and every shipment includes a Mill Test Certificate (MTC) to prove chemical purity. Our automated pressure welding uses advanced fusion technology for clean, high-strength joints without carbon contamination. From electrolytic polishing to sandblasting, our finishing ensures maximum hygiene and aesthetics for food-grade, pharmaceutical, and architectural projects. Available in pressure welded, heavy duty, close mesh, linear drainage, and architectural configurations.",
    image: "/images/products/ss-grating-hero.jpg",
    specifications: [
      {
        label: "Material Grades",
        value: "SS 304, SS 304L, SS 316, SS 316L — A-Grade sourcing with Mill Test Certificate (MTC)",
      },
      {
        label: "Grating Types",
        value: "Pressure Welded Grating, Heavy Duty Grating, Close Mesh Grating, Linear Drainage Grating, Architectural Grating, Serrated Grating",
      },
      {
        label: "Bearing Bar Sizes",
        value: "20x3mm to 65x5mm | Pitch: 30mm, 34.3mm, 40mm | Cross Bar: 5mm, 6mm Twisted Square",
      },
      {
        label: "Panel Sizes",
        value: "Standard: 1000x1000mm, 1000x2000mm, 1000x3000mm, 1000x6000mm | Custom sizes available",
      },
      {
        label: "Surface Finish",
        value: "Electrolytic Polishing, Sandblasting, Pickling & Passivation, Mirror Finish, Satin Finish",
      },
      {
        label: "Welding Process",
        value: "Automated Pressure Welding — Advanced fusion technology for carbon-free, high-strength joints",
      },
      {
        label: "Load Capacity",
        value: "Light Duty (pedestrian), Medium Duty (light vehicles), Heavy Duty (industrial/forklifts)",
      },
      {
        label: "Applications",
        value: "Food & Beverage Plants, Chemical Processing, Pharmaceutical Facilities, Drainage Systems, Walkways & Platforms, Architectural Projects, Wastewater Treatment",
      },
      {
        label: "Standards",
        value: "IS 437, ASTM A1 / A36, AS 1657, BS 4592, DIN 24537",
      },
    ],
    subProducts: [
      { id: "ss-floor-grating", name: "Industrial Floor Grating", image: "/images/products/sub/ss-grating-floor.jpg" },
      { id: "ss-drainage-grating-cat", name: "Drainage Channel Grating", image: "/images/products/sub/ss-grating-drainage.jpg" },
      { id: "ss-platform-grating", name: "Walkway & Platform Grating", image: "/images/products/sub/ss-grating-platform.jpg" },
      { id: "ss-arch-grating", name: "Architectural Grating", image: "/images/products/sub/ss-grating-arch.jpg" },
      { id: "ss-linear-drain-grating", name: "Linear Drain Grating", image: "/images/products/sub/ss-grating-linear.jpg" },
      { id: "ss-heavy-duty-grating", name: "Heavy Duty Grating", image: "/images/products/ss-grating-hero.jpg" },
    ],
  },
  // ── 7. Railings & Turnkey Projects ───
  {
    id: "railings-turnkey-projects",
    slug: "railings-turnkey-projects",
    name: "Railings & Turnkey Projects",
    shortName: "Railings",
    description:
      "End-to-end turnkey railing solutions crafted from premium stainless steel grades (SS 304 & SS 316). From design consultation and 3D visualization to precision fabrication, mirror/satin finishing, and on-site installation — we deliver elegant, corrosion-resistant railings for staircases, balconies, terraces, and commercial facades across India.",
    detailedDescription: "We deliver end-to-end turnkey railing solutions crafted from premium SS 304 and SS 316 stainless steel. From design consultation and 3D visualization to precision fabrication, mirror/satin finishing, and on-site installation — we serve residential villas, commercial offices, hotels, and public infrastructure across India.",
    image: "/images/products/railings-turnkey-projects.jpg",
    specifications: [
      {
        label: "Railing Types",
        value: "SS Glass Railings, SS Tube Railings, SS Cable/Wire Railings, SS Handrail Systems, Balcony Balustrades, Staircase Railings, Terrace Railings",
      },
      {
        label: "Material Grades",
        value: "SS 304, SS 316, SS 316L, SS 202 (Economy), Mirror Finish, Satin/Brushed Finish, PVD Gold/Rose Gold Coated",
      },
      {
        label: "Glass Options",
        value: "12mm Toughened Glass, Laminated Safety Glass, Frosted Glass, Tinted Glass — Frameless & Semi-Frameless Designs",
      },
      {
        label: "Tube / Pipe Sizes",
        value: "25mm, 38mm, 50mm OD Round Tubes | 25x25mm, 40x40mm Square Tubes | Custom Profiles Available",
      },
      {
        label: "Finish Options",
        value: "Mirror #8, Satin/Hairline #4, Brushed, Bead Blasted, PVD Coated (Gold, Rose Gold, Black, Champagne), Powder Coated",
      },
      {
        label: "Applications",
        value: "Residential Villas, Apartments, Commercial Offices, Hotels & Resorts, Hospitals, Shopping Malls, Industrial Buildings, Public Infrastructure",
      },
      {
        label: "Service Scope",
        value: "Design Consultation, 3D Rendering, Custom Fabrication, Surface Finishing, Delivery & Installation Pan-India",
      },
      {
        label: "Standards",
        value: "IS 1038, IS 1148, NBC 2016 compliant, Load-tested to 1.5 kN/m as per Indian building codes",
      },
    ],
    subProducts: [
      { id: "ss-glass-staircase-railing", name: "SS Glass Staircase Railings", image: "/images/products/sub/ss-glass-staircase-railing-new.jpg" },
      { id: "ss-balcony-glass-railing", name: "SS Balcony Glass Railings", image: "/images/products/sub/ss-balcony-glass-railing.jpg" },
      { id: "ss-modern-balustrade", name: "SS Modern Balustrades", image: "/images/products/sub/ss-modern-balustrade.jpg" },
      { id: "ss-frameless-glass-railing", name: "SS Frameless Glass Railings", image: "/images/products/sub/ss-tube-railing.jpg" },
      { id: "ss-terrace-glass-railing", name: "SS Terrace & Deck Railings", image: "/images/products/sub/ss-terrace-glass-railing.jpg" },
      { id: "ss-commercial-glass-railing", name: "SS Commercial Building Railings", image: "/images/products/sub/ss-commercial-glass-railing.jpg" },
      { id: "ss-handrail-system", name: "SS Tube Handrail Systems", image: "/images/products/sub/ss-metal-handrail.jpg" },
      { id: "ss-industrial-railing", name: "SS Industrial & Multi-Level Railings", image: "/images/products/sub/ss-industrial-railing.jpg" },
    ],
  },
  // ── 8. Commercial Railing ───
  {
    id: "commercial-railings",
    slug: "commercial-railings",
    name: "Commercial Railing",
    shortName: "Commercial Railing",
    description:
      "Premium commercial-grade stainless steel railings for airports, railway stations, metro stations, malls, hospitals, and public infrastructure — engineered for high-traffic durability and modern aesthetics.",
    detailedDescription: "Our commercial railing solutions are specifically designed for high-traffic public environments including airports, railway stations, metro stations, shopping malls, hotels, hospitals, and government buildings. Built with heavy-duty SS 304 and SS 316 stainless steel, these railings combine structural strength with sleek, modern aesthetics. We supply and install complete railing systems for India's busiest infrastructure projects — from airport terminals to metro platforms. Available in glass, tube, cable, and hybrid configurations with customizable finishes to match any architectural vision.",
    image: "/images/products/sub/commercial-railing-metro-station.jpg",
    specifications: [
      {
        label: "Railing Types",
        value: "Glass Balustrades, Tube Railings, Cable Railings, Hybrid Systems, Handrail Systems, Barrier Railings, Queue Railings",
      },
      {
        label: "Material Grades",
        value: "SS 304, SS 316, SS 316L — Heavy-duty profiles for commercial load requirements",
      },
      {
        label: "Glass Options",
        value: "12mm / 15mm Toughened Glass, Laminated Safety Glass, Frosted & Tinted — Frameless, Semi-Frameless & Framed",
      },
      {
        label: "Finish Options",
        value: "Mirror #8, Satin/Hairline #4, PVD Coated (Gold, Rose Gold, Black, Champagne), Powder Coated, Anodized",
      },
      {
        label: "Applications",
        value: "Airports, Railway Stations, Metro Stations, Corporate Offices, Shopping Malls, Hotels & Resorts, Hospitals, Convention Centers, Public Buildings",
      },
      {
        label: "Standards",
        value: "IS 1038, IS 1148, NBC 2016 compliant, Load-tested to 1.5 kN/m as per Indian building codes",
      },
    ],
    subProducts: [
      { id: "ss-metro-glass-railing", name: "Metro Station Glass Railings", image: "/images/products/sub/commercial-railing-metro-station.jpg" },
      { id: "ss-airport-handrail", name: "Airport Boarding Bridge Railings", image: "/images/products/sub/commercial-railing-airport.jpg" },
      { id: "ss-metro-staircase-railing", name: "Metro Staircase Railings", image: "/images/products/sub/commercial-railing-metro-staircase.jpg" },
      { id: "ss-decorative-balcony-railing", name: "Decorative Balcony Railings", image: "/images/products/sub/commercial-railing-decorative.jpg" },
      { id: "ss-apartment-balcony-railing", name: "Apartment Balcony Railings", image: "/images/products/sub/commercial-railing-balcony.jpg" },
      { id: "ss-public-ramp-railing", name: "Public Infrastructure Ramp Railings", image: "/images/products/sub/commercial-railing-public-ramp.jpg" },
      { id: "ss-residential-balcony-railing", name: "Residential Balcony Railings", image: "/images/products/sub/commercial-railing-7.jpg" },
      { id: "ss-bus-shelter-structure", name: "Bus Shelter Structures", image: "/images/products/sub/commercial-railing-8.jpg" },
      { id: "ss-decorative-screen-panels", name: "Decorative Screen Panels", image: "/images/products/sub/commercial-railing-9.jpg" },
      { id: "ss-parking-shelter", name: "Parking Shelter Structures", image: "/images/products/sub/commercial-railing-10.jpg" },
      { id: "ss-airport-terminal-interior", name: "Airport Terminal Interiors", image: "/images/products/sub/commercial-railing-11.jpg" },
      { id: "ss-airport-counter-structure", name: "Airport Counter Structures", image: "/images/products/sub/commercial-railing-12.jpg" },
    ],
  },
  // ── 9. Flanges ───
  {
    id: "flanges",
    slug: "flanges",
    name: "Flanges",
    shortName: "Flanges",
    description:
      "Full range of industrial flanges in SS, CS, alloy steel, and duplex — from weldneck to orifice flanges in all pressure classes.",
    detailedDescription: "As one of India\u2019s trusted flanges suppliers, we offer a complete range including Weldneck, Slip-on, Blind, Socket Weld, Lap Joint, Spectacle, Ring Joint, Orifice, Long Weldneck, Deck, and RTJ flanges. Available in stainless steel, carbon steel, and alloy steel grades. We stock flanges from 1/2 inch to 24 inch NB in pressure classes 150# to 2500#. Our flanges are manufactured to ASME B16.5, B16.47, and DIN standards with complete dimensional compliance.",
    image: "/images/products/flanges.jpg",
    specifications: [
      {
        label: "Stainless Steel",
        value: "ASTM A182 F304/304L/304H/316/316L/317/317L/321/310/347/904L",
      },
      {
        label: "Carbon Steel",
        value: "ASTM A105 / A694 F42/46/52/56/60/65/70 / A350 LF3 / A350 LF2",
      },
      {
        label: "Alloy Steel",
        value: "ASTM A182 F1/F5/F9/F11/F22/F91",
      },
      {
        label: "Duplex",
        value: "UNS S31803, S32750, S32760, 904L, Alloy 20",
      },
      {
        label: "Others",
        value: "Monel, Nickel, Inconel, Hastelloy, Copper, Brass, Bronze, Titanium, Tantalum, Bismuth, Aluminium",
      },
      {
        label: "Types",
        value: "Weldneck, Slipon, Blind, Socket Weld, Lap Joint, Spectacles, Ring Joint, Orifice, Long Weldneck, Deck Flange, RTJ",
      },
      { label: "Size", value: '1/2" NB to 24" NB' },
      {
        label: "Class",
        value: "150#, 300#, 400#, 600#, 900#, 1500#, 2500#",
      },
    ],
    specTables: [
      {
        title: "Dimensions of Class 150 Flanges",
        headers: ["NPS", "O.D. of Flange (O)", "Thickness of Flange Min. (t1)", "Thickness Lap Joint Min. (t1)", "Dia. of Bolt Circle (W)", "Dia. of Bolt Holes", "No. of Bolts", "Dia. of Hub (A)", "Hub Dia. Beginning of Chamfer Weld Neck (Y)", "Threaded/Slip-On/Socket Welding (Y)", "Lapped (Y)", "Welding (Y)", "Threaded/Length Threaded Min. (B)", "Slip-On/Socket Welding Min. (B)", "Lapped Min. (B)", "Welding Neck/Socket (B Note 2)", "Corner Radius of Bore Lapped Flange & Pipe (R)", "Depth of Socket (D)", "Dia. of RF (R)"],
        rows: [
          ["1/2", "90", "9.6", "11.2", "60.3", "15.9", "4", "30", "21.3", "14", "16", "46", "16", "22.2", "22.2", "22.9", "15.8", "3", "10"],
          ["3/4", "100", "11.2", "12.7", "6.9", "15.9", "4", "38", "26.7", "14", "16", "51", "16", "27.7", "27.7", "28.2", "20.9", "3", "11"],
          ["1", "110", "12.7", "14.3", "79.4", "15.9", "4", "49", "33.4", "16", "17", "54", "17", "34.5", "34.5", "34.9", "26.6", "3", "13"],
          ["1 1/4", "115", "14.3", "15.9", "88.9", "15.9", "4", "59", "42.2", "19", "21", "56", "21", "43.2", "43.2", "43.7", "35.1", "5", "14"],
          ["1 1/2", "125", "15.9", "17.5", "98.4", "15.9", "4", "65", "48.3", "21", "22", "60", "22", "49.5", "49.5", "50.0", "40.9", "6", "16"],
          ["2", "150", "17.5", "19.1", "120.7", "19.1", "4", "78", "60.3", "24", "25", "62", "25", "61.9", "61.9", "62.5", "52.5", "8", "17"],
          ["2 1/2", "180", "20.7", "22.3", "139.7", "19.1", "4", "90", "73.0", "27", "29", "68", "29", "74.6", "74.6", "75.4", "62.7", "8", "19"],
          ["3", "190", "22.3", "23.9", "152.4", "19.1", "4", "108", "88.9", "29", "30", "68", "30", "90.7", "90.7", "91.4", "77.9", "10", "21"],
          ["3 1/2", "215", "22.3", "23.9", "177.8", "19.1", "8", "122", "101.6", "30", "32", "70", "32", "103.4", "103.4", "104.1", "90.1", "10", "-"],
          ["4", "230", "22.3", "23.9", "190.5", "19.1", "8", "135", "114.3", "32", "33", "75", "33", "116.1", "116.1", "116.8", "102.4", "11", "-"],
          ["5", "255", "22.3", "23.9", "215.9", "22.3", "8", "164", "141.3", "35", "36", "87", "36", "143.8", "143.8", "144.4", "128.2", "11", "-"],
          ["6", "280", "23.9", "25.4", "241.3", "22.3", "8", "192", "168.3", "38", "40", "87", "40", "170.7", "170.7", "171.4", "154.1", "11", "-"],
          ["8", "345", "27.0", "28.6", "298.2", "22.3", "8", "246", "219.1", "43", "46", "100", "44", "221.5", "221.5", "222.2", "202.7", "13", "-"],
          ["10", "405", "28.6", "30.2", "362.0", "25.4", "12", "3.5", "273.0", "48", "49", "100", "49", "276.2", "276.2", "277.4", "254.6", "13", "-"],
          ["12", "485", "30.2", "31.8", "431.8", "25.4", "12", "365", "323.8", "54", "55", "113", "55", "327.0", "327.0", "328.2", "304.8", "13", "-"],
          ["14", "535", "33.4", "35.0", "476.3", "28.6", "12", "400", "355.6", "56", "79", "125", "57", "359.2", "359.2", "360.2", "To be", "13", "-"],
          ["16", "595", "35.0", "36.6", "539.8", "28.6", "16", "457", "406.4", "62", "87", "125", "64", "410.5", "410.5", "411.2", "Specified", "13", "-"],
          ["18", "635", "38.1", "39.7", "577.9", "31.8", "16", "505", "457.0", "67", "97", "138", "68", "461.8", "461.8", "462.3", "by", "13", "-"],
          ["20", "700", "41.3", "42.9", "635.0", "31.8", "20", "559", "508.0", "71", "103", "143", "73", "513.1", "513.1", "514.4", "Purchaser", "13", "-"],
          ["24", "815", "46.1", "47.7", "749.3", "35.0", "20", "663", "610.0", "81", "111", "151", "83", "616.0", "616.0", "616.0", "", "13", "-"],
        ],
      },
      {
        title: "Dimensions of Class 300 Flanges",
        headers: ["NPS", "O.D. of Flange (O)", "Thickness of Flange Min. (t1)", "Thickness Lap Joint Min. (t1)", "Dia. of Bolt Circle (W)", "Dia. of Bolt Holes", "No. of Bolts", "Dia. of Hub (A)", "Hub Dia. Beginning of Chamfer Weld Neck (Y)", "Threaded/Slip-On/Socket (Y)", "Lapped (Y)", "Welding (Y)", "Threaded/Length Threaded Min. (B)", "Slip-On/Socket Welding Min. (B)", "Lapped Min. (B)", "Welding Neck/Socket (B)", "Corner Radius Lapped Flange (R)", "Depth of Socket (D)", "Dia. of RF (R)"],
        rows: [
          ["1/2", "95", "12.7", "14.3", "66.7", "15.9", "4", "38", "21.3", "21", "22", "51", "16", "22.2", "22.2", "22.9", "15.8", "3", "23.6"],
          ["3/4", "115", "14.9", "15.9", "82.6", "19.1", "4", "48", "26.7", "24", "25", "56", "16", "27.7", "27.7", "28.2", "20.9", "3", "25.0"],
          ["1", "125", "15.9", "17.5", "88.9", "19.1", "4", "54", "33.4", "25", "27", "60", "18", "34.5", "34.5", "34.9", "26.6", "3", "15.8"],
          ["1 1/4", "135", "17.5", "19.1", "98.4", "19.1", "4", "64", "42.2", "25", "27", "64", "21", "43.2", "43.2", "43.7", "35.1", "5", "44.4"],
          ["1 1/2", "155", "19.1", "20.7", "114.3", "22.2", "4", "70", "48.3", "29", "30", "67", "23", "49.5", "49.5", "50.0", "40.9", "6", "50.3"],
          ["2", "165", "20.7", "22.3", "127.0", "19.0", "4", "84", "60.3", "32", "33", "68", "29", "61.9", "61.9", "62.5", "52.5", "8", "63.5"],
          ["2 1/2", "190", "23.9", "25.4", "149.2", "22.3", "4", "100", "73.0", "38", "75", "32", "32", "74.6", "74.6", "75.4", "62.7", "8", "76.2"],
          ["3", "210", "27.0", "28.6", "168.3", "22.3", "4", "117", "88.9", "41", "43", "78", "32", "90.7", "90.7", "91.4", "77.9", "10", "92.2"],
          ["3 1/2", "230", "28.6", "30.2", "184.2", "22.3", "8", "133", "101.6", "43", "44", "79", "37", "103.4", "103.4", "104.1", "90.1", "10", "-"],
          ["4", "255", "30.2", "31.8", "200.0", "22.3", "8", "146", "114.3", "46", "48", "84", "37", "116.1", "116.1", "116.8", "102.3", "11", "117.6"],
          ["5", "280", "33.4", "35.0", "235.0", "22.3", "8", "178", "141.3", "49", "51", "97", "43", "143.8", "144.4", "144.4", "128.2", "11", "144.4"],
          ["6", "320", "35.0", "36.6", "269.9", "22.3", "8", "206", "168.3", "51", "52", "97", "47", "170.7", "171.4", "171.4", "154.1", "13", "171.1"],
          ["8", "380", "39.7", "41.3", "330.2", "25.4", "8", "260", "219.1", "60", "62", "110", "51", "221.5", "222.2", "222.2", "202.7", "13", "222.2"],
          ["10", "445", "46.1", "47.7", "387.4", "28.6", "12", "322", "273.0", "65", "95", "115", "56", "276.2", "277.4", "277.4", "254.6", "13", "276.2"],
          ["12", "520", "49.3", "50.8", "450.8", "31.8", "12", "375", "333.8", "71", "102", "129", "61", "327.0", "328.2", "328.2", "304.8", "13", "328.3"],
          ["14", "585", "52.4", "54.0", "514.4", "31.8", "12", "425", "355.6", "75", "111", "141", "64", "359.2", "360.2", "360.2", "To be", "13", "360.4"],
          ["16", "650", "55.6", "57.2", "571.5", "35.0", "16", "483", "406.4", "81", "121", "144", "69", "410.5", "411.2", "411.2", "Specified", "13", "411.2"],
          ["18", "710", "58.8", "60.4", "628.6", "35.0", "16", "533", "457.0", "87", "130", "157", "70", "461.8", "462.3", "462.3", "by", "13", "462.0"],
          ["20", "775", "62.0", "63.5", "685.8", "35.0", "20", "587", "508.0", "94", "140", "160", "74", "513.1", "514.4", "514.4", "Purchaser", "13", "52.1"],
          ["24", "915", "68.3", "69.9", "812.8", "41.3", "20", "702", "610.0", "105", "152", "167", "83", "616.0", "616.0", "616.0", "", "13", "614.4"],
        ],
      },
      {
        title: "Dimensions of Class 600 Flanges",
        headers: ["NPS", "O.D. of Flange (O)", "Thickness of Flanges Min (f)", "Dia. of Hub (X)", "Dia. of Bolt Circle (W)", "Dia. of Bolt Holes (in)", "No. of Bolts", "Hub Dia. Beginning of Chamfer Weld Neck (A)", "Threaded/Slip-On (Y)", "Lapped (Y)", "Welding Neck (Y)", "Threaded/Length Threaded Flange Min. (B)", "Slip-On Min. (B)", "Lapped Min. (B)", "Welding Neck (B)", "Corner Radius of Bore Lapped Flange & Pipe (R)", "Counter-Bore Threaded Flange Min. (Q)", "Dia. of RF (R)", "Socket Weld (D)"],
        rows: [
          ["1/2", "95", "14.3", "38", "66.7", "15.9", "4", "21.3", "22", "22", "52", "16", "22.2", "22.2", "22.9", "3", "23.6", "10", "34.9"],
          ["3/4", "115", "15.9", "48", "82.6", "19.1", "4", "26.7", "25", "25", "57", "16", "27.7", "27.7", "28.2", "3", "29.6", "11", "42.9"],
          ["1", "125", "17.5", "54", "88.9", "19.1", "4", "33.4", "27", "27", "62", "18", "34.5", "34.5", "34.9", "3", "35.8", "13", "50.8"],
          ["1 1/4", "135", "20.2", "64", "98.4", "19.1", "4", "42.2", "29", "29", "67", "21", "43.2", "43.2", "43.7", "5", "44.4", "14", "63.5"],
          ["1 1/2", "155", "22.3", "70", "114.3", "22.3", "4", "48.3", "32", "32", "70", "23", "49.5", "49.5", "50.0", "6", "50.6", "16", "73.0"],
          ["2", "165", "25.4", "84", "127.0", "19.1", "8", "60.3", "37", "37", "73", "29", "61.9", "61.9", "62.5", "8", "63.5", "17", "92.1"],
          ["2 1/2", "190", "28.6", "100", "149.2", "22.3", "8", "73.0", "41", "41", "79", "32", "74.6", "74.6", "75.4", "8", "76.2", "19", "104.8"],
          ["3", "210", "31.8", "117", "168.3", "22.3", "8", "88.9", "46", "46", "83", "35", "90.7", "90.7", "91.4", "To be", "92.2", "21", "127.0"],
          ["4", "275", "35.0", "133", "184.2", "25.4", "8", "101.6", "49", "49", "86", "40", "103.4", "103.4", "104.1", "Specified", "104.9", "-", "157.2"],
          ["5", "330", "44.5", "189", "266.7", "28.6", "8", "141.36", "60", "60", "114", "48", "143.8", "143.8", "144.4", "by", "144.4", "-", "185.7"],
          ["6", "355", "47.7", "222", "292.1", "28.6", "12", "168.3", "67", "67", "117", "51", "170.7", "170.7", "171.4", "Purchaser", "171.4", "-", "215.9"],
          ["8", "420", "55.6", "273", "349.3", "31.8", "12", "219.1", "76", "76", "133", "58", "221.5", "221.5", "222.2", "", "222.2", "-", "269.9"],
          ["10", "510", "63.5", "343", "431.8", "35.0", "16", "273.0", "86", "92", "152", "66", "276.2", "276.2", "277.4", "", "276.2", "-", "323.8"],
          ["12", "560", "66.7", "400", "489.0", "35.0", "20", "323.8", "92", "117", "156", "70", "327.0", "327.0", "328.2", "", "328.6", "-", "381.0"],
          ["14", "605", "69.9", "432", "527.0", "38.1", "20", "355.6", "94", "94", "165", "74", "359.2", "359.2", "360.2", "", "360.4", "-", "412.8"],
          ["16", "685", "76.2", "495", "603.0", "41.3", "20", "406.4", "106", "140", "178", "48", "410.5", "410.5", "411.2", "", "411.2", "-", "469.9"],
          ["18", "745", "82.6", "546", "654.0", "44.5", "20", "457.0", "117", "152", "184", "80", "461.8", "461.8", "462.3", "", "462.0", "-", "533.4"],
          ["20", "815", "88.9", "610", "723.9", "44.5", "24", "508.0", "127", "165", "190", "83", "513.1", "513.1", "514.4", "", "512.8", "-", "584.2"],
          ["24", "940", "101.6", "718", "838.2", "50.8", "24", "610.0", "140", "184", "203", "93", "616.0", "616.0", "616.0", "", "614.4", "-", "692.2"],
        ],
      },
      {
        title: "Dimensions of Class 900 Flanges",
        headers: ["NPS", "O.D. of Flange (O)", "Thickness of Flanges Min (f)", "Dia. of Hub (X)", "Dia. of Bolt Circle (W)", "Dia. of Bolt Holes (in)", "No. of Bolts", "Hub Dia. Beginning of Chamfer Weld Neck (A)", "Threaded/Slip-On (Y)", "Lapped (Y)", "Welding Neck (Y)", "Threaded/Length Flange Min. (B)", "Slip-On Min. (B)", "Lapped Min. (B)", "Welding Neck (B)", "Corner Radius of Bore Lapped Flange & Pipe (R)", "Counter-Bore Threaded Flange Min. (Q)", "Dia. of RF (R)", "Socket Weld (D)"],
        rows: [
          ["1/2", "120", "22.2", "38", "82.6", "22.3", "4", "21.3", "32", "32", "60", "23", "22.2", "22.2", "22.2", "3", "23.6", "34.9", "10"],
          ["3/4", "130", "25.4", "44", "88.9", "22.3", "4", "26.7", "35", "35", "70", "26", "27.7", "27.7", "27.7", "3", "29.6", "42.9", "11"],
          ["1", "150", "28.6", "52", "101.2", "25.4", "4", "33.4", "41", "41", "73", "29", "34.5", "34.5", "34.5", "3", "35.8", "50.8", "13"],
          ["1 1/4", "160", "28.6", "64", "111.1", "25.4", "4", "42.2", "41", "41", "73", "31", "43.2", "43.2", "43.2", "5", "44.4", "63.5", "14"],
          ["1 1/2", "180", "31.8", "70", "123.8", "28.6", "4", "48.3", "44", "44", "83", "32", "49.5", "49.5", "49.5", "6", "50.6", "73.0", "16"],
          ["2", "215", "38.1", "105", "165.1", "25.4", "8", "60.3", "57", "57", "102", "39", "61.9", "61.9", "61.9", "8", "63.5", "92.7", "17"],
          ["2 1/2", "245", "41.3", "124", "190.5", "28.6", "8", "73.0", "64", "64", "105", "48", "74.6", "74.6", "74.6", "8", "76.2", "104.8", "19"],
          ["3", "240", "38.1", "127", "190.5", "25.4", "8", "88.9", "54", "54", "102", "42", "90.7", "90.7", "90.7", "To be", "92.2", "127.0", "-"],
          ["4", "290", "44.6", "159", "235.0", "31.8", "8", "101.6", "70", "70", "114", "48", "103.4", "103.4", "103.4", "Specified", "104.9", "139.7", "-"],
          ["5", "350", "51.8", "190", "279.4", "35.0", "8", "141.36", "79", "79", "127", "54", "143.8", "143.8", "143.8", "by", "144.4", "185.7", "-"],
          ["6", "380", "55.6", "235", "317.5", "35.0", "12", "168.3", "86", "86", "140", "58", "170.7", "170.7", "170.7", "Purchaser", "171.4", "215.9", "-"],
          ["8", "470", "63.5", "298", "393.7", "38.1", "12", "219.1", "114", "114", "162", "64", "221.5", "221.5", "221.5", "", "222.2", "269.9", "-"],
          ["10", "545", "69.9", "368", "469.9", "38.1", "16", "273.0", "127", "127", "184", "72", "276.2", "276.2", "276.2", "", "276.2", "323.8", "-"],
          ["12", "610", "79.4", "419", "533.4", "38.1", "20", "323.8", "143", "143", "200", "77", "327.0", "327.0", "327.0", "", "328.6", "381.0", "-"],
          ["14", "640", "85.8", "451", "558.8", "41.3", "20", "355.6", "156", "156", "213", "89", "359.2", "359.2", "359.2", "", "360.4", "412.8", "-"],
          ["16", "705", "88.9", "508", "616.0", "44.5", "20", "406.4", "165", "165", "216", "86", "410.5", "410.5", "410.5", "", "411.2", "469.9", "-"],
          ["18", "785", "101.6", "565", "686.0", "50.8", "20", "457.0", "190", "190", "229", "89", "461.8", "461.8", "461.8", "", "462.0", "533.4", "-"],
          ["20", "855", "108.0", "622", "749.3", "54.0", "24", "508.0", "210", "210", "248", "97", "513.1", "513.1", "513.1", "", "512.8", "584.2", "-"],
          ["24", "1040", "139.7", "749", "901.7", "66.7", "24", "610.0", "267", "267", "292", "102", "616.0", "616.0", "616.0", "", "614.4", "692.2", "-"],
        ],
      },
      {
        title: "Table D — Working Steam Pressure Up to 50 lbs per sq. inch",
        headers: ["Nominal Pipe Size", "O.D. of Pipe", "O.D.", "P.C.D.", "No. of Bolt", "Dia of Bolt", "Thickness"],
        rows: [
          ["1/2\"", "21.3", "95.3", "66.7", "4", "12.7", "4.8"],
          ["3/4\"", "26.7", "101.3", "73.0", "4", "12.7", "4.8"],
          ["1\"", "33.4", "114.3", "82.6", "4", "12.7", "4.8"],
          ["1-1/4\"", "42.2", "120.7", "87.3", "4", "12.7", "6.4"],
          ["1-1/2\"", "48.3", "131.4", "98.4", "4", "12.7", "6.4"],
          ["2\"", "60.3", "152.4", "114.3", "4", "15.9", "7.9"],
          ["2 1/2\"", "73.0", "165.1", "127.0", "4", "15.9", "7.9"],
          ["3\"", "88.9", "184.2", "145.0", "4", "15.9", "9.5"],
          ["3-1/2\"", "101.6", "203.2", "165.1", "4", "15.9", "9.5"],
          ["4\"", "114.3", "215.9", "177.8", "4", "15.9", "9.5"],
          ["5\"", "141.3", "254.0", "209.6", "8", "15.9", "12.7"],
          ["6\"", "168.3", "279.4", "235.6", "8", "15.9", "12.7"],
          ["7\"", "190.5", "304.8", "260.4", "8", "15.9", "12.7"],
          ["8\"", "219.1", "336.6", "292.1", "8", "15.9", "12.7"],
          ["9\"", "244.5", "368.3", "323.9", "8", "15.9", "12.7"],
          ["10\"", "273.0", "406.4", "355.6", "8", "19.1", "15.9"],
          ["12\"", "323.9", "457.2", "406.4", "12", "19.1", "15.9"],
          ["14\"", "355.6", "527.1", "469.6", "12", "22.2", "19.1"],
          ["16\"", "406.4", "577.9", "520.7", "12", "22.2", "19.1"],
          ["18\"", "457.2", "641.4", "584.2", "12", "22.2", "22.2"],
          ["20\"", "508.0", "704.9", "641.0", "16", "22.5", "25.4"],
          ["24\"", "609.6", "825.5", "755.7", "16", "25.4", "28.6"],
        ],
      },
      {
        title: "Table E — Working Steam Pressure Up to 100 lbs per sq. inch",
        headers: ["Nominal Pipe Size", "O.D. of Pipe", "O.D.", "P.C.D.", "No. of Bolt", "Dia of Bolt", "Thickness"],
        rows: [
          ["1/2\"", "21.3", "95.3", "66.7", "4", "12.7", "6.4"],
          ["3/4\"", "26.7", "101.3", "73.0", "4", "12.7", "6.4"],
          ["1\"", "33.4", "114.3", "82.6", "4", "12.7", "7.1"],
          ["1-1/4\"", "42.2", "120.7", "87.3", "4", "12.7", "7.9"],
          ["1-1/2\"", "48.3", "131.4", "98.4", "4", "12.7", "8.7"],
          ["2\"", "60.3", "152.4", "114.3", "4", "15.9", "9.5"],
          ["2 1/2\"", "73.0", "165.1", "127.0", "4", "15.9", "10.3"],
          ["3\"", "88.9", "184.2", "145.0", "4", "15.9", "11.1"],
          ["3-1/2\"", "101.6", "203.2", "165.1", "4", "15.9", "11.9"],
          ["4\"", "114.3", "215.9", "177.8", "4", "15.9", "12.7"],
          ["5\"", "141.3", "254.0", "209.6", "8", "15.9", "14.3"],
          ["6\"", "168.3", "279.4", "235.6", "8", "19.1", "17.5"],
          ["7\"", "190.5", "304.8", "260.4", "8", "19.1", "19.1"],
          ["8\"", "219.1", "336.6", "292.1", "8", "19.1", "19.1"],
          ["9\"", "244.5", "368.3", "323.9", "8", "19.1", "20.6"],
          ["10\"", "273.0", "406.4", "355.6", "12", "19.1", "22.2"],
          ["12\"", "323.9", "457.2", "406.4", "12", "22.2", "25.4"],
          ["14\"", "355.6", "527.1", "469.6", "12", "22.2", "25.4"],
          ["16\"", "406.4", "577.9", "520.7", "12", "22.2", "25.4"],
          ["18\"", "457.2", "641.4", "584.2", "16", "22.2", "28.6"],
          ["20\"", "508.0", "704.9", "641.0", "16", "22.2", "31.8"],
          ["24\"", "609.6", "825.5", "755.7", "16", "25.4", "38.1"],
        ],
      },
      {
        title: "Table F — Working Steam Pressure 100–150 lbs per sq. inch",
        headers: ["Nominal Pipe Size", "O.D. of Pipe", "O.D.", "P.C.D.", "No. of Bolt", "Dia of Bolt", "Thickness"],
        rows: [
          ["1/2\"", "21.3", "95.3", "66.7", "4", "12.7", "9.5"],
          ["3/4\"", "26.7", "101.3", "73.0", "4", "12.7", "9.5"],
          ["1\"", "33.4", "120.7", "87.3", "4", "15.9", "9.5"],
          ["1-1/4\"", "42.2", "133.4", "98.4", "4", "15.9", "12.7"],
          ["1-1/2\"", "48.3", "139.7", "104.8", "4", "15.9", "12.7"],
          ["2\"", "60.3", "165.1", "127.0", "4", "15.9", "15.9"],
          ["2 1/2\"", "73.0", "184.2", "145.0", "8", "15.9", "15.9"],
          ["3\"", "88.9", "203.2", "165.1", "8", "15.9", "15.9"],
          ["3-1/2\"", "101.6", "215.9", "177.8", "8", "15.9", "19.1"],
          ["4\"", "114.3", "228.6", "190.5", "8", "15.9", "19.1"],
          ["5\"", "141.3", "279.4", "235.0", "8", "19.1", "22.2"],
          ["6\"", "168.3", "304.8", "260.4", "12", "19.1", "22.2"],
          ["7\"", "190.5", "336.6", "292.1", "12", "19.1", "22.7"],
          ["8\"", "219.1", "368.3", "323.9", "12", "19.1", "25.0"],
          ["9\"", "244.5", "406.4", "355.6", "12", "19.1", "25.0"],
          ["10\"", "273.0", "431.8", "381.0", "12", "22.2", "25.0"],
          ["12\"", "323.9", "489.0", "438.2", "16", "22.2", "28.6"],
          ["14\"", "355.6", "527.1", "495.3", "16", "25.4", "31.8"],
          ["16\"", "406.4", "609.6", "552.5", "20", "25.4", "31.8"],
          ["18\"", "457.2", "673.1", "609.6", "24", "28.6", "34.9"],
          ["20\"", "508.0", "736.6", "673.1", "24", "28.6", "38.1"],
          ["24\"", "609.6", "850.9", "781.1", "24", "31.8", "41.3"],
        ],
      },
      {
        title: "Table H — Working Steam Pressure 150–250 lbs per sq. inch",
        headers: ["Nominal Pipe Size", "O.D. of Pipe", "O.D.", "P.C.D.", "No. of Bolt", "Dia of Bolt", "Thickness"],
        rows: [
          ["1/2\"", "21.3", "114.3", "82.6", "4", "15.9", "12.7"],
          ["3/4\"", "26.7", "114.3", "82.6", "4", "15.9", "12.7"],
          ["1\"", "33.4", "120.7", "82.6", "4", "15.9", "14.3"],
          ["1-1/4\"", "42.2", "133.4", "98.4", "4", "15.9", "17.0"],
          ["1-1/2\"", "48.3", "139.7", "104.8", "4", "15.9", "17.0"],
          ["2\"", "60.3", "165.1", "127.0", "8", "15.9", "19.1"],
          ["2 1/2\"", "73.0", "184.2", "145.0", "8", "15.9", "19.1"],
          ["3\"", "88.9", "203.0", "165.1", "8", "15.9", "22.2"],
          ["3-1/2\"", "101.6", "215.9", "177.8", "8", "15.9", "22.2"],
          ["4\"", "114.3", "228.6", "190.5", "8", "15.9", "25.4"],
          ["5\"", "141.3", "279.4", "235.0", "8", "19.1", "28.6"],
          ["6\"", "168.3", "304.8", "260.4", "12", "19.1", "28.6"],
          ["7\"", "190.5", "336.6", "292.1", "12", "19.1", "31.8"],
          ["8\"", "219.1", "368.3", "323.9", "12", "19.1", "31.8"],
          ["9\"", "244.5", "406.4", "355.6", "12", "22.2", "34.9"],
          ["10\"", "273.0", "431.8", "381.0", "16", "22.2", "34.9"],
          ["12\"", "323.9", "489.0", "438.2", "16", "22.2", "38.1"],
          ["14\"", "355.6", "552.5", "495.3", "16", "25.4", "41.3"],
          ["16\"", "406.4", "609.6", "552.5", "20", "25.4", "44.5"],
          ["18\"", "457.2", "673.1", "609.6", "20", "28.6", "47.6"],
          ["20\"", "508.0", "756.6", "673.1", "24", "28.6", "50.8"],
          ["24\"", "609.6", "850.9", "781.1", "24", "31.8", "57.2"],
        ],
      },
    ],
  },
  // ── 10. Buttweld Fittings ───
  {
    id: "buttweld-fittings",
    slug: "buttweld-fittings",
    name: "Buttweld Fittings",
    shortName: "Buttweld",
    description:
      "Seamless and welded buttweld pipe fittings including elbows, tees, reducers, caps, and more in various materials.",
    detailedDescription: "We are prominent stockists of stainless steel buttweld pipe fittings including elbows (45 and 90 degree), tees, reducers, caps, return bends, stub-ends, and crosses. Manufactured from ASTM A403 WP 304/304L/316/316L/321/310/347/904L stainless steel, our fittings meet ASME B16.9 and MSS-SP-75 standards. Available in sizes from 1/4 inch to 32 inch NB with wall thickness from Sch. 5S to Sch. XXS.",
    image: "/images/products/buttweld-fittings.jpg",
    specifications: [
      {
        label: "Stainless Steel",
        value: "ASTM A403 WP 304/304L/304H/316/316L/317/317L/321/310/347/904L",
      },
      {
        label: "Carbon Steel",
        value: "ASTM A234 WPB / A420 WPL3 / A420 WPL6 / MSS-SP-75 WPHY 42/46/52/56/60/65/70",
      },
      {
        label: "Alloy Steel",
        value: "ASTM A234 WP1/WP5/WP9/WP11/WP22/WP91",
      },
      {
        label: "Duplex",
        value: "UNS S31803, S32750, S32760",
      },
      {
        label: "Types",
        value: "Elbow, Tee, Reducer, Return Bends, Stub-Ends, Cap, Collar, Cross, Insert",
      },
      {
        label: "Size",
        value: '1/4" NB to 32" NB (Seamless & Welded)',
      },
      { label: "Wall Thickness", value: "Sch. 5S to Sch. XXS" },
    ],
    specTables: [
      {
        title: "Butt Welding Pipe Fitting Dimensional Standard ANSI B-1 6.9, B-16.28",
        headers: ["Nominal Pipe Size (inch)", "O.D. (mm)", "Centre to Face A", "Centre to Face B", "Centre to Face C", "Centre to Face N", "Back to Face E", "Back to Face F", "Back to Face G", "Centre to Centre R", "Centre to Centre M", "Centre to Centre S", "Length L (MSSSP43 B16.9)", "Length L (MSSSP43 B16.9)"],
        rows: [
          ["1/2", "15", "21.3", "19.00", "16.0", "25.0", "-", "25.0", "48.0", "-", "76.0", "-", "35.0", "50.8"],
          ["3/4", "20", "26.7", "29.00", "11.0", "29.0", "-", "25.0", "43.0", "-", "57.0", "-", "43.0", "50.8"],
          ["1", "25", "33.4", "38.00", "22.0", "38.0", "25.0", "38.0", "56.0", "41.0", "76.0", "51.0", "51.0", "50.8"],
          ["1 1/4", "32", "42.2", "48.00", "25.0", "48.0", "32.0", "38.0", "70.0", "52.0", "95.0", "64.0", "64.0", "50.8"],
          ["1 1/2", "40", "48.3", "57.15", "29.0", "57.0", "38.0", "38.0", "83.0", "62.0", "114.0", "67.0", "73.0", "50.8"],
          ["2", "50", "60.3", "76.00", "35.0", "64.0", "51.0", "38.0", "106.0", "81.0", "152.0", "102.0", "93.0", "63.5"],
          ["2 1/2", "65", "73.0", "95.25", "44.0", "76.0", "64.0", "38.0", "132.0", "100.0", "191.0", "127.0", "105.0", "63.5"],
          ["3", "80", "88.9", "114.30", "51.0", "86.0", "76.0", "51.0", "159.0", "121.0", "229.0", "152.0", "127.0", "63.5"],
          ["3 1/2", "90", "101.6", "133.35", "57.0", "95.0", "89.0", "64.0", "184.0", "140.0", "267.0", "178.0", "140.0", "76.2"],
          ["4", "100", "114.3", "152.0", "63.0", "105.0", "102.0", "64.0", "210.0", "159.0", "305.0", "203.0", "157.0", "76.2"],
          ["5", "125", "141.3", "190.0", "79.0", "123.0", "127.0", "76.0", "262.0", "197.0", "381.0", "254.0", "186.0", "76.2"],
          ["6", "150", "168.3", "229.0", "95.0", "143.0", "152.0", "89.0", "313.0", "237.0", "457.0", "305.0", "216.0", "88.9"],
          ["8", "200", "219.1", "305.0", "127.0", "178.0", "203.0", "102.0", "414.0", "313.0", "610.0", "406.0", "270.0", "101.6"],
          ["10", "250", "273.1", "381.0", "159.0", "216.0", "254.0", "127.0", "515.0", "391.0", "762.0", "508.0", "324.0", "127.0"],
          ["12", "300", "323.9", "457.0", "190.0", "254.0", "303.0", "152.0", "619.0", "467.0", "914.0", "610.0", "381.0", "152.4"],
          ["14", "350", "355.6", "533.0", "222.0", "279.0", "356.0", "165.0", "711.0", "533.0", "1067.0", "711.0", "413.0", "152.4"],
          ["16", "400", "406.4", "610.0", "254.0", "305.0", "406.0", "178.0", "813.0", "610.0", "1219.0", "813.0", "470.0", "152.4"],
          ["18", "450", "457.2", "686.0", "286.0", "343.0", "457.0", "203.0", "914.0", "686.0", "1372.0", "914.0", "533.0", "152.4"],
          ["20", "500", "508.0", "762.0", "318.0", "381.0", "508.0", "229.0", "1016.0", "762.0", "1524.0", "1016.0", "584.0", "152.4"],
          ["22", "550", "559.", "838.0", "343.0", "419.0", "559.0", "254.0", "1118.0", "838.0", "1676.0", "1118.0", "614.40", "152.4"],
          ["24", "600", "610.0", "914", "381.0", "432.0", "610.0", "267.0", "1219.0", "914.0", "1829.0", "1219.0", "692.0", "152.4"],
          ["26", "650", "660.0", "991.0", "406.0", "495.0", "660.0", "267.0", "—", "—", "—", "—", "—", "—"],
          ["28", "700", "711.0", "1067.0", "438.0", "521.0", "771.0", "267.0", "—", "—", "—", "—", "—", "—"],
          ["30", "750", "762.0", "1143.0", "470.0", "559.0", "762.0", "267.0", "—", "—", "—", "—", "—", "—"],
          ["32", "800", "813.0", "1219.0", "502.0", "597.0", "813.0", "267.0", "—", "—", "—", "—", "—", "—"],
          ["34", "850", "864.0", "1295.0", "533.0", "635.0", "864.0", "267.0", "—", "—", "—", "—", "—", "—"],
          ["36", "900", "914.0", "1372.0", "565.0", "673.0", "914.0", "267.0", "—", "—", "—", "—", "—", "—"],
        ],
      },
    ],
  },
  // ── 11. Socket Weld Fittings ───
  {
    id: "socket-weld-fittings",
    slug: "socket-weld-fittings",
    name: "Socket Weld Fittings",
    shortName: "Socket Weld",
    description:
      "Socketweld and threaded fittings in stainless steel, carbon steel, and alloy steel — from elbows to olets.",
    detailedDescription: "Our socket weld (socketweld and threaded) fittings are manufactured from premium stainless steel grades including ASTM A182 F304/304L/304H/316/316L. Available in pressure classes 3000#, 6000#, and 9000#, these fittings are ideal for high-pressure piping systems. We stock elbows, tees, unions, crosses, couplings, caps, bushings, and plugs in sizes from 1/4 inch to 4 inch NB.",
    image: "/images/products/screwed-fittings.jpg",
    specifications: [
      {
        label: "Stainless Steel",
        value: "ASTM A182 F304/304L/304H/316/316L/317/317L/321/310/347/904L",
      },
      {
        label: "Carbon Steel",
        value: "ASTM A105 / A694 F42/46/52/56/60/65/70 / A350 LF3 / A350 LF2",
      },
      {
        label: "Alloy Steel",
        value: "ASTM A182 F1/F5/F9/F11/F22/F91",
      },
      {
        label: "Types",
        value: "Elbow, Tee, Union, Cross, Coupling, Cap, Bushing, Plug, Swage Nipple, Hexagon Nipple, Barrel Nipple, Street Elbow, Hex Nut, Hose Nipple, Bend, Adapter, Insert, Weldolet, Elbowlet, Sockolet, Thredolet, Nipolet, Letrolet",
      },
      {
        label: "Size",
        value: '1/4" NB to 4" NB (Socketweld & Threaded)',
      },
      { label: "Class", value: "3000#, 6000#, 9000#" },
    ],
  },
  // ── 12. Dairy Fittings ───
  {
    id: "dairy-fittings",
    slug: "dairy-fittings",
    name: "Dairy Fittings",
    shortName: "Dairy",
    description:
      "Sanitary and hygienic dairy fittings in SS, carbon steel, and non-ferrous metals for food and beverage industries.",
    detailedDescription: "We specialize in sanitary and hygienic dairy fittings manufactured from AISI 304, 304L, 316, 316L stainless steel grades. Our range includes nipples, dairy fittings, unions, dairy valves, butterfly valves, ball valves, needle valves, NRV valves, and syphon tubes. Designed for food & beverage, pharmaceutical, and dairy processing industries where hygiene and corrosion resistance are paramount.",
    image: "/images/products/dairy-fittings.jpg",
    specifications: [
      {
        label: "Stainless Steel",
        value: "AISI 304, 304L, 316, 316L, 310, 317, 317L, 321, 347, 904L",
      },
      {
        label: "Carbon Steel",
        value: "A105, A216 Gr. WCB, Cadmium Plated, Nickel, Chrome Plated",
      },
      {
        label: "Non-Ferrous",
        value: "Copper, Brass, Titanium, Phosphorous Bronze",
      },
      {
        label: "Types",
        value: "Nipple, Dairy Fittings, Union, S.M.S., I.D.F., Dairy Valve, Butterfly Valve, Ball Valve, Needle Valve, N.R.V. Valve, Float Valve, Safety Valve, Cock Valve, Syphon Tube",
      },
    ],
  },
  // ── 13. Ferrule Fittings ───
  {
    id: "ferrule-fittings",
    slug: "ferrule-fittings",
    name: "Ferrule Fittings",
    shortName: "Ferrule",
    description:
      "Comprehensive ferrule fittings in SS, CS, alloy steel, and duplex for instrumentation and process piping.",
    detailedDescription: "Swastik Metal Industries offers precision-engineered ferrule fittings for process piping and instrumentation applications. Our range includes nipples, adaptors, unions, ball joints, reducing bushings, reducers, pipe caps, couplings, plugs, elbows, and tees. Available in stainless steel, carbon steel, alloy steel, and duplex steel grades with compression-type connections ensuring leak-proof joints.",
    image: "/images/products/ferrule-fittings.jpg",
    specifications: [
      {
        label: "Stainless Steel",
        value: "ASTM A182 F304/304L/304H/316/316L/317/317L/321/310/347/904L",
      },
      {
        label: "Carbon Steel",
        value: "ASTM A105 / A694 F42/46/52/56/60/65/70 / A350 LF3 / A350 LF2",
      },
      {
        label: "Alloy Steel",
        value: "ASTM A182 F1/F5/F9/F11/F22/F91",
      },
      {
        label: "Duplex",
        value: "UNS S31803, S32750, S32760, 904L",
      },
      {
        label: "Types",
        value: "Nipples, Adaptors, Crosses, Union Ball Joints, Reducing Bushing, Reducers, Pipe Caps, Couplings, Pipe Plug, Hollow Hex Plug, Elbow, Reducing Union, 90 deg Union Elbow, 45 deg Union Elbow, Union Tee, Female Connector, Male Connector, Manifold Tee, Locator Union",
      },
    ],
  },
  // ── 14. Circle ───
  {
    id: "circle",
    slug: "circle",
    name: "Circle",
    shortName: "Circle",
    description:
      "Stainless steel circles in various forms — cold rolled, proof machined, perforated, forged, and polished.",
    detailedDescription: "We supply high-quality stainless steel circles conforming to ASTM A240 and ASME SA240 standards in cold rolled, proof machined, perforated, forged, and polished forms from 3 to 38 inch diameter.",
    image: "/images/products/circle.webp",
    specifications: [
      { label: "Stainless Steel", value: "ASTM A240, ASME SA240" },
      { label: "Dimensions", value: "ASTM, ASME and API" },
      { label: "Standards", value: "JIS, AISI, ASTM, GB, DIN, EN" },
      { label: "Thickness", value: "1mm to 100mm" },
      { label: "Diameter", value: "Up to 2000mm" },
      {
        label: "Circle Diameter",
        value: '3" DIA up to 38" DIA, 1500 lbs max',
      },
      {
        label: "Forms",
        value: "Cold Rolled, Small Flat, Industrial, Proof Machined, Perforated, Forged Steel, CNC Finish, Polished Unique, Hot Rolled",
      },
    ],
  },
  // ── 15. IBR Fittings ───
  {
    id: "ibr-fittings",
    slug: "ibr-fittings",
    name: "IBR Fittings",
    shortName: "IBR",
    description:
      "IBR-approved pipe fittings in carbon steel, alloy steel, and duplex for boiler and pressure vessel applications.",
    detailedDescription: "Our IBR approved fittings are manufactured from carbon steel and alloy steel grades for boiler and pressure vessel applications in power plants, refineries, and heavy engineering.",
    image: "/images/products/ibr-fittings.jpg",
    specifications: [
      {
        label: "Carbon Steel",
        value: "ASTM A234 WPB / A420 WPL3 / A420 WPL6 / MSS-SP-75 WPHY 42/46/52/56/60/65/70",
      },
      {
        label: "Alloy Steel",
        value: "ASTM A234 WP1/WP5/WP9/WP11/WP22/WP91",
      },
      {
        label: "Duplex",
        value: "UNS S31803, S32750, S32760",
      },
      {
        label: "Types",
        value: "Elbow, Tee, Reducer, Return Bends, Stub-Ends, Cap, Collar, Cross, Insert",
      },
      {
        label: "Size",
        value: '1/4" NB to 32" NB (Seamless & Welded)',
      },
      { label: "Wall Thickness", value: "Sch. 5S to Sch. XXS" },
    ],
  },
  // ── 16. Flexible Hose ───
  {
    id: "flexible-hose",
    slug: "flexible-hose",
    name: "Flexible Hose",
    shortName: "Hose",
    description:
      "Stainless steel flexible hose pipes for steam, solvent, and chemical applications with high pressure and temperature ratings.",
    detailedDescription: "Our stainless steel flexible hose pipes are manufactured from SS 304 grade and designed for demanding applications including steam, solvent, and chemical transfer. Available in sizes from 1/4 inch ID to 12 inch ID with unit lengths of 12m to 20m. These hoses operate at pressures from 5 to 60 Bar and temperatures up to 600 degrees Celsius.",
    image: "/images/products/flexible-hose.jpg",
    specifications: [
      { label: "Stainless Steel", value: "304" },
      { label: "Size", value: '1/4" ID to 12" ID' },
      { label: "Nominal Size", value: '3/4"' },
      { label: "Type", value: "Vacuum Hose Pipe" },
      { label: "Unit Length", value: "12m - 20m" },
      { label: "Pressure", value: "5 Bar to 60 Bar" },
      { label: "Temperature", value: "Up to 600 Deg. C" },
      {
        label: "Application",
        value: "Steam Hose, Solvent Hose, Chemicals",
      },
    ],
  },
  // ── 17. Flats & Strips ───
  {
    id: "flats-strips",
    slug: "flats-strips",
    name: "Flats & Strips",
    shortName: "Flats",
    description:
      "Stainless steel flats and strips in extensive grade range, along with alloy steel plates and high nickel alloy materials.",
    detailedDescription: "We stock an extensive range of stainless steel flats and strips in ASTM A240 grades including 202, 304, 304L, 309, 310, 316, 316L, 317, 317L, 321, 347, 409, 410, 420, and 430. We also supply alloy steel plates and high nickel alloy strips for diverse applications in construction, automotive, chemical processing, and general fabrication.",
    image: "/images/products/flats-strips.jpg",
    specifications: [
      {
        label: "Stainless Steel",
        value: "ASTM A240 Gr. TP 202, 304, 304L, 304LN, 309, 309S, 309H, 310S, 310H, 316, 316L, 316H, 316LN, 316Ti, 317, 317L, 321, 321H, 347, 347H, 348, 348H, 409, 410, 420, 430",
      },
      {
        label: "Alloy Steel Plates",
        value: "ASTM A387 Gr.2, 5, 9, 11, 12 & 22",
      },
      {
        label: "High Nickel Alloy",
        value: "Monel, Nickel, Inconel, Hastelloy, Copper, Brass, Bronze, Titanium, Tantalum, Bismuth, Aluminium",
      },
      {
        label: "Duplex",
        value: "UNS S31803, S32750, S32760, 904L, Alloy 20",
      },
    ],
    subProducts: [
      { id: "flats-strips-ms", name: "Flats & Strips MS", image: "/images/products/flats-strips-ms.jpg" },
    ],
  },
  // ── 18. Valves ───
  {
    id: "valves",
    slug: "valves",
    name: "Valves",
    shortName: "Valves",
    description:
      "Comprehensive range of industrial valves in SS, CS, CI, alloy steel, and brass for all pressure classes.",
    detailedDescription: "Swastik Metal Industries is a comprehensive supplier of industrial valves in SS, CS, CI, alloy steel, and brass including ball, butterfly, check, gate, globe, and pressure regulating valves from 1/4 to 60 inch.",
    image: "/images/products/valves.jpg",
    specifications: [
      {
        label: "Materials",
        value: "SS, CS, CI, Alloy Steel, Brass",
      },
      {
        label: "Types",
        value: "Ball Valve, Butterfly Valve, Check Valve, Diverter Valve, Dome Valve, Double Dump Valve, Dump Valve, Gate Valve, Globe Valve, Non-Return Valve, Plug Valve, Poppet Valve, Pressure Regulating Valve, Pressure Relief Valve, Pneumatic Dump Valve, Pneumatic Gate Valve, Solenoid Valve, Switch Valve",
      },
      {
        label: "Thickness",
        value: "As per customer requirement",
      },
      { label: "Size", value: '1/4" to 60"' },
      {
        label: "Pressure",
        value: "150#, 300#, 400#, 600#, 900#, 1500#, 2500#",
      },
    ],
  },
  // ── 19. Non Ferrous Metal ───
  {
    id: "non-ferrous-metal",
    slug: "non-ferrous-metal",
    name: "Non Ferrous Metal",
    shortName: "Non Ferrous",
    description:
      "Complete range of non-ferrous metals including copper alloys, aluminium, brass, gunmetal, and bronze in all product forms.",
    detailedDescription: "We supply a wide range of non-ferrous metals including copper alloys, aluminum alloys, brass, phosphor bronze, gunmetal, and bronze metal. Available in forms such as pipes, sheets, coils, round bars, square bars, hex bars, wire, and pipe fittings for electrical, marine, and corrosion-resistant applications.",
    image: "/images/products/non-ferrous-metal.jpg",
    specifications: [
      {
        label: "Materials",
        value: "Copper Alloys, Aluminum Alloys, Brass, PB, Gunmetal, Bronze Metal",
      },
      {
        label: "Types",
        value: "Pipe, Sheet, Coil, Round Bar, Square Bar, Hex Bar, Wire, Pipe Fitting & All types of Industrial Raw Materials",
      },
    ],
  },
  // ── 20. SS Instrumental Ferrule Fittings ───
  {
    id: "ss-instrumental-ferrule-fittings",
    slug: "ss-instrumental-ferrule-fittings",
    name: "SS Instrumental Ferrule Fittings",
    shortName: "SS Ferrule",
    description:
      "Precision stainless steel instrumental ferrule fittings for process control and instrumentation applications.",
    detailedDescription: "Our SS instrumental ferrule fittings range includes 20+ types of precision compression fittings for instrumentation and process control. Union elbows, male/female elbows, tees, crosses, adapters, and connectors in SS 304 and SS 316.",
    image: "/images/products/ss-instrumental-ferrule-fittings.jpg",
    specifications: [
      {
        label: "Material",
        value: "SS 304, SS 316, SS 316L",
      },
      {
        label: "Total Products",
        value: "20 types of instrumental ferrule fittings",
      },
      {
        label: "Application",
        value: "Process control, instrumentation, hydraulic & pneumatic systems",
      },
    ],
    subProducts: [
      { id: "union-elbow", name: "Union Elbow", image: "/images/products/sub/union-elbow.jpg" },
      { id: "male-elbow", name: "Male Elbow", image: "/images/products/sub/male-elbow.jpg" },
      { id: "female-elbow", name: "Female Elbow", image: "/images/products/sub/female-elbow.jpg" },
      { id: "union-tee", name: "Union Tee", image: "/images/products/sub/union-tee.jpg" },
      { id: "male-run-tee", name: "Male Run Tee", image: "/images/products/sub/male-run-tee.jpg" },
      { id: "male-branch-tee", name: "Male Branch Tee", image: "/images/products/sub/male-branch-tee.jpg" },
      { id: "female-run-tee", name: "Female Run Tee", image: "/images/products/sub/female-run-tee.jpg" },
      { id: "female-branch-tee", name: "Female Branch Tee", image: "/images/products/sub/female-branch-tee.jpg" },
      { id: "union-cross", name: "Union Cross", image: "/images/products/sub/union-cross.jpg" },
      { id: "45-deg-elbow", name: "45 Deg. Elbow", image: "/images/products/sub/45-deg-elbow.jpg" },
      { id: "tube-end-closure", name: "Tube End Closure", image: "/images/products/sub/tube-end-closure.jpg" },
      { id: "bulk-head-elbow", name: "Bulk Head Elbow", image: "/images/products/sub/bulk-head-elbow.jpg" },
      { id: "nut-ferrule", name: "Nut Ferrule", image: "/images/products/sub/nut-ferrule.jpg" },
      { id: "union", name: "Union", image: "/images/products/sub/union-ferrule.jpg" },
      { id: "reducing-union", name: "Reducing Union", image: "/images/products/sub/reducing-union.jpg" },
      { id: "bulkhead-union", name: "Bulkhead Union", image: "/images/products/sub/bulkhead-union.jpg" },
      { id: "male-connector", name: "Male Connector", image: "/images/products/sub/male-connector.jpg" },
      { id: "female-connector", name: "Female Connector", image: "/images/products/sub/female-connector.jpg" },
      { id: "male-adaptor", name: "Male Adaptor", image: "/images/products/sub/male-adaptor.jpg" },
    ],
  },
  // ── 21. SS TC Fittings & Valves ───
  {
    id: "ss-tc-fittings-valves",
    slug: "ss-tc-fittings-valves",
    name: "SS TC Fittings & Valves",
    shortName: "TC Fittings",
    description:
      "Stainless steel tri-clamp (TC) fittings and valves for sanitary, dairy, pharmaceutical, and food processing industries.",
    detailedDescription: "We offer a comprehensive range of stainless steel tri-clamp (TC) fittings and valves for hygienic and sanitary applications. Including butterfly valves, ball valves, diaphragm valves, NRV valves, and side glass assemblies in SS 304 and SS 316.",
    image: "/images/products/ss-tc-fittings-valves.jpg",
    specifications: [
      {
        label: "Material",
        value: "SS 304, SS 316, SS 316L",
      },
      {
        label: "Total Products",
        value: "15 types of TC fittings & valves",
      },
      {
        label: "Application",
        value: "Sanitary, dairy, pharmaceutical, food processing industries",
      },
    ],
    subProducts: [
      { id: "three-way-valve", name: "Three Way Valve", image: "/images/products/sub/three-way-valve.jpg" },
      { id: "two-way-valve", name: "Two Way Valve", image: "/images/products/sub/two-way-valve.png" },
      { id: "dairy-tanker-valve", name: "Dairy Tanker Valve", image: "/images/products/sub/dairy-tanker-valve.jpg" },
      { id: "butterfly-valve-with-union", name: "Butterfly Valve with Union", image: "/images/products/sub/butterfly-valve-with-union.png" },
      { id: "diaphragm-valve", name: "Diaphragm Valve", image: "/images/products/sub/diaphragm-valve.png" },
      { id: "tc-end-ball-valve", name: "TC End Ball Valve", image: "/images/products/sub/tc-end-ball-valve.png" },
      { id: "side-glass-with-union", name: "Side Glass with Union", image: "/images/products/sub/side-glass-with-union.jpg" },
      { id: "tc-end-nrv", name: "TC End NRV", image: "/images/products/sub/tc-end-nrv.png" },
      { id: "in-line-filter-with-union", name: "In Line Filter with Union", image: "/images/products/sub/in-line-filter-with-union.png" },
      { id: "butterfly-valve-sandwich-type", name: "Butterfly Valve Sandwich Type", image: "/images/products/sub/butterfly-valve-sandwich-type.png" },
      { id: "zero-dead-valve", name: "Zero Dead Valve", image: "/images/products/sub/zero-dead-valve.png" },
      { id: "sms-ball-valve", name: "SMS Ball Valve", image: "/images/products/sub/sms-ball-valve.png" },
      { id: "float-valve-imported", name: "Float Valve Imported", image: "/images/products/sub/float-valve-imported.png" },
      { id: "micro-valve-with-union", name: "Micro Valve with Union", image: "/images/products/sub/micro-valve-with-union.jpg" },
    ],
  },
  // ── 22. Clamps & Accessories ───
  {
    id: "clamps-accessories",
    slug: "clamps-accessories",
    name: "Clamps & Accessories",
    shortName: "Clamps",
    description:
      "TC clamps, ferrule blinds, gaskets, and pipe holders for hygienic and industrial piping systems.",
    detailedDescription: "Our clamps and accessories range includes TC clamps, high pressure clamps, 3-pin clamps, ferrule blinds, TC ferrules, gaskets, union rings, dairy clamps, and pipe holders. Available in SS 304 and SS 316 grades for food processing, dairy, pharmaceutical, and brewing industries.",
    image: "/images/products/clamps-accessories.jpg",
    specifications: [
      {
        label: "Products",
        value: "TC Clamp, High Pressure Clamp, 3 Pin Clamp, Ferrule Blind, TC Ferrule, TC Clamp Full Set, TC Clamp Indian Set, Dairy Clamp with Rubber, Dairy Pipe Holder, Dairy Pipe Holder Imported, Dairy Clamp with Stand, Union Ring, TC Gasket, Butterfly Gasket",
      },
    ],
    subProducts: [
      { id: "tc-clamp", name: "TC Clamp", image: "/images/products/sub/tc-clamp.jpg" },
      { id: "high-pressure-clamp", name: "High Pressure Clamp", image: "/images/products/sub/high-pressure-clamp.jpg" },
      { id: "3-pin-clamp", name: "3 Pin Clamp", image: "/images/products/sub/3-pin-clamp.jpg" },
      { id: "ferrule-blind", name: "Ferrule Blind", image: "/images/products/sub/ferrule-blind.jpg" },
      { id: "tc-ferrule", name: "TC Ferrule", image: "/images/products/sub/tc-ferrule.jpg" },
      { id: "tc-clamp-full-set", name: "TC Clamp Full Set", image: "/images/products/sub/tc-clamp-full-set.jpg" },
      { id: "tc-clamp-indian-set", name: "TC Clamp Indian Set", image: "/images/products/sub/tc-clamp-indian-set.jpg" },
      { id: "dairy-clamp-with-rubber", name: "Dairy Clamp with Rubber", image: "/images/products/sub/dairy-clamp-with-rubber.jpg" },
      { id: "dairy-pipe-holder", name: "Dairy Pipe Holder", image: "/images/products/sub/dairy-pipe-holder.jpg" },
      { id: "dairy-pipe-holder-imported", name: "Dairy Pipe Holder Imported", image: "/images/products/sub/dairy-pipe-holder-imported.webp" },
      { id: "dairy-clamp-with-stand", name: "Dairy Clamp with Stand", image: "/images/products/sub/dairy-clamp-with-stand.jpg" },
      { id: "union-ring", name: "Union Ring", image: "/images/products/sub/union-ring.jpg" },
      { id: "tc-gasket", name: "TC Gasket", image: "/images/products/sub/tc-gasket.jpg" },
      { id: "butterfly-gasket", name: "Butterfly Gasket", image: "/images/products/sub/butterfly-gasket.jpg" },
    ],
  },
  // ── 23. TC Bends & Reducers ───
  {
    id: "tc-bends-reducers",
    slug: "tc-bends-reducers",
    name: "TC Bends & Reducers",
    shortName: "TC Bends",
    description:
      "Tri-clamp bends, tees, reducers, and crosses for sanitary piping in food, dairy, and pharmaceutical applications.",
    detailedDescription: "We supply TC bends and reducers including 90 degree bends, 45 degree bends, tees, crosses, Y-bends, U-bends, and reducers with tri-clamp connections. Manufactured from SS 304/316 with mirror-polished interior surfaces for CIP-compatible sanitary piping systems.",
    image: "/images/products/tc-bends-reducers.jpg",
    specifications: [
      {
        label: "Products",
        value: "90 deg Bend Plain, TC Bend 90 deg, Tee Plain, TC Tee, Cross Tee Plain, SS Y Bend Plain, Reducer, 45 deg Bend Plain, TC Y-Bend, TC 45 deg Bend, TC U Bend, TC Reducer, TC Cross, TC Y-Loop",
      },
    ],
    subProducts: [
      { id: "90-deg-bend-plain", name: "90° Bend Plain", image: "/images/products/sub/90-deg-bend-plain.jpg" },
      { id: "tc-bend-90", name: "TC Bend 90°", image: "/images/products/sub/tc-bend-90.jpg" },
      { id: "tee-plain", name: "Tee Plain", image: "/images/products/sub/tee-plain.jpg" },
      { id: "tc-tee", name: "TC Tee", image: "/images/products/sub/tc-tee.jpg" },
      { id: "cross-tee-plain", name: "Cross Tee Plain", image: "/images/products/sub/cross-tee-plain.jpg" },
      { id: "ss-y-bend-plain", name: "SS Y Bend Plain", image: "/images/products/sub/ss-y-bend-plain.jpg" },
      { id: "reducer", name: "Reducer", image: "/images/products/sub/reducer.jpg" },
      { id: "45-deg-bend-plain", name: "45° Bend Plain", image: "/images/products/sub/45-deg-bend-plain.jpg" },
      { id: "tc-y-bend", name: "TC Y-Bend", image: "/images/products/sub/tc-y-bend.jpg" },
      { id: "tc-45-deg-bend", name: "TC 45° Bend", image: "/images/products/sub/tc-45-deg-bend.jpg" },
      { id: "tc-u-bend", name: "TC U Bend", image: "/images/products/sub/tc-u-bend.jpg" },
      { id: "tc-reducer", name: "TC Reducer", image: "/images/products/sub/tc-reducer.jpg" },
      { id: "tc-cross", name: "TC Cross", image: "/images/products/sub/tc-cross.jpg" },
      { id: "tc-y-loop", name: "TC Y-Loop", image: "/images/products/sub/tc-y-loop.jpg" },
    ],
  },
  // ── 24. SMS Unions & Fittings ───
  {
    id: "sms-unions-fittings",
    slug: "sms-unions-fittings",
    name: "SMS Unions & Fittings",
    shortName: "SMS Unions",
    description:
      "SMS standard unions, fittings, sight glasses, and sampling valves for hygienic and process piping.",
    detailedDescription: "Our SMS unions and fittings range includes C-spanners, welded unions, SMS unions, DIN unions, side view glasses, blind nuts, tees, bends, and liner parts. Manufactured from SS 304/316 for dairy, food processing, and pharmaceutical piping.",
    image: "/images/products/sms-unions-fittings.jpg",
    specifications: [
      {
        label: "Products",
        value: "C-Spanner, Welded Union, SMS Union, DIN Union, Side View Glass, Blind Nut, Side View Glass with Wiper, SMS Tee, SMS Bend, SMS Liner/Male Part, Sampling Valve",
      },
    ],
    subProducts: [
      { id: "c-spanner", name: "C-Spanner", image: "/images/products/sub/c-spanner.jpg" },
      { id: "welded-union", name: "Welded Union", image: "/images/products/sub/welded-union.jpg" },
      { id: "sms-union", name: "SMS Union", image: "/images/products/sub/sms-union.jpg" },
      { id: "din-union", name: "DIN Union", image: "/images/products/sub/din-union.jpg" },
      { id: "side-view-glass", name: "Side View Glass", image: "/images/products/sub/side-view-glass.jpg" },
      { id: "blind-nut", name: "Blind Nut", image: "/images/products/sub/blind-nut.jpg" },
      { id: "side-view-glass-with-wiper", name: "Side View Glass with Wiper", image: "/images/products/sub/side-view-glass-with-wiper.jpg" },
      { id: "sms-tee", name: "SMS Tee", image: "/images/products/sub/sms-tee.jpg" },
      { id: "sms-bend", name: "SMS Bend", image: "/images/products/sub/sms-bend.jpg" },
      { id: "sms-liner-male-part", name: "SMS Liner / Male Part", image: "/images/products/sub/sms-liner-male-part.jpg" },
      { id: "sampling-valve", name: "Sampling Valve", image: "/images/products/sub/sampling-valve.jpg" },
    ],
  },
  // ── 25. Commercial Railings & Grating ───
  {
    id: "commercial-railings-grating",
    slug: "commercial-railings-grating",
    name: "Commercial Railings & Grating",
    shortName: "Railings & Grating",
    description:
      "The Gold Standard in Stainless Steel Grating Manufacturing. A-Grade SS304/316L sourcing with Mill Test Certificates, automated pressure welding, and superior surface treatment.",
    detailedDescription: "The Gold Standard in Stainless Steel Grating Manufacturing. A-Grade SS304/316L Sourcing: We source only from top-tier mills. Every shipment includes a Mill Test Certificate (MTC) to prove chemical purity. Automated Pressure Welding: As specialized stainless steel grating manufacturers, we use advanced fusion technology for clean, high-strength joints without carbon contamination. Superior Surface Treatment: From electrolytic polishing to sandblasting, our finishing ensures maximum hygiene and aesthetics for food-grade and architectural projects.",
    image: "/images/products/ss-grating.jpg",
    specifications: [
      {
        label: "Material Grades",
        value: "SS 304, SS 304L, SS 316, SS 316L — A-Grade sourcing with Mill Test Certificate (MTC)",
      },
      {
        label: "Grating Types",
        value: "Pressure Welded Grating, Heavy Duty Grating, Close Mesh Grating, Linear Drainage Grating, Architectural Grating",
      },
      {
        label: "Bearing Bar Sizes",
        value: "20x3mm to 65x5mm | Pitch: 30mm, 34.3mm, 40mm | Cross Bar: 5mm, 6mm Twisted Square",
      },
      {
        label: "Surface Finish",
        value: "Electrolytic Polishing, Sandblasting, Pickling & Passivation, Mirror Finish, Satin Finish",
      },
      {
        label: "Welding Process",
        value: "Automated Pressure Welding — Advanced fusion technology for carbon-free, high-strength joints",
      },
      {
        label: "Applications",
        value: "Food & Beverage Plants, Chemical Processing, Pharmaceutical Facilities, Drainage Systems, Walkways & Platforms, Architectural Projects",
      },
      {
        label: "Standards",
        value: "IS 437, ASTM A1 / A36, AS 1657, BS 4592, DIN 24537",
      },
    ],
    subProducts: [
      { id: "ss-industrial-grating", name: "Industrial Floor Grating", image: "/images/products/sub/ss-grating-industrial.jpg" },
      { id: "ss-drainage-grating", name: "Drainage Channel Grating", image: "/images/products/sub/ss-grating-drainage.jpg" },
      { id: "ss-walkway-grating", name: "Walkway & Platform Grating", image: "/images/products/sub/ss-grating-walkway.jpg" },
      { id: "ss-architectural-grating", name: "Architectural Grating", image: "/images/products/sub/ss-grating-architectural.jpg" },
      { id: "ss-linear-grating", name: "Linear Drain Grating", image: "/images/products/sub/ss-grating-linear.jpg" },
    ],
  },
  // ── 26. TMT Bars ───
  {
    id: "tmt-bars",
    slug: "tmt-bars",
    name: "TMT Bars",
    shortName: "TMT",
    description:
      "High-strength TMT (Thermo Mechanically Treated) bars in various grades for construction and structural applications.",
    detailedDescription: "Our TMT (Thermo-Mechanically Treated) bars are available in carbon steel grades Fe-415, 415D, 500, 500D, 550, 550D, and 600. These high-strength reinforcement bars are used in concrete construction for buildings, bridges, highways, dams, and infrastructure projects.",
    image: "/images/products/tmt-bars.jpg",
    specifications: [
      {
        label: "Carbon Steel",
        value: "Fe-415, 415D, 500, 500D, 550, 550D, 600",
      },
      { label: "Size", value: "As per Requirement" },
      { label: "Length", value: "As per Requirement" },
    ],
  },
  // ── 27. Self Tapping Screw ───
  {
    id: "self-tapping-screw",
    slug: "self-tapping-screw",
    name: "Self Tapping Screw",
    shortName: "Screws",
    description:
      "Self-tapping screws in galvanised, mild steel, and stainless steel for roofing and purlin applications.",
    detailedDescription: "Our self-tapping screws are available in galvanized, mild steel, and stainless steel materials. Manufactured with precision threading for direct installation into pre-drilled holes. Thicknesses from 1.6mm to 6.0mm, widely used in roofing, cladding, building construction, and sheet metal work.",
    image: "/images/products/self-tapping-screw.png",
    specifications: [
      {
        label: "Material",
        value: "Galvanised / Mild Steel (MS) / Stainless Steel",
      },
      {
        label: "Application",
        value: "Purlins (below roof, supported by building walls/rafters)",
      },
      { label: "Thickness", value: "1.6mm to 6.0mm" },
    ],
  },
  // ── 28. Spray Balls & Cleaning ───
  {
    id: "spray-balls-cleaning",
    slug: "spray-balls-cleaning",
    name: "Spray Balls & Cleaning",
    shortName: "Spray Balls",
    description:
      "Spray balls and CIP (Clean-in-Place) equipment for tank and vessel cleaning in food, dairy, and pharma industries.",
    detailedDescription: "Our CIP spray balls and cleaning equipment are designed for clean-in-place systems in food, beverage, dairy, and pharmaceutical processing. Available in fixed and rotating types with BSP, TC, and pin-type connections.",
    image: "/images/products/sub/spray-ball-tc-end.jpg",
    specifications: [
      {
        label: "Products",
        value: "Indian Spray Ball Fix, Spray Ball BSP, Spray Ball TC End, Pin Type Spray Ball, SMS/TC Cleaning Ball, Pin Type Imported Spray Ball",
      },
    ],
    subProducts: [
      { id: "indian-spray-ball-fix", name: "Indian Spray Ball Fix", image: "/images/products/sub/indian-spray-ball-fix.jpg" },
      { id: "spray-ball-bsp", name: "Spray Ball BSP", image: "/images/products/sub/spray-ball-bsp.jpg" },
      { id: "spray-ball-tc-end", name: "Spray Ball TC End", image: "/images/products/sub/spray-ball-tc-end.jpg" },
      { id: "pin-type-spray-ball", name: "Pin Type Spray Ball (Local & Imported)", image: "/images/products/sub/pin-type-spray-ball.jpg" },
      { id: "sms-tc-cleaning-ball", name: "SMS/TC Cleaning Ball", image: "/images/products/sub/sms-tc-cleaning-ball.jpg" },
    ],
  },
  // ── 29. General Industrial Valves ───
  {
    id: "general-industrial-valves",
    slug: "general-industrial-valves",
    name: "General Industrial Valves",
    shortName: "Ind. Valves",
    description:
      "Broad range of industrial valves including ball valves, gate valves, globe valves, check valves, strainers, and flexible hose pipes.",
    detailedDescription: "We stock a wide range of general industrial valves including ball valves, gate valves, globe valves, check valves, Y-type strainers, NRV valves, and disc check valves. Available in BSP, flanged, and screwed end connections in stainless steel, brass, and cast iron materials.",
    image: "/images/products/general-industrial-valves.jpg",
    specifications: [
      {
        label: "Products",
        value: "BSP Ball Valve Bar Stock, Butterfly Handle Ball Valve, Three Way Valve, Flange Type Ball Valve, Gate Valve, Globe Valve, 2 PC Ball Valve, Three PC Ball Valve, 3 PC T.C. Ball Valve, Y-Type Strainer, NRV Horizontal, NRV Vertical, Globe Valve, Disc Check Valve, Wafer Check Valve, Butterfly Valve, Flexible Hose Pipe",
      },
    ],
    subProducts: [
      { id: "three-way-valve-general", name: "Three Way Valve", image: "/images/products/sub/three-way-valve-general.jpg" },
      { id: "flange-type-ball-valve", name: "Flange Type Ball Valve", image: "/images/products/sub/flange-type-ball-valve.jpg" },
      { id: "gate-valve", name: "Gate Valve", image: "/images/products/valves.jpg" },
      { id: "globe-valve", name: "Globe Valve", image: "/images/products/sub/globe-valve.jpg" },
      { id: "2-pc-ball-valve", name: "2 PC Ball Valve", image: "/images/products/sub/2-pc-ball-valve.jpg" },
      { id: "three-pc-ball-valve", name: "Three PC Ball Valve", image: "/images/products/sub/three-pc-ball-valve.jpg" },
      { id: "3-pc-tc-ball-valve", name: "3 PC T.C. Ball Valve", image: "/images/products/sub/3-pc-tc-ball-valve.png" },
      { id: "y-type-strainer", name: "Y-Type Strainer", image: "/images/products/sub/y-type-strainer.jpg" },
      { id: "nrv-horizontal", name: "NRV Horizontal", image: "/images/products/sub/nrv-horizontal.jpg" },
      { id: "nrv-vertical", name: "NRV Vertical", image: "/images/products/sub/nrv-vertical.jpg" },
      { id: "disc-check-valve", name: "Disc Check Valve", image: "/images/products/sub/disc-check-valve.jpg" },
      { id: "wafer-check-valve", name: "Wafer Check Valve", image: "/images/products/sub/wafer-check-valve-gen.jpg" },
      { id: "butterfly-valve-general", name: "Butterfly Valve", image: "/images/products/sub/butterfly-valve-general.jpg" },
    ],
  },
  // ── 30. Other Industrial Products ───
  {
    id: "other-industrial-products",
    slug: "other-industrial-products",
    name: "Other Industrial Products",
    shortName: "Others",
    description:
      "Perforated sheets, wire mesh, wire rope, SS chains, chequered plates, rivets, bearings, and decorative sheets.",
    detailedDescription: "We supply a diverse range of industrial products including perforated sheets, wire mesh, wire rope, stainless steel chains, chequered plates, rivets, bearings, and aluminium chequered plates for various industrial applications.",
    image: "/images/products/other-industrial-products.jpg",
    specifications: [
      {
        label: "Material",
        value: "Stainless Steel, Mild Steel, Aluminium, Galvanised",
      },
      {
        label: "Total Products",
        value: "9 types of industrial products",
      },
      {
        label: "Application",
        value: "Filtration, fencing, architectural, decorative, structural, general industrial use",
      },
    ],
    subProducts: [
      { id: "perforated-sheet", name: "All Type of Perforated Sheet", image: "/images/products/sub/perforated-sheet-types.jpg" },
      { id: "perforated-sheet-rolls", name: "Perforated Sheet Rolls", image: "/images/products/sub/perforated-sheet-rolls.jpg" },
      { id: "wire-mesh", name: "All Type of Wire Mesh", image: "/images/products/sub/wire-mesh.jpg" },
      { id: "wire-rope", name: "Wire Rope", image: "/images/products/sub/wire-rope.jpg" },
      { id: "ss-chain", name: "SS Chain", image: "/images/products/sub/ss-chain.jpg" },
      { id: "ss-designing-colouring-sheet", name: "All Type of SS Designing & Colouring Sheet", image: "/images/products/sub/ss-designing-colouring-sheet.jpg" },
      { id: "ss-chequered-plate", name: "SS Chequered Plate", image: "/images/products/sub/ss-chequered-plate.jpg" },
      { id: "aluminium-chequered-plate", name: "Aluminium Chequered Plate", image: "/images/products/sub/aluminium-chequered-plate.jpg" },
      { id: "rivets", name: "Rivets", image: "/images/products/sub/rivets.jpg" },
      { id: "bearing", name: "Bearing", image: "/images/products/sub/bearing.jpg" },
    ],
  },
  // ── 31. Industrial Construction Products ───
  {
    id: "industrial-construction-products",
    slug: "industrial-construction-products",
    name: "Industrial Construction Products",
    shortName: "Construction",
    description:
      "Pneumatic fittings, actuators, water meters, flow meters, bolt cutters, pliers, and other construction tools.",
    detailedDescription: "Our industrial construction products include pneumatic and brass fittings, electric and pneumatic actuator operated valves, water meters, electromagnetic flow meters, and heavy-duty tools. These products serve industrial construction, automation, and maintenance applications.",
    image: "/images/products/industrial-construction-products.jpg",
    specifications: [
      {
        label: "Material",
        value: "Brass, Stainless Steel, Cast Iron, Mild Steel",
      },
      {
        label: "Total Products",
        value: "7 types of construction & instrumentation products",
      },
      {
        label: "Application",
        value: "Industrial construction, water management, piping automation, maintenance",
      },
    ],
    subProducts: [
      { id: "pneumatic-brass-fittings", name: "Pneumatic / Brass Fittings", image: "/images/products/sub/pneumatic-brass-fittings.jpg" },
      { id: "pneumatic-electric-actuator-valves", name: "Pneumatic & Electric Actuator Operate Valves", image: "/images/products/sub/pneumatic-electric-actuator-valves.jpg" },
      { id: "water-meter", name: "Water Meter", image: "/images/products/sub/water-meter.jpg" },
      { id: "magnetic-dry-water-meter", name: "Magnetic Dry Water Confirming For Normal Water", image: "/images/products/sub/magnetic-dry-water-meter.jpg" },
      { id: "electromagnetic-flow-metre", name: "Electromagnetic Flow Metre", image: "/images/products/sub/electromagnetic-flow-metre.jpg" },
      { id: "heavy-duty-bolt-cutters", name: "Heavy Duty Bolt Cutters", image: "/images/products/sub/heavy-duty-bolt-cutters.jpg" },
      { id: "vise-grip-pliers", name: "Vise Grip Pliers", image: "/images/products/sub/vise-grip-pliers.jpg" },
      { id: "twist-tools", name: "Twist Tools", image: "/images/products/sub/twist-tools.jpg" },
    ],
  },
  // ── 32. Gaskets & Packing ───
  {
    id: "gaskets",
    slug: "gaskets",
    name: "Gaskets & Packing",
    shortName: "Gaskets",
    description:
      "Complete range of industrial gaskets and packing solutions — spiral wound, ring joint, metal jacketed, corrugated metal, camprofile, graphite, PTFE gaskets, and valve stem packing for all sealing applications.",
    detailedDescription: "We supply a complete range of industrial gaskets including spiral wound, ring joint, metal jacketed, corrugated metal, camprofile, graphite, and PTFE gaskets. Our gaskets meet ASME, EN, BS, DIN, and GOST standards with sizes from 15mm to 5000mm for all sealing applications.",
    image: "/images/products/gaskets.jpg",
    specifications: [
      {
        label: "Metallic & Semi-Metallic",
        value: "Spiral Wound Gaskets, Ring Joints, Metal Jacketed Gaskets, Corrugated Metal Gaskets, Camprofile (Grooved) Gaskets",
      },
      {
        label: "Non-Metallic",
        value: "Graphite Gaskets, PTFE Gaskets",
      },
      {
        label: "Industrial Packings",
        value: "Valve Stem Packing — Graphite braid packing with Inconel wire support",
      },
      {
        label: "Spiral Wound Sizes",
        value: "15mm to 3200mm (EN, ASME/ANSI, BS, DIN, GOST standards)",
      },
      {
        label: "Spiral Wound Fillers",
        value: "Expanded Graphite, PTFE, Ceramic, Mica",
      },
      {
        label: "Spiral Wound Metals",
        value: "Low Carbon Steel, SS 316L, SS 304, SS 321, Monel",
      },
      {
        label: "Metal Jacketed Shapes",
        value: "Profile S6 or S12, Carbon Steel, SS, Monel, Copper covers",
      },
      {
        label: "Metal Jacketed Dimension",
        value: "250mm to 3000mm",
      },
      {
        label: "Ring Joint Profiles",
        value: "R oval, R octagonal, RX, BX",
      },
      {
        label: "Ring Joint Metals",
        value: "Soft Iron, Low Carbon, SS range",
      },
      {
        label: "Ring Joint Pressure",
        value: "Up to 1500 bar, Temperature up to 1000°C",
      },
      {
        label: "Camprofile Shapes",
        value: "Parallel (m18l, m20l, m21lm) or Convex (m38l, m40l, m41lm)",
      },
      {
        label: "Camprofile Core Material",
        value: "Carbon Steel, SS 316L, SS 304, SS 321",
      },
      {
        label: "Camprofile Dimension",
        value: "250mm to 5000mm",
      },
      {
        label: "Packing Temp Range",
        value: "-200°C to 550°C, Pressure up to 30MPa",
      },
    ],
    subProducts: [
      { id: "spiral-wound-gasket", name: "Spiral Wound Gaskets", image: "/images/products/sub/spiral-wound-gasket.png" },
      { id: "metal-jacketed-gasket", name: "Metal Jacketed Gaskets", image: "/images/products/sub/metal-jacketed-gasket.png" },
      { id: "ring-joint-gasket", name: "Ring Joint Gaskets", image: "/images/products/sub/ring-joint-gasket.jpg" },
      { id: "corrugated-metal-gasket", name: "Corrugated Metal Gaskets", image: "/images/products/sub/corrugated-metal-gasket.jpg" },
      { id: "camprofile-gasket", name: "Camprofile (Grooved) Gaskets", image: "/images/products/sub/camprofile-gasket.jpg" },
      { id: "graphite-gasket", name: "Graphite Gaskets", image: "/images/products/sub/graphite-gasket.jpg" },
      { id: "ptfe-gasket", name: "PTFE Gaskets", image: "/images/products/sub/ptfe-gasket.jpg" },
      { id: "valve-stem-packing", name: "Valve Stem Packing", image: "/images/products/sub/valve-stem-packing.jpg" },
    ],
  },
  // ── 33. Exterior HPL Cladding (KENESSTA) ───
  {
    id: "exterior-hpl-cladding",
    slug: "exterior-hpl-cladding",
    name: "Exterior HPL Cladding",
    shortName: "HPL Cladding",
    titlePrefix: "KENESSTA",
    description:
      "Premium KENESSTA HPL Exterior cladding — UV resistant, weather proof high pressure laminate sheets in 13 natural wood-grain designs for facades, balconies, gates, ceilings, and elevations.",
    detailedDescription:
      "KENESSTA HPL Exterior is a premium collection of High Pressure Laminates (HPL) engineered for life-long beauty and elegance — the architects' first choice for exterior cladding. Sheets are available in 8ft x 4ft and 10ft x 4ft sizes (customized lengths on special request) in thicknesses from 3mm to 25mm, across 13 natural wood-grain designs (AI-611 to AI-623). Backed by a 30+ years trusted brand, KENESSTA HPL is 100% maintenance free, UV resistant, weather resistant, bacteria free, termite & fungus proof, and easy to install. Also available in FR (Fire Retardant) grade with a special core consisting of minimum 70% non-combustible minerals, tested to EN 438 standards.",
    image: "/images/products/kenessta-exterior-hpl.jpg?v=2",
    specifications: [
      {
        label: "Brand",
        value: "KENESSTA HPL Exterior — Premium Exterior Cladding",
      },
      {
        label: "Standard Sheet Size",
        value: "8ft x 4ft and 10ft x 4ft (customized length available on special request)",
      },
      { label: "Thickness", value: "3mm to 25mm" },
      {
        label: "Grades",
        value: "Standard Grade & FR (Fire Retardant) Grade — FR core with minimum 70% non-combustible minerals",
      },
      {
        label: "Designs",
        value: "13 natural wood-grain designs: AI-611 to AI-623",
      },
      {
        label: "Key Features",
        value: "Long Life Durability, 100% Maintenance Free, UV Resistant, Weather Resistant, Bacteria Free, Termite & Fungus Proof, Easy to Install, 30+ Years Trusted Brand",
      },
      {
        label: "Applications",
        value: "Balcony Cladding, Outdoor Cladding, Ceiling Cladding, Gate Elevation, Canopy Elevation, Pillars Elevation",
      },
      {
        label: "Fixing Method",
        value: "Aluminium section 25mm x 50mm x 1.6mm with aluminium angle cleat 19mm x 19mm x 2mm, rowel plug 25mm, powder-coated SS star-headed rivets, 3-6mm gap between panels",
      },
      {
        label: "Standards",
        value: "Tested as per EN 438 series | Fire Reaction Classification per EN 13501 | Formaldehyde Release Class E1",
      },
    ],
    specTables: [
      {
        title: "KENESSTA Exterior HPL — Technical Properties (as per EN 438-6)",
        headers: ["Property", "Test Method", "Unit", "Result"],
        rows: [
          ["Density", "EN ISO 1183", "g/cm³", "≥ 1.35"],
          ["Flexural Modulus", "EN ISO 178", "MPa", "≥ 9000"],
          ["Flexural Strength", "EN ISO 178", "MPa", "≥ 80"],
          ["Resistance to Impact (large diameter ball, T ≥ 6mm)", "EN 438-2.21", "mm (drop height)", "≥ 1800"],
          ["Resistance to Wet Conditions (appearance)", "EN 438-2.15", "Rating", "≥ 4"],
          ["Dimensional Stability at Elevated Temperature (T ≥ 5mm)", "EN 438-2.17", "%", "≤ 0.60"],
          ["Resistance to Climatic Shock (appearance)", "EN 438-2.19", "Rating", "≥ 4"],
          ["Resistance to Artificial Weathering (contrast)", "EN 438-2.29", "Grey scale rating", "≥ 3"],
          ["Fire Reaction Classification (T ≥ 10mm)", "EN 13501", "Rating", "B - s1, d0"],
          ["Release of Formaldehyde", "EN 438-7.4.11.1", "Class", "E1"],
        ],
      },
    ],
    subProducts: [
      { id: "kenessta-ai-611", name: "AI-611", image: "/images/products/sub/kenessta-ai-611.jpg" },
      { id: "kenessta-ai-612", name: "AI-612", image: "/images/products/sub/kenessta-ai-612.jpg" },
      { id: "kenessta-ai-613", name: "AI-613", image: "/images/products/sub/kenessta-ai-613.jpg" },
      { id: "kenessta-ai-614", name: "AI-614", image: "/images/products/sub/kenessta-ai-614.jpg" },
      { id: "kenessta-ai-615", name: "AI-615", image: "/images/products/sub/kenessta-ai-615.jpg" },
      { id: "kenessta-ai-616", name: "AI-616", image: "/images/products/sub/kenessta-ai-616.jpg" },
      { id: "kenessta-ai-617", name: "AI-617", image: "/images/products/sub/kenessta-ai-617.jpg" },
      { id: "kenessta-ai-618", name: "AI-618", image: "/images/products/sub/kenessta-ai-618.jpg" },
      { id: "kenessta-ai-619", name: "AI-619", image: "/images/products/sub/kenessta-ai-619.jpg" },
      { id: "kenessta-ai-620", name: "AI-620", image: "/images/products/sub/kenessta-ai-620.jpg" },
      { id: "kenessta-ai-621", name: "AI-621", image: "/images/products/sub/kenessta-ai-621.jpg" },
      { id: "kenessta-ai-622", name: "AI-622", image: "/images/products/sub/kenessta-ai-622.jpg" },
      { id: "kenessta-ai-623", name: "AI-623", image: "/images/products/sub/kenessta-ai-623.jpg" },
    ],
    downloads: [
      {
        label: "KENESSTA Exterior HPL Catalogue",
        fileUrl: "/kenessta-exterior-hpl-catalogue.pdf",
        fileSize: "2.0 MB",
        fileType: "PDF",
      },
      {
        label: "KENESSTA Sample Sequence",
        fileUrl: "/kenessta-sample-sequence.pdf",
        fileSize: "1.4 MB",
        fileType: "PDF",
      },
    ],
  },
];

// Helper: get category by slug
export function getCategoryBySlug(slug: string): ProductCategory | undefined {
  return PRODUCT_CATEGORIES.find((c) => c.slug === slug);
}

// Helper: get all slugs (for static params)
export function getAllCategorySlugs(): string[] {
  return PRODUCT_CATEGORIES.map((c) => c.slug);
}
