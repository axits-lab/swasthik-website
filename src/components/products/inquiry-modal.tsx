"use client";

import React, { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, MessageCircle, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  productName: string;
}

export default function InquiryModal({
  isOpen,
  onClose,
  productName,
}: InquiryModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    requirements: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    },
    []
  );

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      const subject = encodeURIComponent(
        `Inquiry for ${productName} - ${formData.name}`
      );
      const body = encodeURIComponent(
        `Product: ${productName}\nName: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\n\nRequirements:\n${formData.requirements}`
      );
      window.open(
        `mailto:swastikmetal2018@gmail.com?subject=${subject}&body=${body}`,
        "_blank"
      );
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setFormData({ name: "", email: "", phone: "", requirements: "" });
        onClose();
      }, 2500);
    },
    [formData, productName, onClose]
  );

  const whatsappUrl = `https://wa.me/917666005007?text=${encodeURIComponent(
    `Hi, I would like to inquire about: ${productName}`
  )}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          onClick={onClose}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="relative z-10 w-full max-w-lg rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#111] shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-white/10 bg-gradient-to-r from-[#8B1A1A]/5 to-[#E85D26]/5">
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                  Get Inquiry
                </h3>
                <p className="text-sm text-gray-500 dark:text-white/50 mt-0.5">
                  {productName}
                </p>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
              >
                <X size={18} className="text-gray-500" />
              </button>
            </div>

            {submitted ? (
              <div className="flex flex-col items-center justify-center py-16 px-6">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", damping: 15 }}
                >
                  <CheckCircle2
                    size={56}
                    className="text-emerald-500"
                    strokeWidth={1.5}
                  />
                </motion.div>
                <p className="mt-4 text-lg font-semibold text-gray-900 dark:text-white">
                  Inquiry Sent!
                </p>
                <p className="text-sm text-gray-500 dark:text-white/50 mt-1">
                  We&apos;ll get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                {/* Product name (read-only) */}
                <div>
                  <label className="block text-xs font-semibold text-gray-500 dark:text-white/40 uppercase tracking-wider mb-1.5">
                    Product
                  </label>
                  <div className="px-3 py-2.5 rounded-lg bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-sm font-medium text-gray-700 dark:text-white/70">
                    {productName}
                  </div>
                </div>

                {/* Name */}
                <div>
                  <label className="block text-xs font-semibold text-gray-500 dark:text-white/40 uppercase tracking-wider mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className="w-full px-3 py-2.5 rounded-lg bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 text-sm text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-white/25 focus:outline-none focus:ring-2 focus:ring-[#E85D26]/30 focus:border-[#E85D26]/50 transition-colors"
                  />
                </div>

                {/* Email & Phone row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 dark:text-white/40 uppercase tracking-wider mb-1.5">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      className="w-full px-3 py-2.5 rounded-lg bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 text-sm text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-white/25 focus:outline-none focus:ring-2 focus:ring-[#E85D26]/30 focus:border-[#E85D26]/50 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 dark:text-white/40 uppercase tracking-wider mb-1.5">
                      Phone *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full px-3 py-2.5 rounded-lg bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 text-sm text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-white/25 focus:outline-none focus:ring-2 focus:ring-[#E85D26]/30 focus:border-[#E85D26]/50 transition-colors"
                    />
                  </div>
                </div>

                {/* Requirements */}
                <div>
                  <label className="block text-xs font-semibold text-gray-500 dark:text-white/40 uppercase tracking-wider mb-1.5">
                    Quantity / Requirements
                  </label>
                  <textarea
                    name="requirements"
                    rows={3}
                    value={formData.requirements}
                    onChange={handleChange}
                    placeholder="Specify quantity, size, grade, or any special requirements..."
                    className="w-full px-3 py-2.5 rounded-lg bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 text-sm text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-white/25 focus:outline-none focus:ring-2 focus:ring-[#E85D26]/30 focus:border-[#E85D26]/50 transition-colors resize-none"
                  />
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    type="submit"
                    className={cn(
                      "flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl",
                      "bg-gradient-to-r from-[#8B1A1A] to-[#E85D26] text-white text-sm font-semibold",
                      "hover:shadow-lg hover:shadow-[#E85D26]/25 transition-all duration-300 hover:brightness-110"
                    )}
                  >
                    <Send size={15} />
                    Submit Inquiry
                  </button>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      "flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl",
                      "bg-[#25D366] text-white text-sm font-semibold",
                      "hover:bg-[#20BD5A] transition-all duration-300"
                    )}
                  >
                    <MessageCircle size={15} />
                    WhatsApp
                  </a>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
