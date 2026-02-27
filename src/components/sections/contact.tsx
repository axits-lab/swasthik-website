"use client";

import React, { useState } from "react";
import Image from "next/image";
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
import { Badge } from "@/components/ui/badge";
import { BackgroundBeams } from "@/components/ui/background-beams";
import { cn } from "@/lib/utils";

// ─── Types ─────────────────────────────────────────────────────────────────────

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  productInterest: string;
  message: string;
}

// ─── Animation Variants ────────────────────────────────────────────────────────

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

// ─── Contact Info Card ─────────────────────────────────────────────────────────

interface ContactCardProps {
  icon: React.ElementType;
  title: string;
  lines: string[];
  delay?: number;
}

function ContactCard({ icon: Icon, title, lines, delay = 0 }: ContactCardProps) {
  return (
    <motion.div
      variants={itemVariants}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.22 }}
      className={cn(
        "group relative flex items-start gap-4 p-4 rounded-xl",
        "border border-gray-200 dark:border-white/[0.07] bg-white dark:bg-white/[0.025]",
        "hover:border-orange-500/25 hover:bg-gray-50 dark:hover:bg-white/[0.05]",
        "transition-colors duration-300 cursor-default"
      )}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {/* Left accent */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-px h-3/5 bg-gradient-to-b from-transparent via-orange-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Icon */}
      <div
        className={cn(
          "flex items-center justify-center shrink-0 w-10 h-10 rounded-lg",
          "bg-gradient-to-br from-[#E85D26]/20 to-[#9B1B1B]/15",
          "border border-orange-500/20",
          "group-hover:from-[#E85D26]/30 group-hover:border-orange-500/35",
          "transition-all duration-300"
        )}
      >
        <Icon
          size={17}
          strokeWidth={1.8}
          className="text-orange-400 group-hover:text-orange-300 transition-colors duration-300"
        />
      </div>

      {/* Text */}
      <div className="min-w-0">
        <p className="text-xs font-semibold text-gray-400 dark:text-white/40 uppercase tracking-widest mb-1.5">
          {title}
        </p>
        {lines.map((line, i) => (
          <p
            key={i}
            className="text-sm text-gray-600 dark:text-white/70 leading-relaxed group-hover:text-gray-800 dark:group-hover:text-white/85 transition-colors duration-300"
          >
            {line}
          </p>
        ))}
      </div>
    </motion.div>
  );
}

// ─── Left Panel — Info ─────────────────────────────────────────────────────────

function InfoPanel() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      className="flex flex-col gap-6 lg:pr-4"
    >
      {/* Badge */}
      <motion.div variants={itemVariants}>
        <Badge
          className={cn(
            "px-4 py-1.5 text-[11px] font-semibold tracking-[0.18em] uppercase",
            "bg-orange-500/10 text-orange-400 border border-orange-500/25 rounded-full"
          )}
        >
          Get In Touch
        </Badge>
      </motion.div>

      {/* Heading */}
      <motion.h2
        variants={itemVariants}
        className="text-4xl md:text-5xl font-bold tracking-tight leading-[1.08]"
      >
        <span className="text-gray-900 dark:text-white">Ready to Start Your</span>
        <br />
        <span className="bg-gradient-to-r from-[#E85D26] via-orange-400 to-[#c0392b] bg-clip-text text-transparent">
          Next Project?
        </span>
      </motion.h2>

      {/* Description */}
      <motion.p
        variants={itemVariants}
        className="text-gray-500 dark:text-white/45 text-base leading-relaxed max-w-md"
      >
        Connect with our team of specialists to discuss your piping, flanges,
        valves, or industrial fittings requirements. We respond within one
        business day.
      </motion.p>

      {/* Divider */}
      <motion.div
        variants={itemVariants}
        className="w-16 h-px bg-gradient-to-r from-orange-500/60 to-transparent"
      />

      {/* Warehouse image */}
      <motion.div
        variants={itemVariants}
        className="relative w-full h-44 rounded-xl overflow-hidden border border-gray-200 dark:border-white/[0.07]"
      >
        <Image
          src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80"
          alt="Industrial steel warehouse"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-white/80 via-white/20 to-transparent dark:from-[#080808]/80 dark:via-[#080808]/20 dark:to-transparent" />
        <div className="absolute bottom-3 left-4">
          <p className="text-xs font-semibold text-gray-700 dark:text-white/70 tracking-wide">
            Our Coimbatore Warehouse
          </p>
        </div>
      </motion.div>

      {/* Contact cards */}
      <div className="flex flex-col gap-3">
        <ContactCard
          icon={Phone}
          title="Phone"
          lines={["+91 76660 05007", "+91 81256 41798"]}
          delay={0}
        />
        <ContactCard
          icon={Mail}
          title="Email"
          lines={["swastikmetal2018@gmail.com"]}
          delay={50}
        />
        <ContactCard
          icon={MapPin}
          title="Main Office"
          lines={[
            "No. 65/7, Patel Road, Ramnagar,",
            "Coimbatore – 641 009",
          ]}
          delay={100}
        />
        <ContactCard
          icon={Building}
          title="Branch Office"
          lines={[
            "No. 69/70, Nava India Road, Avarampalayam,",
            "Coimbatore – 641 006",
          ]}
          delay={150}
        />
      </div>

      {/* Working hours */}
      <motion.div
        variants={itemVariants}
        className="flex items-center gap-3 px-4 py-3 rounded-xl border border-gray-200 dark:border-white/[0.05] bg-gray-50 dark:bg-white/[0.015]"
      >
        <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-orange-500/10 border border-orange-500/15 shrink-0">
          <Clock size={14} strokeWidth={1.8} className="text-orange-400/80" />
        </div>
        <p className="text-sm text-gray-500 dark:text-white/45">
          <span className="text-gray-600 dark:text-white/60 font-medium">Working Hours:</span>{" "}
          Mon – Sat, 9:00 AM – 7:00 PM
        </p>
      </motion.div>
    </motion.div>
  );
}

// ─── Input Component ───────────────────────────────────────────────────────────

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  id: string;
}

function InputField({ label, id, className, ...props }: InputFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="text-xs font-semibold text-gray-500 dark:text-white/45 uppercase tracking-wider"
      >
        {label}
      </label>
      <input
        id={id}
        className={cn(
          "w-full px-4 py-3 rounded-xl text-sm text-gray-900 dark:text-white/85 placeholder:text-gray-400 dark:placeholder:text-white/20",
          "bg-gray-50 dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.08]",
          "outline-none focus:border-orange-500/50 focus:bg-gray-100 dark:focus:bg-white/[0.06]",
          "focus:ring-1 focus:ring-orange-500/20",
          "transition-all duration-200",
          className
        )}
        {...props}
      />
    </div>
  );
}

// ─── Select Component ──────────────────────────────────────────────────────────

interface SelectFieldProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  id: string;
  options: { value: string; label: string }[];
}

function SelectField({ label, id, options, className, ...props }: SelectFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="text-xs font-semibold text-gray-500 dark:text-white/45 uppercase tracking-wider"
      >
        {label}
      </label>
      <select
        id={id}
        className={cn(
          "w-full px-4 py-3 rounded-xl text-sm text-gray-900 dark:text-white/85",
          "bg-gray-50 dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.08]",
          "outline-none focus:border-orange-500/50 focus:bg-gray-100 dark:focus:bg-white/[0.06]",
          "focus:ring-1 focus:ring-orange-500/20",
          "transition-all duration-200 cursor-pointer",
          "appearance-none",
          // Style the dropdown arrow via background SVG
          "bg-[image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23ffffff40' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E\")]",
          "bg-no-repeat bg-[right_1rem_center]",
          className
        )}
        {...props}
      >
        {options.map((opt) => (
          <option
            key={opt.value}
            value={opt.value}
            className="bg-[#141414] text-white/80"
          >
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}

// ─── Textarea Component ────────────────────────────────────────────────────────

interface TextareaFieldProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  id: string;
}

function TextareaField({ label, id, className, ...props }: TextareaFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="text-xs font-semibold text-gray-500 dark:text-white/45 uppercase tracking-wider"
      >
        {label}
      </label>
      <textarea
        id={id}
        className={cn(
          "w-full px-4 py-3 rounded-xl text-sm text-gray-900 dark:text-white/85 placeholder:text-gray-400 dark:placeholder:text-white/20",
          "bg-gray-50 dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.08]",
          "outline-none focus:border-orange-500/50 focus:bg-gray-100 dark:focus:bg-white/[0.06]",
          "focus:ring-1 focus:ring-orange-500/20",
          "transition-all duration-200 resize-none",
          className
        )}
        {...props}
      />
    </div>
  );
}

// ─── Product Interest Options ──────────────────────────────────────────────────

const PRODUCT_OPTIONS = [
  { value: "", label: "Select a product category…" },
  { value: "pipes-tubes", label: "Pipes & Tubes" },
  { value: "sheets-plates", label: "Sheets & Plates" },
  { value: "flanges", label: "Flanges" },
  { value: "fittings", label: "Fittings" },
  { value: "valves", label: "Valves" },
  { value: "fasteners", label: "Fasteners" },
  { value: "other", label: "Other" },
];

// ─── Right Panel — Form ────────────────────────────────────────────────────────

function ContactForm() {
  const [form, setForm] = useState<FormState>({
    fullName: "",
    email: "",
    phone: "",
    company: "",
    productInterest: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    // Simulate async — no real submission
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 1400);
  }

  const formFields = [
    { id: "fullName", label: "Full Name", type: "text", placeholder: "John Doe", col: "col-span-1" },
    { id: "email", label: "Email Address", type: "email", placeholder: "john@company.com", col: "col-span-1" },
    { id: "phone", label: "Phone Number", type: "tel", placeholder: "+91 98765 43210", col: "col-span-1" },
    { id: "company", label: "Company Name", type: "text", placeholder: "Acme Industries Ltd.", col: "col-span-1" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.75, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.15 }}
      className={cn(
        "relative rounded-3xl overflow-hidden",
        "border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.025]",
        "backdrop-blur-md p-6 md:p-8"
      )}
    >
      {/* Card inner glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-500/[0.04] via-transparent to-[#9B1B1B]/[0.03] pointer-events-none rounded-3xl" />
      {/* Top accent line */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-orange-500/50 to-transparent" />

      {submitted ? (
        <SuccessState onReset={() => setSubmitted(false)} />
      ) : (
        <form onSubmit={handleSubmit} className="relative z-10 flex flex-col gap-5">
          {/* Form heading */}
          <div className="mb-1">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
              Send an Inquiry
            </h3>
            <p className="text-sm text-gray-400 dark:text-white/35">
              Fill in the details below and our team will get back to you.
            </p>
          </div>

          {/* Grid fields */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {formFields.map((field) => (
              <motion.div key={field.id} variants={itemVariants}>
                <InputField
                  id={field.id}
                  name={field.id}
                  label={field.label}
                  type={field.type}
                  placeholder={field.placeholder}
                  value={form[field.id as keyof FormState]}
                  onChange={handleChange}
                  autoComplete="off"
                />
              </motion.div>
            ))}
          </motion.div>

          {/* Product Interest */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.35 }}
          >
            <SelectField
              id="productInterest"
              name="productInterest"
              label="Product Interest"
              options={PRODUCT_OPTIONS}
              value={form.productInterest}
              onChange={handleChange}
            />
          </motion.div>

          {/* Message */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.42 }}
          >
            <TextareaField
              id="message"
              name="message"
              label="Message"
              placeholder="Tell us about your project, requirements, or any specific grades and dimensions you need…"
              rows={4}
              value={form.message}
              onChange={handleChange}
            />
          </motion.div>

          {/* Privacy note */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="text-xs text-gray-400 dark:text-white/25 leading-relaxed"
          >
            By submitting this form, you agree that we may contact you regarding
            your inquiry. We do not share your information with third parties.
          </motion.p>

          {/* Submit */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.55 }}
          >
            <SubmitButton loading={submitting} />
          </motion.div>
        </form>
      )}
    </motion.div>
  );
}

// ─── Submit Button ─────────────────────────────────────────────────────────────

function SubmitButton({ loading }: { loading: boolean }) {
  return (
    <motion.button
      type="submit"
      disabled={loading}
      whileHover={{ scale: loading ? 1 : 1.015 }}
      whileTap={{ scale: loading ? 1 : 0.97 }}
      transition={{ duration: 0.18 }}
      className={cn(
        "relative w-full flex items-center justify-center gap-2.5",
        "px-8 py-4 rounded-xl font-semibold text-sm text-white",
        "bg-gradient-to-r from-[#E85D26] via-orange-500 to-[#9B1B1B]",
        "shadow-[0_0_24px_rgba(232,93,38,0.3)]",
        "hover:shadow-[0_0_36px_rgba(232,93,38,0.45)]",
        "disabled:opacity-60 disabled:cursor-not-allowed",
        "transition-shadow duration-300 overflow-hidden",
        "group"
      )}
    >
      {/* Shine sweep */}
      <span className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none" />

      {loading ? (
        <>
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }}
            className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
          />
          <span>Sending…</span>
        </>
      ) : (
        <>
          <Send size={16} strokeWidth={2} />
          <span>Send Inquiry</span>
          <ArrowRight
            size={15}
            strokeWidth={2}
            className="transition-transform duration-200 group-hover:translate-x-1"
          />
        </>
      )}
    </motion.button>
  );
}

// ─── Success State ─────────────────────────────────────────────────────────────

function SuccessState({ onReset }: { onReset: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="relative z-10 flex flex-col items-center justify-center gap-5 py-16 text-center"
    >
      {/* Check ring */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
        className={cn(
          "flex items-center justify-center w-20 h-20 rounded-full",
          "bg-gradient-to-br from-[#E85D26]/20 to-[#9B1B1B]/15",
          "border border-orange-500/30"
        )}
      >
        <motion.svg
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ delay: 0.45, duration: 0.5 }}
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#E85D26"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <motion.polyline
            points="20 6 9 17 4 12"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.5, duration: 0.45 }}
          />
        </motion.svg>
      </motion.div>

      <div>
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Inquiry Received!</h3>
        <p className="text-sm text-gray-500 dark:text-white/45 max-w-xs leading-relaxed">
          Thank you for reaching out. Our team will contact you within one
          business day.
        </p>
      </div>

      <button
        onClick={onReset}
        className="text-xs text-orange-400/70 hover:text-orange-400 underline underline-offset-4 transition-colors duration-200"
      >
        Submit another inquiry
      </button>
    </motion.div>
  );
}

// ─── Background Grid ───────────────────────────────────────────────────────────

function GridBackground() {
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Subtle grid lines */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)
          `,
          backgroundSize: "64px 64px",
        }}
      />
      {/* Vignette */}
      <div className="absolute inset-0 bg-radial-[ellipse_at_center] from-transparent via-transparent to-white/60 dark:to-[#080808]/60" />
    </div>
  );
}

// ─── Main Export ───────────────────────────────────────────────────────────────

export function Contact() {
  return (
    <section
      id="contact"
      className="relative w-full overflow-hidden bg-white dark:bg-[#080808] py-24 md:py-32"
    >
      {/* Background beams — absolute positioned */}
      <BackgroundBeams className="opacity-20 dark:opacity-40" />

      <GridBackground />

      {/* Ambient glows */}
      <div
        aria-hidden
        className="absolute top-1/4 left-0 w-[600px] h-[600px] rounded-full bg-[#9B1B1B]/[0.035] blur-3xl pointer-events-none opacity-50 dark:opacity-100"
      />
      <div
        aria-hidden
        className="absolute bottom-1/4 right-0 w-[600px] h-[600px] rounded-full bg-[#E85D26]/[0.03] blur-3xl pointer-events-none opacity-50 dark:opacity-100"
      />

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left — info */}
          <InfoPanel />

          {/* Right — form */}
          <ContactForm />
        </div>
      </div>
    </section>
  );
}

export default Contact;
