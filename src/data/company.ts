// ─── Company Data ──────────────────────────────────────────────────────────────
// Centralized company information used across all pages

export const COMPANY = {
  name: "Swastik Metal Industries",
  shortName: "SMI",
  tagline: "Premium Metal Stockists & Suppliers",
  established: 2018,
  founder: "Mr. Ravi Patel",
  founderExperience: "40+ years",
  description:
    "Premier stockist, distributor, and exporter of high-grade stainless steel and exotic alloys. Under the visionary leadership of Mr. Ravi Patel with 40+ years of industry expertise. ISO 9001:2015 certified.",
  website: "https://www.swastikmetalindustries.com",
  email: "Sales@swastikmetalindustries.com",
  emailDomestic: "Swastikmetal2018@gmail.com",
  emailExport: "Sales@swastikmetalindustries.com",
  phones: ["+91 81256 41798", "+91 76660 05007"],
  phoneDomestic: "+91 81256 41798",
  phoneExport: "+91 76660 05007",
  whatsapp: "+917666005007",
  workingHours: "Mon – Sat, 9:00 AM – 7:00 PM",
  social: {
    linkedin: "#",
    facebook: "https://www.facebook.com/share/1AXE43jhgz/",
    instagram: "https://www.instagram.com/swastik.metal2018?igsh=MXZpMXlocWdhc2Q5aw==",
    twitter: "#",
  },
  addresses: {
    head: {
      label: "Head Office",
      line1: "No. 65/7, Patel Road, Ramnagar",
      line2: "Coimbatore – 641009",
      city: "Coimbatore",
      state: "Tamil Nadu",
      pincode: "641009",
    },
    branch: {
      label: "Branch Office",
      line1: "No. 69/70, Nava India Road, Avarampalayam",
      line2: "Coimbatore – 641006",
      city: "Coimbatore",
      state: "Tamil Nadu",
      pincode: "641006",
    },
    mumbai: {
      label: "Mumbai Branch (RPM Export)",
      line1: "Floor 1st, 5 Plot 39/41, Kamal Building, Bhandari Street 1st",
      line2: "Kumbharwada, Durgadevi Udyan, Girgaon, Mumbai – 400004",
      city: "Mumbai",
      state: "Maharashtra",
      pincode: "400004",
    },
  },
  directors: [
    { name: "Management Team", role: "Directors" },
  ],
  mission:
    "To be the most reliable metal supply partner in India, delivering premium-grade materials with unmatched consistency, competitive pricing, and customer-centric service.",
  vision:
    "To expand our global footprint while maintaining the craftsmanship and personal relationships that define Swastik Metal Industries.",
  values: [
    {
      title: "Quality First",
      description: "Every product undergoes rigorous multi-stage quality checks before dispatch.",
    },
    {
      title: "Customer Focus",
      description: "Tailor-made solutions with dedicated support for every project requirement.",
    },
    {
      title: "Reliability",
      description: "On-time delivery and consistent supply chain management nationwide.",
    },
    {
      title: "Integrity",
      description: "Transparent pricing, genuine materials, and honest business practices.",
    },
    {
      title: "Innovation",
      description: "Continuously expanding our product range and improving supply chain efficiency.",
    },
    {
      title: "Partnership",
      description: "Building long-term relationships through trust, support, and mutual growth.",
    },
  ],
  stats: {
    years: 9,
    products: 500,
    clients: 1000,
    states: 28,
    industries: 50,
    categories: 28,
  },
  milestones: [
    { year: 2017, title: "Founded", description: "Swastik Metal Industries established in Coimbatore with a vision to serve India's metal needs." },
    { year: 2018, title: "ISO Certification", description: "Achieved ISO 9001:2015 certification, establishing quality as our cornerstone." },
    { year: 2019, title: "Product Expansion", description: "Expanded product range to 200+ items covering all major metal categories." },
    { year: 2020, title: "Pan-India Reach", description: "Established distribution network serving clients across 15+ states." },
    { year: 2021, title: "Branch Office", description: "Opened second facility in Coimbatore to meet growing demand." },
    { year: 2022, title: "CE Certification", description: "Earned CE certification for European quality standards compliance." },
    { year: 2023, title: "500+ Products", description: "Product catalogue expanded to 500+ items across 28 categories." },
    { year: 2024, title: "1000+ Clients", description: "Crossed the milestone of serving over 1000 satisfied clients nationwide." },
    { year: 2025, title: "Digital Transformation", description: "Launched comprehensive digital platform for streamlined procurement." },
  ],
} as const;

export type CompanyData = typeof COMPANY;
