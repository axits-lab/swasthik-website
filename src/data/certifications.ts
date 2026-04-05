// ─── Certifications Data ────────────────────────────────────────────────────────

import { ShieldCheck, FileText, FileCheck, Building2, type LucideIcon } from "lucide-react";

export interface Certification {
  id: string;
  name: string;
  shortName: string;
  icon: LucideIcon;
  description: string;
  details: string;
  issuedBy: string;
  image: string;
  downloadUrl: string;
}

export const CERTIFICATIONS: Certification[] = [
  {
    id: "iso-9001",
    name: "ISO 9001:2015",
    shortName: "ISO",
    icon: ShieldCheck,
    description:
      "International standard for Quality Management Systems, ensuring consistent quality in all processes from procurement to delivery.",
    details:
      "Our ISO 9001:2015 certification demonstrates our commitment to maintaining the highest quality management standards. Every process — from material sourcing and inspection to warehousing and dispatch — follows documented procedures with continuous improvement protocols. Certificate No: QMS/09732/0324.",
    issuedBy: "Quality Control Certification, UK",
    image: "/images/certifications/iso-9001.png",
    downloadUrl: "/iso-9001-certificate.pdf",
  },
  {
    id: "gst",
    name: "GST Registration",
    shortName: "GST",
    icon: FileText,
    description:
      "Goods and Services Tax registration certificate confirming compliance with India's unified tax framework.",
    details:
      "Our GST Registration (GSTIN: 33EQHPK5166A1Z3) confirms that Swastik Metal Industries is a registered taxpayer under the Tamil Nadu Goods and Services Tax Act, 2017. This enables seamless interstate and intrastate trade with full tax compliance.",
    issuedBy: "Tamil Nadu Goods and Services Tax Department",
    image: "/images/certifications/iso-9001.png",
    downloadUrl: "/gst-certificate.pdf",
  },
  {
    id: "tan",
    name: "Tax ID (TAN)",
    shortName: "TAN",
    icon: FileCheck,
    description:
      "Tax Deduction Account Number issued by the Income Tax Department, Government of India.",
    details:
      "Our TAN (CMBM11319A) is allotted by the Income Tax Department under the Income Tax Act, 1961. This is used for all TDS challans, TDS certificates, TDS returns, and Tax Collection at Source (TCS) returns.",
    issuedBy: "Income Tax Department, Government of India",
    image: "/images/certifications/iso-9001.png",
    downloadUrl: "/tan-certificate.pdf",
  },
  {
    id: "msme",
    name: "MSME / Udyam",
    shortName: "MSME",
    icon: Building2,
    description:
      "Registered under the Ministry of Micro, Small and Medium Enterprises, Government of India.",
    details:
      "Our Udyam Registration (UDYAM-TN-03-0044288) certifies Swastik Metal Industries as a Micro Enterprise under the Ministry of MSME. Registered since 27/07/2021, this enables access to government procurement benefits, financial support, and MSME schemes.",
    issuedBy: "Ministry of MSME, Government of India",
    image: "/images/certifications/msme.png",
    downloadUrl: "/msme-certificate.pdf",
  },
];
