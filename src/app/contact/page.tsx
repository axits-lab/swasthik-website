import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import ContactPageClient from "./client";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Us",
  description: "Get in touch with Swastik Metal Industries for premium metal supply. Call +91 76660 05007 or visit our offices in Coimbatore.",
  keywords: ["contact SMI", "metal supplier contact", "Coimbatore office", "get a quote"],
  path: "/contact",
});

const FAQS = [
  { question: "What is your minimum order quantity?", answer: "We have no fixed MOQ and can supply based on your project requirements. Contact us with your specifications for a custom quote." },
  { question: "Do you provide material test certificates?", answer: "Yes, we provide full Material Test Certificates (MTC) with EN 10204 Type 3.1 certification for all products upon request." },
  { question: "What are your delivery timelines?", answer: "Standard stock items can be dispatched within 24-48 hours. Custom orders typically take 7-15 business days depending on specifications." },
  { question: "Do you deliver pan-India?", answer: "Yes, we deliver across all 28 states in India through our network of trusted logistics partners with full transit insurance." },
  { question: "Can you supply custom sizes and grades?", answer: "Absolutely. We source and supply custom specifications beyond our standard catalogue. Share your requirements and we'll provide a quote within 24 hours." },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([
        { name: "Home", url: "/" },
        { name: "Contact", url: "/contact" },
      ])} />
      <JsonLd data={faqSchema(FAQS)} />
      <ContactPageClient faqs={FAQS} />
    </>
  );
}
