// ─── Blog Data ──────────────────────────────────────────────────────────────────

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  author: string;
  publishedAt: string;
  readTime: string;
  image: string;
  relatedProductSlugs: string[];
}

export const BLOG_CATEGORIES = [
  "All",
  "Guides",
  "Industry Insights",
  "Technical",
  "Product Knowledge",
] as const;

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "ss-grades-guide",
    slug: "stainless-steel-grades-guide",
    title: "Complete Guide to Stainless Steel Grades: 304 vs 316 vs 904L",
    excerpt:
      "Understanding the differences between common stainless steel grades is crucial for selecting the right material for your application. Learn about chemical composition, corrosion resistance, and ideal use cases.",
    content: `## Introduction

Stainless steel is one of the most versatile materials used across industries, from food processing to petrochemical plants. However, not all stainless steel is created equal. The grade you choose can significantly impact performance, longevity, and cost.

In this guide, we'll compare the most commonly used stainless steel grades — **SS 304**, **SS 316/316L**, and **SS 904L** — to help you make informed procurement decisions.

## SS 304: The Workhorse

**ASTM Designation:** A240 Type 304

SS 304 is the most widely used stainless steel grade, accounting for over 50% of all stainless steel production worldwide.

### Chemical Composition
- Chromium: 18-20%
- Nickel: 8-10.5%
- Carbon: ≤0.08%

### Key Properties
- Excellent corrosion resistance in atmospheric conditions
- Good formability and weldability
- Non-magnetic in annealed condition
- Temperature resistance up to 870°C

### Best Applications
- Food processing equipment
- Kitchen sinks and appliances
- Architectural trim and molding
- Chemical containers
- Heat exchangers

## SS 316/316L: The Chemical Warrior

**ASTM Designation:** A240 Type 316/316L

SS 316 adds molybdenum (2-3%) to the 304 composition, dramatically improving resistance to chloride corrosion and chemical attack.

### Chemical Composition
- Chromium: 16-18%
- Nickel: 10-14%
- Molybdenum: 2-3%
- Carbon: ≤0.08% (316), ≤0.03% (316L)

### Key Properties
- Superior resistance to chlorides and sulfuric acid
- Better creep resistance at elevated temperatures
- 316L variant offers better weldability (low carbon prevents sensitization)
- Pitting Resistance Equivalent (PRE): ~25

### Best Applications
- Marine environments
- Chemical processing
- Pharmaceutical equipment
- Food processing where chlorides are present
- Surgical instruments

## SS 904L: The Premium Choice

**ASTM Designation:** A240 Type 904L

SS 904L is a super austenitic stainless steel with very high levels of chromium, nickel, and molybdenum, plus copper addition.

### Chemical Composition
- Chromium: 19-23%
- Nickel: 23-28%
- Molybdenum: 4-5%
- Copper: 1-2%

### Key Properties
- Exceptional resistance to sulfuric acid
- Outstanding pitting and crevice corrosion resistance
- PRE > 36
- Resistant to stress corrosion cracking

### Best Applications
- Sulfuric acid processing
- Phosphoric acid production
- Oil and gas (sour service)
- Seawater cooling systems

## Comparison Table

| Property | SS 304 | SS 316L | SS 904L |
|----------|--------|---------|---------|
| Corrosion Resistance | Good | Very Good | Excellent |
| Chloride Resistance | Moderate | Good | Excellent |
| Acid Resistance | Moderate | Good | Exceptional |
| Weldability | Excellent | Excellent | Good |
| Cost | Low | Medium | High |
| PRE | ~19 | ~25 | >36 |

## How to Choose

1. **Budget-conscious, general use** → SS 304
2. **Marine or chemical exposure** → SS 316L
3. **Highly aggressive chemicals** → SS 904L

## Conclusion

Selecting the right stainless steel grade saves money in the long run by preventing premature failures and reducing maintenance. At Swastik Metal Industries, we stock all major grades and can provide material test certificates for every shipment.

**Need help choosing the right grade?** Contact our technical team for expert guidance.`,
    category: "Guides",
    tags: ["stainless steel", "SS 304", "SS 316", "SS 904L", "material selection"],
    author: "SMI Technical Team",
    publishedAt: "2025-08-15",
    readTime: "8 min read",
    image: "/images/products/sheet-plate.jpg",
    relatedProductSlugs: ["pipe-tubes", "sheet-plate", "flanges"],
  },
  {
    id: "pipe-fittings-guide",
    slug: "pipe-fittings-types-and-applications",
    title: "Types of Pipe Fittings: A Complete Guide for Engineers",
    excerpt:
      "From elbows to reducers, learn about every type of pipe fitting, their applications, and how to specify them correctly for your piping system.",
    content: `## Introduction

Pipe fittings are essential components in any piping system, allowing for changes in direction, branching, changes in pipe size, and connections to equipment. Understanding the different types of pipe fittings and their applications is critical for designing safe and efficient piping systems.

## Classification by Connection Type

### 1. Buttweld Fittings
Buttweld fittings are joined to the pipe by welding the fitting directly to the pipe end. They are used for larger pipe sizes and higher pressure applications.

**Common Types:**
- **Elbows** (45° and 90°) — Change of direction
- **Tees** (Equal and Reducing) — Branch connections
- **Reducers** (Concentric and Eccentric) — Size changes
- **Caps** — End closures
- **Crosses** — Four-way connections

**Standards:** ASTM A403 (SS), ASTM A234 (CS/AS)
**Sizes:** 1/2" to 48" NB

### 2. Socket Weld Fittings
Used for small-bore piping (typically up to 2" NB), socket weld fittings provide a smooth bore and good flow characteristics.

**Pressure Classes:** 3000#, 6000#, 9000#

### 3. Screwed (Threaded) Fittings
Screwed fittings connect using NPT or BSP threads. They're used for low-pressure applications where welding is impractical.

**Common Types:**
- Street elbows, Unions, Bushings, Couplings, Nipples

### 4. Ferrule (Compression) Fittings
Used primarily in instrumentation, ferrule fittings provide leak-free connections for small-bore tubing without welding.

**Common Sizes:** 1/8" to 1" OD tubing

## Choosing the Right Fitting

Consider these factors:
1. **Pipe size and wall thickness**
2. **Operating pressure and temperature**
3. **Material compatibility**
4. **Connection method available on-site**
5. **Code requirements (ASME B31.1, B31.3)**

## Conclusion

Proper fitting selection ensures system integrity, safety, and longevity. Swastik Metal Industries stocks a comprehensive range of pipe fittings in all connection types, materials, and sizes.`,
    category: "Technical",
    tags: ["pipe fittings", "buttweld", "socket weld fittings", "ferrule fittings", "piping design"],
    author: "SMI Technical Team",
    publishedAt: "2025-07-20",
    readTime: "6 min read",
    image: "/images/products/buttweld-fittings.jpg",
    relatedProductSlugs: ["buttweld-fittings", "socket-weld-fittings", "ferrule-fittings"],
  },
  {
    id: "flange-types",
    slug: "types-of-flanges-and-pressure-ratings",
    title: "Understanding Flange Types, Face Types & Pressure Ratings",
    excerpt:
      "A comprehensive overview of flange types (weldneck, slip-on, blind), face types (RF, FF, RTJ), and ASME pressure ratings from 150# to 2500#.",
    content: `## What is a Flange?

A flange is a protruding rim or collar used to connect pipes, valves, and equipment in a piping system. Flanges allow easy assembly, disassembly, and maintenance.

## Flange Types

### 1. Weldneck Flange (WNRF)
The most popular flange type for high-pressure, high-temperature applications. The long tapered hub provides stress distribution.

### 2. Slip-On Flange (SORF)
Slides over the pipe end and is fillet-welded on both sides. Cost-effective for low-pressure applications.

### 3. Blind Flange (BL)
Used to close the end of a piping system or vessel opening. Must withstand full system pressure.

### 4. Socket Weld Flange (SWRF)
The pipe inserts into the socket before welding. Used for small-bore, high-pressure applications.

### 5. Lap Joint Flange
Used with a stub end for applications requiring frequent dismantling. The flange itself is not in contact with the media.

### 6. Threaded Flange
Connected via NPT threads. Used for low-pressure, non-critical applications where welding is not feasible.

## Face Types

| Face Type | Abbreviation | Application |
|-----------|-------------|-------------|
| Raised Face | RF | Most common, general use |
| Flat Face | FF | Cast iron flanges, low pressure |
| Ring Type Joint | RTJ | High pressure, high temperature |
| Male & Female | M&F | Special alignment requirements |

## Pressure Ratings (ASME B16.5)

Flanges are rated by pressure class:
- **150#** — Up to 285 psi at 100°F
- **300#** — Up to 740 psi at 100°F
- **600#** — Up to 1480 psi at 100°F
- **900#** — Up to 2220 psi at 100°F
- **1500#** — Up to 3705 psi at 100°F
- **2500#** — Up to 6170 psi at 100°F

## Material Standards

- **Stainless Steel:** ASTM A182 (F304, F316, F304L, F316L)
- **Carbon Steel:** ASTM A105
- **Alloy Steel:** ASTM A182 (F11, F22, F91)

## Conclusion

Understanding flange types and ratings is essential for safe piping design. Swastik Metal Industries supplies all flange types in sizes from 1/2" to 60" across all pressure ratings.`,
    category: "Product Knowledge",
    tags: ["flanges", "pressure ratings", "ASME", "piping"],
    author: "SMI Technical Team",
    publishedAt: "2025-06-10",
    readTime: "7 min read",
    image: "/images/products/flanges.jpg",
    relatedProductSlugs: ["flanges"],
  },
  {
    id: "valve-selection",
    slug: "how-to-select-right-industrial-valve",
    title: "How to Select the Right Industrial Valve for Your Application",
    excerpt:
      "Ball valves, gate valves, globe valves, check valves — learn which valve type suits your flow control needs and operating conditions.",
    content: `## Introduction

Valves are critical components that control the flow, pressure, and direction of fluids in piping systems. Choosing the wrong valve can lead to leaks, premature failure, and safety hazards.

## Common Valve Types

### Ball Valve
**Best for:** On/off service, quick shut-off
- Quarter-turn operation
- Tight shut-off with minimal pressure drop
- Available in full bore and reduced bore

### Gate Valve
**Best for:** Isolation service (fully open or fully closed)
- Low pressure drop when fully open
- Not suitable for throttling
- Rising stem indicates valve position

### Globe Valve
**Best for:** Flow regulation and throttling
- Linear flow characteristics
- Higher pressure drop than gate valves
- Excellent for precise flow control

### Check Valve
**Best for:** Preventing backflow
- Automatic operation (no handle needed)
- Types: Swing, Lift, Dual-plate, Tilting disc
- Essential for pump discharge lines

### Butterfly Valve
**Best for:** Large-diameter, low-pressure applications
- Compact and lightweight
- Quarter-turn operation
- Lower cost than gate valves in large sizes

## Selection Criteria

1. **Function:** Isolation, regulation, or non-return?
2. **Media:** Water, steam, chemicals, slurry?
3. **Pressure & Temperature:** Match valve rating to system conditions
4. **Size:** Based on pipe size and flow requirements
5. **Material:** Carbon steel, stainless steel, or exotic alloys
6. **End Connection:** Flanged, screwed, buttweld, or wafer

## Conclusion

Selecting the right valve saves time, money, and prevents costly failures. Swastik Metal Industries stocks a wide range of industrial valves from 1/4" to 60" in all materials and pressure classes.`,
    category: "Guides",
    tags: ["valves", "ball valve", "gate valve", "flow control", "industrial valve"],
    author: "SMI Technical Team",
    publishedAt: "2025-05-05",
    readTime: "5 min read",
    image: "/images/products/valves.jpg",
    relatedProductSlugs: ["valves"],
  },
  {
    id: "metal-industry-trends",
    slug: "stainless-steel-industry-trends-india-2025",
    title: "Stainless Steel Industry Trends in India: 2025 Outlook",
    excerpt:
      "India's stainless steel market is booming. Explore the key trends, growth drivers, and opportunities shaping the industry in 2025 and beyond.",
    content: `## India's Growing Stainless Steel Market

India is the world's second-largest producer of stainless steel, with production capacity exceeding 5 million tonnes annually. The industry continues to grow driven by infrastructure development, industrialization, and increasing domestic consumption.

## Key Trends for 2025

### 1. Infrastructure Push
The Indian government's continued investment in infrastructure — highways, railways, smart cities, and airports — is driving unprecedented demand for structural steel and piping materials.

### 2. Green Energy Transition
Solar farms, wind energy installations, and hydrogen fuel infrastructure require specialized stainless steel grades and piping solutions, creating new market segments.

### 3. Make in India Manufacturing
Import substitution policies are encouraging domestic manufacturing of industrial equipment, increasing demand for locally sourced raw materials.

### 4. Premiumization
End-users are increasingly choosing higher-grade materials (316L over 304, duplex over austenitic) for longer service life and reduced maintenance costs.

### 5. Digital Procurement
B2B digital platforms and e-commerce are transforming how industrial buyers source metals, with a focus on transparency, traceability, and speed.

## Market Opportunities

- **Water & Wastewater:** ₹6 lakh crore investment in Jal Jeevan Mission
- **Pharmaceuticals:** India as the "pharmacy of the world" drives GMP-grade material demand
- **Oil & Gas:** City gas distribution networks across 600+ cities
- **Food Processing:** PLI scheme for food processing infrastructure

## Conclusion

The Indian stainless steel industry is at an inflection point. Companies that combine quality products with digital-first customer experiences will lead the next decade of growth.`,
    category: "Industry Insights",
    tags: ["industry trends", "stainless steel market", "India", "2025", "infrastructure"],
    author: "SMI Technical Team",
    publishedAt: "2025-03-15",
    readTime: "5 min read",
    image: "/images/products/pipe-tubes.jpg",
    relatedProductSlugs: ["pipe-tubes", "sheet-plate", "flanges"],
  },
];

export const BLOG_SLUGS = BLOG_POSTS.map((p) => p.slug);
