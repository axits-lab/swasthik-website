"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Building,
  ArrowRight,
  Clock,
  Send,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { COMPANY } from "@/data/company";

// ─── Types ─────────────────────────────────────────────────────────────────────

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  productInterest: string;
  message: string;
}

// ─── Contact Info Card ─────────────────────────────────────────────────────────

function ContactCard({ icon: Icon, title, lines }: { icon: React.ElementType; title: string; lines: string[] }) {
  return (
    <div className="group flex items-start gap-4 p-4 rounded-lg border border-gray-200 dark:border-white/[0.07] bg-gray-50 dark:bg-white/[0.02] hover:border-[#E85D26]/25 hover:bg-white dark:hover:bg-white/[0.04] transition-all duration-300">
      <div className="flex items-center justify-center shrink-0 w-10 h-10 rounded-lg bg-[#E85D26]/10 border border-[#E85D26]/20 group-hover:bg-[#E85D26] transition-colors duration-300">
        <Icon size={17} strokeWidth={1.8} className="text-[#E85D26] group-hover:text-white transition-colors duration-300" />
      </div>
      <div className="min-w-0">
        <p className="text-xs font-semibold text-gray-400 dark:text-white/40 uppercase tracking-widest mb-1.5">{title}</p>
        {lines.map((line, i) => (
          <p key={i} className="text-sm text-gray-600 dark:text-white/70 leading-relaxed">{line}</p>
        ))}
      </div>
    </div>
  );
}

// ─── Input Component ───────────────────────────────────────────────────────────

function InputField({ label, id, className, ...props }: { label: string; id: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-xs font-semibold text-gray-500 dark:text-white/45 uppercase tracking-wider">{label}</label>
      <input
        id={id}
        className={cn(
          "w-full px-4 py-3 rounded-lg text-sm text-gray-900 dark:text-white/85 placeholder:text-gray-400 dark:placeholder:text-white/20",
          "bg-gray-50 dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.08]",
          "outline-none focus:border-[#E85D26]/50 focus:ring-1 focus:ring-[#E85D26]/20 transition-all duration-200",
          className
        )}
        {...props}
      />
    </div>
  );
}

function SelectField({ label, id, options, ...props }: { label: string; id: string; options: { value: string; label: string }[] } & React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-xs font-semibold text-gray-500 dark:text-white/45 uppercase tracking-wider">{label}</label>
      <select
        id={id}
        className={cn(
          "w-full px-4 py-3 rounded-lg text-sm text-gray-900 dark:text-white/85",
          "bg-gray-50 dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.08]",
          "outline-none focus:border-[#E85D26]/50 focus:ring-1 focus:ring-[#E85D26]/20 transition-all duration-200 appearance-none cursor-pointer"
        )}
        {...props}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value} className="bg-white dark:bg-[#141414]">{opt.label}</option>
        ))}
      </select>
    </div>
  );
}

function TextareaField({ label, id, ...props }: { label: string; id: string } & React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-xs font-semibold text-gray-500 dark:text-white/45 uppercase tracking-wider">{label}</label>
      <textarea
        id={id}
        className={cn(
          "w-full px-4 py-3 rounded-lg text-sm text-gray-900 dark:text-white/85 placeholder:text-gray-400 dark:placeholder:text-white/20",
          "bg-gray-50 dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.08]",
          "outline-none focus:border-[#E85D26]/50 focus:ring-1 focus:ring-[#E85D26]/20 transition-all duration-200 resize-none"
        )}
        {...props}
      />
    </div>
  );
}

const PRODUCT_OPTIONS = [
  { value: "", label: "Select a product category..." },
  { value: "pipes-tubes", label: "Pipes & Tubes" },
  { value: "sheets-plates", label: "Sheets & Plates" },
  { value: "flanges", label: "Flanges" },
  { value: "fittings", label: "Fittings" },
  { value: "valves", label: "Valves" },
  { value: "fasteners", label: "Fasteners" },
  { value: "other", label: "Other" },
];

// ─── Main Export ───────────────────────────────────────────────────────────────

export function Contact() {
  const [form, setForm] = useState<FormState>({
    fullName: "", email: "", phone: "", company: "", productInterest: "", message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => { setSubmitting(false); setSubmitted(true); }, 1400);
  }

  return (
    <section id="contact" className="relative w-full bg-gray-50 dark:bg-[#0a0a0a] py-20 md:py-28">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-4">
            Get In <span className="text-[#E85D26]">Touch</span>
          </h2>
          <div className="flex items-center justify-center gap-2 mb-5">
            <div className="h-[2px] w-12 bg-[#E85D26]" />
            <div className="h-2 w-2 rounded-full bg-[#E85D26]" />
            <div className="h-[2px] w-12 bg-[#E85D26]" />
          </div>
          <p className="text-gray-500 dark:text-white/50 max-w-xl mx-auto">
            Connect with our team of specialists. We respond within one business day.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left — Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-4"
          >
            <ContactCard icon={Phone} title="Phone" lines={[...COMPANY.phones]} />
            <ContactCard icon={Mail} title="Email" lines={[COMPANY.email]} />
            <ContactCard icon={MapPin} title="Main Office" lines={[COMPANY.addresses.head.line1 + ",", COMPANY.addresses.head.line2]} />
            <ContactCard icon={Building} title="Branch Office" lines={[COMPANY.addresses.branch.line1 + ",", COMPANY.addresses.branch.line2]} />
            <div className="flex items-center gap-3 px-4 py-3 rounded-lg border border-gray-200 dark:border-white/[0.05] bg-gray-50 dark:bg-white/[0.015]">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#E85D26]/10 border border-[#E85D26]/15 shrink-0">
                <Clock size={14} strokeWidth={1.8} className="text-[#E85D26]" />
              </div>
              <p className="text-sm text-gray-500 dark:text-white/45">
                <span className="font-medium text-gray-600 dark:text-white/60">Working Hours:</span> {COMPANY.workingHours}
              </p>
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="rounded-lg border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.025] p-6 md:p-8"
          >
            {submitted ? (
              <div className="flex flex-col items-center justify-center gap-5 py-16 text-center">
                <div className="flex items-center justify-center w-16 h-16 rounded-full bg-[#E85D26]/10 border border-[#E85D26]/20">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#E85D26" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Inquiry Received!</h3>
                <p className="text-sm text-gray-500 dark:text-white/45 max-w-xs">Our team will contact you within one business day.</p>
                <button onClick={() => setSubmitted(false)} className="text-xs text-[#E85D26] underline underline-offset-4">Submit another inquiry</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">Send an Inquiry</h3>
                  <p className="text-sm text-gray-400 dark:text-white/35">Fill in the details and our team will get back to you.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <InputField id="fullName" name="fullName" label="Full Name" type="text" placeholder="John Doe" value={form.fullName} onChange={handleChange} />
                  <InputField id="email" name="email" label="Email" type="email" placeholder="john@company.com" value={form.email} onChange={handleChange} />
                  <InputField id="phone" name="phone" label="Phone" type="tel" placeholder="+91 98765 43210" value={form.phone} onChange={handleChange} />
                  <InputField id="company" name="company" label="Company" type="text" placeholder="Acme Industries" value={form.company} onChange={handleChange} />
                </div>

                <SelectField id="productInterest" name="productInterest" label="Product Interest" options={PRODUCT_OPTIONS} value={form.productInterest} onChange={handleChange} />

                <TextareaField id="message" name="message" label="Message" placeholder="Tell us about your requirements..." rows={4} value={form.message} onChange={handleChange} />

                <p className="text-xs text-gray-400 dark:text-white/25">
                  By submitting, you agree we may contact you regarding your inquiry.
                </p>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full flex items-center justify-center gap-2.5 px-8 py-4 rounded-lg font-semibold text-sm text-white bg-[#E85D26] hover:bg-[#d4531e] disabled:opacity-60 disabled:cursor-not-allowed transition-colors duration-200 shadow-lg"
                >
                  {submitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={16} strokeWidth={2} />
                      Send Inquiry
                      <ArrowRight size={15} strokeWidth={2} />
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
