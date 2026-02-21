"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronRight, Mail, Phone, MapPin, CheckCircle2, AlertCircle } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    inquiry: "sales"
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Full Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Work Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }
    if (!formData.company.trim()) newErrors.company = "Company Name is required";
    return newErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors = validate();

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    // Fake API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  return (
    <main className="w-full bg-white dark:bg-void min-h-screen text-void dark:text-white pt-[72px] pb-32">

      {/* HERO SECTION */}
      <section className="w-full bg-void text-white border-b-4 border-void dark:border-white py-20 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto flex flex-col gap-6">
          <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest opacity-60">
            <Link href="/" className="hover:text-neon transition-colors">Home</Link>
            <ChevronRight size={16} />
            <span>Contact Sales</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tight max-w-4xl leading-[1.1]">
            Let&apos;s Talk <span className="text-neon">Growth</span>.
          </h1>
          <p className="text-xl font-medium max-w-2xl text-white/80 mt-2">
            Speak directly with our enterprise architects and let&apos;s map out how AI can eliminate your operational bottlenecks.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 mt-16 flex flex-col lg:flex-row gap-16">

        {/* CONTACT INFO SIDEBAR */}
        <div className="w-full lg:w-1/3 flex flex-col gap-12">

          <div className="flex flex-col gap-6">
            <h3 className="text-2xl font-black uppercase border-b-4 border-void dark:border-white pb-2 w-max">Direct Lines</h3>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary border-4 border-void dark:border-white flex items-center justify-center custom-shadow">
                <Mail className="text-void" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold opacity-60 text-sm uppercase tracking-widest">Enterprise Sales</span>
                <a href="mailto:sales@agency.com" className="font-black text-lg hover:text-primary transition-colors">sales@agency.com</a>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-neon border-4 border-void dark:border-white flex items-center justify-center custom-shadow">
                <Phone className="text-void" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold opacity-60 text-sm uppercase tracking-widest">Priority Support</span>
                <a href="tel:+918005550199" className="font-black text-lg hover:text-neon transition-colors">+91 800-555-0199</a>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-6 p-8 border-4 border-void dark:border-white bg-gray-50 dark:bg-void-light custom-shadow">
            <MapPin className="text-primary w-8 h-8" />
            <div className="flex flex-col gap-2">
              <h4 className="font-black uppercase text-xl">Global Headquarters</h4>
              <p className="font-bold opacity-80 leading-relaxed">
                TheDigiOcean HQ<br />
                Level 5, Cyberscape Building<br />
                HSR Layout, Sector 2<br />
                Bangalore, KA 560102<br />
                India
              </p>
            </div>
          </div>
        </div>

        {/* FORM OR SUCCESS STATE */}
        <div className="w-full lg:w-2/3">
          {!isSuccess ? (
            <form onSubmit={handleSubmit} className="flex flex-col gap-8 bg-white dark:bg-void border-4 border-void dark:border-white p-8 md:p-12 custom-shadow">
              <h2 className="text-3xl font-black uppercase">Send an Inquiry</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Name */}
                <div className="flex flex-col gap-2">
                  <label className="font-black uppercase text-sm tracking-widest">Full Name <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={`p-4 font-bold text-lg bg-gray-50 dark:bg-void-light border-4 focus:outline-none transition-colors ${errors.name ? 'border-red-500 bg-red-50 dark:bg-red-950/20' : 'border-void dark:border-white focus:border-primary'}`}
                    placeholder="Jane Doe"
                  />
                  {errors.name && <span className="text-red-500 font-bold text-sm flex items-center gap-1 mt-1"><AlertCircle size={14} /> {errors.name}</span>}
                </div>

                {/* Email */}
                <div className="flex flex-col gap-2">
                  <label className="font-black uppercase text-sm tracking-widest">Work Email <span className="text-red-500">*</span></label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={`p-4 font-bold text-lg bg-gray-50 dark:bg-void-light border-4 focus:outline-none transition-colors ${errors.email ? 'border-red-500 bg-red-50 dark:bg-red-950/20' : 'border-void dark:border-white focus:border-primary'}`}
                    placeholder="jane@company.com"
                  />
                  {errors.email && <span className="text-red-500 font-bold text-sm flex items-center gap-1 mt-1"><AlertCircle size={14} /> {errors.email}</span>}
                </div>
              </div>

              {/* Company */}
              <div className="flex flex-col gap-2">
                <label className="font-black uppercase text-sm tracking-widest">Company Name <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className={`p-4 font-bold text-lg bg-gray-50 dark:bg-void-light border-4 focus:outline-none transition-colors ${errors.company ? 'border-red-500 bg-red-50 dark:bg-red-950/20' : 'border-void dark:border-white focus:border-primary'}`}
                  placeholder="Acme Corp"
                />
                {errors.company && <span className="text-red-500 font-bold text-sm flex items-center gap-1 mt-1"><AlertCircle size={14} /> {errors.company}</span>}
              </div>

              {/* Inquiry Type Radio */}
              <div className="flex flex-col gap-4">
                <label className="font-black uppercase text-sm tracking-widest">Inquiry Type</label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {[
                    { id: 'sales', label: "Enterprise Sales" },
                    { id: 'partnership', label: "Partnerships" },
                    { id: 'support', label: "Support/Billing" }
                  ].map(type => (
                    <label
                      key={type.id}
                      className={`flex items-center justify-center p-4 border-4 cursor-pointer font-bold uppercase transition-colors text-center ${formData.inquiry === type.id
                        ? 'border-void dark:border-white bg-primary text-void custom-shadow'
                        : 'border-void/20 dark:border-white/20 hover:border-void dark:hover:border-white'
                        }`}
                    >
                      <input
                        type="radio"
                        name="inquiry"
                        value={type.id}
                        checked={formData.inquiry === type.id}
                        onChange={(e) => setFormData({ ...formData, inquiry: e.target.value })}
                        className="hidden"
                      />
                      {type.label}
                    </label>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-4 w-full py-6 bg-void text-white font-black text-xl uppercase border-4 border-void hover:bg-white hover:text-void hover:border-void transition-colors disabled:opacity-50 disabled:cursor-not-allowed custom-shadow"
              >
                {isSubmitting ? "Routing to Dispatch..." : "Submit Inquiry"}
              </button>
            </form>
          ) : (
            // SUCCESS STATE CARD
            <div className="w-full bg-neon text-void border-4 border-void p-12 custom-shadow flex flex-col items-center text-center gap-6 min-h-[500px] justify-center animate-in fade-in zoom-in duration-500">
              <CheckCircle2 className="w-24 h-24 text-void drop-shadow-[4px_4px_0_rgba(255,255,255,1)]" />
              <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight">Transmission Received</h2>
              <p className="text-xl font-bold max-w-md">
                Thanks, {formData.name.split(' ')[0]}. An enterprise architect will review your details and reach out to <span className="underline decoration-4 decoration-white">{formData.email}</span> within 2 hours.
              </p>
              <button
                onClick={() => {
                  setIsSuccess(false);
                  setFormData({ name: "", email: "", company: "", inquiry: "sales" });
                }}
                className="mt-8 px-8 py-4 bg-void text-white font-black uppercase border-4 border-white hover:bg-white hover:text-void transition-colors custom-shadow-white"
              >
                Send Another
              </button>
            </div>
          )}
        </div>

      </div>
    </main>
  );
}
