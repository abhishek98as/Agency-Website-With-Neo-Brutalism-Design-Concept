"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, X, Plus, Minus, ChevronRight } from "lucide-react";

const pricingTiers = [
    {
        name: "Starter",
        desc: "For small brands looking to automate basic cataloguing.",
        monthly: 4999,
        annual: 3999,
        features: ["1 Marketplace Integration", "50 AI Photoshoots/mo", "Basic Analytics", "Email Support"],
        highlight: false,
        cta: "Start Free Trial"
    },
    {
        name: "Growth",
        desc: "For scaling D2C brands that need advanced AI listings and ads.",
        monthly: 14999,
        annual: 11999,
        features: ["4 Marketplace Integrations", "500 AI Photoshoots/mo", "Advanced SEO Listings", "Ad Management AI", "Priority Support"],
        highlight: true,
        cta: "Choose Growth"
    },
    {
        name: "Scale",
        desc: "For established businesses automating global logistics & inventory.",
        monthly: 34999,
        annual: 29999,
        features: ["10+ Marketplace Integrations", "Unlimited AI Photoshoots", "Realtime Inventory Sync", "Custom AI Models", "Dedicated Account Manager"],
        highlight: false,
        cta: "Choose Scale"
    },
    {
        name: "Enterprise",
        desc: "For massive retail chains needing custom architecture.",
        monthly: "Custom",
        annual: "Custom",
        features: ["Isolated VPC Infrastructure", "Zero-downtime Migration", "24/7 Phone Support", "SLA Guarantees", "Custom ERP Integrations"],
        highlight: false,
        cta: "Contact Sales"
    }
];

const faqs = [
    { q: "Do you take a percentage of my revenue?", a: "No. We charge a flat transparent SaaS fee regardless of how much GMV you process through our systems." },
    { q: "Can I cancel my subscription at any time?", a: "Yes, you can cancel monthly plans at any time. Annual plans are billed upfront for a discount." },
    { q: "How long does onboarding take?", a: "Starter and Growth plans are self-serve and take 10 minutes. Enterprise migrations take 2-4 weeks depending on ERP complexity." },
    { q: "Are the AI photoshoots really unlimited on the Scale plan?", a: "Yes! The Scale plan includes unlimited generative AI generation, subject to our standard fair use policy to prevent bot abuse." },
];

export default function PricingPage() {
    const [isAnnual, setIsAnnual] = useState(false);
    const [openFaq, setOpenFaq] = useState<number | null>(0);

    return (
        <main className="w-full bg-white dark:bg-void min-h-screen text-void dark:text-white pt-[72px] pb-32">

            {/* HERO SECTION */}
            <section className="w-full bg-void text-white border-b-4 border-void dark:border-white py-20 px-6 lg:px-10 text-center flex flex-col items-center">
                <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest opacity-60 mb-6">
                    <Link href="/" className="hover:text-neon transition-colors">Home</Link>
                    <ChevronRight size={16} />
                    <span>Pricing</span>
                </div>
                <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tight max-w-4xl">Scale Without Limits. No Hidden Fees.</h1>
                <p className="text-xl font-medium max-w-2xl text-white/80 mt-6">
                    Simple, predictable pricing that grows alongside your business. Never pay a percentage of your revenue.
                </p>

                {/* BILLING TOGGLE */}
                <div className="flex items-center gap-4 mt-12 bg-white/10 p-2 border-2 border-white/20">
                    <span className={`text-lg font-bold uppercase transition-colors ${!isAnnual ? "text-neon" : "text-white/60"}`}>Monthly</span>
                    <button
                        onClick={() => setIsAnnual(!isAnnual)}
                        className="w-16 h-8 bg-white rounded-none relative border-2 border-void cursor-pointer p-1"
                    >
                        <div className={`w-5 h-5 bg-void transition-transform duration-300 ${isAnnual ? "translate-x-8" : "translate-x-0"}`} />
                    </button>
                    <div className="flex items-center gap-2">
                        <span className={`text-lg font-bold uppercase transition-colors ${isAnnual ? "text-neon" : "text-white/60"}`}>Annually</span>
                        <span className="px-2 py-1 bg-neon text-void text-xs font-black uppercase border-2 border-void">Save 20%</span>
                    </div>
                </div>
            </section>

            <div className="max-w-7xl mx-auto px-6 lg:px-10 mt-16 flex flex-col gap-32">

                {/* PRICING CARDS */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {pricingTiers.map(tier => (
                        <div key={tier.name} className={`flex flex-col border-4 border-void dark:border-white p-8 custom-shadow bg-white dark:bg-void ${tier.highlight ? 'ring-4 ring-neon transform lg:-translate-y-4' : ''}`}>
                            {tier.highlight && <span className="bg-neon text-void font-black text-xs uppercase tracking-widest py-1 px-3 self-start mb-4 border-2 border-void">Most Popular</span>}
                            <h3 className="text-2xl font-black uppercase">{tier.name}</h3>
                            <p className="text-sm font-bold opacity-60 mt-2 h-10">{tier.desc}</p>

                            <div className="my-8 flex items-end gap-1">
                                <span className="text-4xl md:text-5xl font-black">
                                    {tier.monthly === "Custom" ? "Custom" : `₹${isAnnual ? tier.annual.toLocaleString() : tier.monthly.toLocaleString()}`}
                                </span>
                                {tier.monthly !== "Custom" && <span className="font-bold opacity-60 pb-1">/mo</span>}
                            </div>

                            <ul className="flex flex-col gap-4 flex-grow mb-8 font-bold">
                                {tier.features.map(f => (
                                    <li key={f} className="flex items-start gap-2">
                                        <Check className="text-primary w-5 h-5 flex-shrink-0" />
                                        <span className="opacity-90 leading-tight">{f}</span>
                                    </li>
                                ))}
                            </ul>

                            <Link
                                href="/contact"
                                className={`py-4 text-center font-black uppercase border-4 border-void dark:border-white transition-all ${tier.highlight
                                    ? "bg-primary text-void hover:bg-void hover:text-white dark:hover:bg-white dark:hover:text-void custom-shadow"
                                    : "bg-transparent text-void dark:text-white hover:bg-neon dark:hover:bg-neon dark:hover:text-void"
                                    }`}
                            >
                                {tier.cta}
                            </Link>
                        </div>
                    ))}
                </div>

                {/* COMPARISON TABLE */}
                <div className="flex flex-col gap-8">
                    <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-center">Compare Features</h2>

                    <div className="w-full overflow-x-auto border-4 border-void dark:border-white custom-shadow">
                        <table className="w-full text-left border-collapse min-w-[800px]">
                            <thead>
                                <tr className="bg-void text-white">
                                    <th className="p-4 border-b-4 border-void text-lg font-black uppercase w-1/3">Features</th>
                                    <th className="p-4 border-b-4 border-void text-center font-black uppercase">Starter</th>
                                    <th className="p-4 border-b-4 border-void text-center font-black uppercase">Growth</th>
                                    <th className="p-4 border-b-4 border-void text-center font-black uppercase text-neon">Scale</th>
                                    <th className="p-4 border-b-4 border-void text-center font-black uppercase">Enterprise</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white text-void">
                                {[
                                    { feature: "AI Photoshoots", vals: ["50/mo", "500/mo", "Unlimited", "Unlimited"] },
                                    { feature: "Marketplace Listing", vals: ["Amazon Only", "Amazon, Flipkart, +2", "All Channels", "Custom API"] },
                                    { feature: "Ad AI Optimizer", vals: [false, true, true, true] },
                                    { feature: "Inventory Syncing", vals: ["Manual", "Live Daily", "Realtime", "Realtime + ERP"] },
                                    { feature: "Support Level", vals: ["Email", "24hr Response", "Dedicated Slack", "15min SLA + Phone"] },
                                ].map((row, i) => (
                                    <tr key={row.feature} className={`${i % 2 === 0 ? 'bg-gray-50' : 'bg-white'} border-b-2 border-void/20`}>
                                        <td className="p-4 font-bold border-r-2 border-void/20">{row.feature}</td>
                                        {row.vals.map((val, idx) => (
                                            <td key={idx} className="p-4 text-center font-bold">
                                                {typeof val === 'boolean'
                                                    ? (val ? <Check className="mx-auto text-primary" /> : <X className="mx-auto text-red-500 opacity-50" />)
                                                    : val
                                                }
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* FAQ ACCORDION */}
                <div className="flex flex-col lg:flex-row gap-16 items-start">
                    <div className="w-full lg:w-1/3 flex flex-col gap-4">
                        <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight">Frequently Asked Questions</h2>
                        <p className="text-xl font-bold opacity-80">Got more questions? Talk to our sales team.</p>
                        <Link href="/contact" className="w-max mt-4 px-6 py-3 border-4 border-void dark:border-white font-black uppercase hover:-translate-y-1 custom-shadow transition-transform">
                            Contact Us
                        </Link>
                    </div>

                    <div className="w-full lg:w-2/3 flex flex-col">
                        {faqs.map((faq, i) => (
                            <div key={i} className="border-b-4 border-void dark:border-white">
                                <button
                                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                                    className="w-full flex justify-between items-center py-6 text-left hover:text-primary transition-colors focus:outline-none"
                                >
                                    <span className="font-black text-xl lg:text-2xl pr-8">{faq.q}</span>
                                    {openFaq === i ? <Minus size={24} className="flex-shrink-0" /> : <Plus size={24} className="flex-shrink-0" />}
                                </button>
                                <div
                                    className={`overflow-hidden transition-all duration-300 ease-in-out ${openFaq === i ? "max-h-[500px] pb-6 opacity-100" : "max-h-0 opacity-0 bg-transparent"
                                        }`}
                                >
                                    <p className="font-bold text-lg opacity-80 pl-4 border-l-4 border-neon">{faq.a}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </main>
    );
}
