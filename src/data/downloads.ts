// ─── Downloads Data ──────────────────────────────────────────────────────────────

import { FileText, Download, Award, type LucideIcon } from "lucide-react";

export interface DownloadItem {
  id: string;
  title: string;
  description: string;
  category: "catalogue" | "spec-sheet" | "certificate";
  fileUrl: string;
  fileSize: string;
  fileType: string;
  icon: LucideIcon;
}

export const DOWNLOAD_CATEGORIES = [
  { id: "all", label: "All Downloads" },
  { id: "catalogue", label: "Catalogues" },
  { id: "spec-sheet", label: "Spec Sheets" },
  { id: "certificate", label: "Certificates" },
] as const;

export const DOWNLOADS: DownloadItem[] = [
  {
    id: "main-catalogue",
    title: "SMI Product Catalogue 2025",
    description:
      "Complete 24-page product catalogue covering all categories — Pipes, Sheets, Flanges, Fittings, Valves, and more with detailed specifications.",
    category: "catalogue",
    fileUrl: "/catlog.pdf",
    fileSize: "7.5 MB",
    fileType: "PDF",
    icon: FileText,
  },
  {
    id: "kenessta-catalogue",
    title: "Exterior HPL Catalogue",
    description:
      "Premium exterior HPL cladding catalogue — 13 wood-grain designs (AI-611 to AI-623), applications, dimensions, fixing methods, and FR grade details.",
    category: "catalogue",
    fileUrl: "/kenessta-exterior-hpl-catalogue.pdf",
    fileSize: "2.0 MB",
    fileType: "PDF",
    icon: FileText,
  },
  {
    id: "kenessta-sample-sequence",
    title: "Exterior HPL Design Sample Sequence",
    description:
      "Sample sequence book for the exterior HPL cladding range with high-resolution design swatches.",
    category: "catalogue",
    fileUrl: "/kenessta-sample-sequence.pdf",
    fileSize: "1.4 MB",
    fileType: "PDF",
    icon: FileText,
  },
  {
    id: "pipe-spec",
    title: "Pipe & Tubes Specification Sheet",
    description:
      "Detailed dimensions, schedule weights, and material grade specifications for our complete pipe and tube range.",
    category: "spec-sheet",
    fileUrl: "/catlog.pdf",
    fileSize: "2.1 MB",
    fileType: "PDF",
    icon: Download,
  },
  {
    id: "flange-spec",
    title: "Flange Dimensions & Pressure Ratings",
    description:
      "ASME B16.5 flange dimensions, bolt patterns, and pressure-temperature ratings for all flange types.",
    category: "spec-sheet",
    fileUrl: "/catlog.pdf",
    fileSize: "1.8 MB",
    fileType: "PDF",
    icon: Download,
  },
  {
    id: "iso-cert",
    title: "ISO 9001:2015 Certificate",
    description:
      "Our ISO 9001:2015 Quality Management System certificate from Quality Control Certification, UK.",
    category: "certificate",
    fileUrl: "/iso-9001-certificate.pdf",
    fileSize: "223 KB",
    fileType: "PDF",
    icon: Award,
  },
  {
    id: "msme-cert",
    title: "MSME / Udyam Registration Certificate",
    description:
      "Udyam Registration Certificate from the Ministry of Micro, Small and Medium Enterprises, Government of India.",
    category: "certificate",
    fileUrl: "/msme-certificate.pdf",
    fileSize: "427 KB",
    fileType: "PDF",
    icon: Award,
  },
  {
    id: "gst-cert",
    title: "GST Registration Certificate",
    description:
      "GST Registration Certificate (GSTIN: 33EQHPK5166A1Z3) for Swastik Metal Industries, Coimbatore.",
    category: "certificate",
    fileUrl: "/gst-certificate.pdf",
    fileSize: "179 KB",
    fileType: "PDF",
    icon: Award,
  },
  {
    id: "tan-cert",
    title: "TAN Allotment Letter",
    description:
      "Tax Deduction Account Number (TAN) allotment letter from the Income Tax Department, Government of India.",
    category: "certificate",
    fileUrl: "/tan-certificate.pdf",
    fileSize: "410 KB",
    fileType: "PDF",
    icon: Award,
  },
];
