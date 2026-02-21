"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronRight, CheckCircle2, ShoppingCart, Cloud, Zap, Bot, Store } from "lucide-react";

const solutions = [
    {
        id: "ecommerce",
        title: "Ecommerce",
        icon: ShoppingCart,
        color: "bg-primary text-void",
        desc: "End-to-end custom eCommerce platforms engineered for speed, conversion, and limitless scale.",
        deliverables: ["Custom Headless Storefronts (Next.js/Shopify)", "Advanced Product Filtering AI", "Abandoned Cart Recovery Workflows", "Multi-currency Checkout Routing"],
        metric: "140% avg. increase in conversion rate",
    },
    {
        id: "cloud",
        title: "Cloud",
        icon: Cloud,
        color: "bg-void text-white",
        desc: "Enterprise-grade cloud infrastructure architecture ensuring 99.99% uptime during your biggest sales.",
        deliverables: ["AWS / GCP Auto-scaling clusters", "Serverless Microservices Migration", "Zero-downtime Deployments", "Global CDN Optimization"],
        metric: "99.99% Uptime guaranteed",
    },
    {
        id: "automation",
        title: "Automation",
        icon: Zap,
        color: "bg-neon text-void",
        desc: "Replace manual drudgery with intelligent, event-driven workflows that run your business 24/7.",
        deliverables: ["Order Routing & Fulfillment Logic", "Automated Returns Processing", "Inventory Sync Across 10+ Nodes", "Customer Support Chatbots"],
        metric: "40+ hours saved per week per team",
    },
    {
        id: "ai",
        title: "AI & ML",
        icon: Bot,
        color: "bg-white text-void",
        desc: "Deploy bespoke machine learning models to anticipate customer needs and optimize pricing.",
        deliverables: ["Dynamic Pricing Engines", "Predictive Inventory Replenishment", "Personalized Product Recommendations", "Visual Search & Discovery"],
        metric: "32% boost in Average Order Value (AOV)",
    },
    {
        id: "onboarding",
        title: "Marketplaces",
        icon: Store,
        color: "bg-primary text-void",
        desc: "Seamless, automated onboarding to Amazon, Flipkart, Myntra, and Nykaa with API-driven catalog ingest.",
        deliverables: ["Unified Catalog Data Normalization", "Automated Compliance Checks", "A+ Content Generation via AI", "Centralized Order Hub"],
        metric: "Launch on 4 marketplaces in 7 days",
    }
];

export default function SolutionsPage() {
    const [activeTab, setActiveTab] = useState(solutions[0].id);

    const activeSolution = solutions.find(s => s.id === activeTab) || solutions[0];
    const ActiveIcon = activeSolution.icon;

    return (
        <main className="w-full bg-white dark:bg-void min-h-screen text-void dark:text-white pt-[72px] pb-32">

            {/* HERO SECTION */}
            <section className="w-full bg-void text-white border-b-4 border-void dark:border-white py-20 px-6 lg:px-10">
                <div className="max-w-7xl mx-auto flex flex-col gap-6">
                    <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest opacity-60">
                        <Link href="/" className="hover:text-neon transition-colors">Home</Link>
                        <ChevronRight size={16} />
                        <span>Solutions</span>
                    </div>
                    <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tight">Built For Your Industry</h1>
                    <p className="text-xl font-medium max-w-2xl text-white/80">
                        Sector-specific technology stacks and strategic implementations that solve your most complex operational bottlenecks.
                    </p>
                </div>
            </section>

            <div className="max-w-7xl mx-auto px-6 lg:px-10 mt-20">

                <div className="flex flex-col lg:flex-row min-h-[600px] border-4 border-void dark:border-white custom-shadow">

                    {/* VERTICAL TABS NAV */}
                    <div className="w-full lg:w-1/3 flex flex-col bg-gray-100 dark:bg-void-light border-b-4 lg:border-b-0 lg:border-r-4 border-void dark:border-white">
                        <div className="p-6 border-b-4 border-void dark:border-white bg-void text-white">
                            <h3 className="font-black text-xl uppercase tracking-widest">Select Solution</h3>
                        </div>
                        <div className="flex flex-col">
                            {solutions.map((s) => (
                                <button
                                    key={s.id}
                                    onClick={() => setActiveTab(s.id)}
                                    className={`flex items-center justify-between p-6 text-xl font-black uppercase text-left transition-colors border-b-4 border-void dark:border-white last:border-b-0 ${activeTab === s.id
                                            ? "bg-primary text-void"
                                            : "bg-transparent text-void/60 dark:text-white/60 hover:bg-white dark:hover:bg-void-lighter hover:text-void dark:hover:text-white"
                                        }`}
                                >
                                    <span className="flex items-center gap-4">
                                        <s.icon size={24} className={activeTab === s.id ? "text-void" : "opacity-60"} />
                                        {s.title}
                                    </span>
                                    {activeTab === s.id && <ChevronRight size={24} />}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* TAB CONTENT PANEL */}
                    <div className="w-full lg:w-2/3 bg-white dark:bg-void flex flex-col relative overflow-hidden">

                        {/* Decorative Background Icon */}
                        <ActiveIcon className="absolute -bottom-20 -right-20 w-96 h-96 text-void/5 dark:text-white/5 pointer-events-none" />

                        <div className="p-8 md:p-12 flex flex-col gap-8 z-10 h-full">
                            <div className="flex items-center gap-4">
                                <div className={`w-16 h-16 flex items-center justify-center border-4 border-void dark:border-white custom-shadow ${activeSolution.color}`}>
                                    <ActiveIcon size={32} />
                                </div>
                                <h2 className="text-4xl font-black uppercase">{activeSolution.title}</h2>
                            </div>

                            <p className="text-2xl font-bold opacity-80 border-l-8 border-neon pl-6 py-2">
                                {activeSolution.desc}
                            </p>

                            <div className="flex flex-col gap-6 mt-4">
                                <h3 className="text-xl font-black uppercase border-b-2 border-void/20 dark:border-white/20 pb-2">Key Deliverables</h3>
                                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {activeSolution.deliverables.map(del => (
                                        <li key={del} className="flex items-start gap-3 font-bold text-lg">
                                            <CheckCircle2 className="text-primary flex-shrink-0 mt-1 drop-shadow-[2px_2px_0_rgba(0,0,0,1)] dark:drop-shadow-[2px_2px_0_rgba(255,255,255,1)]" />
                                            {del}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="mt-8 bg-neon text-void border-4 border-void p-6 flex flex-col gap-2 custom-shadow">
                                <span className="text-sm font-black uppercase tracking-widest opacity-70">Proven Success</span>
                                <p className="text-3xl font-black uppercase tracking-tight">{activeSolution.metric}</p>
                            </div>

                            <div className="mt-auto pt-10">
                                <Link href="/contact" className="inline-flex py-4 px-8 bg-void text-white font-black text-lg border-4 border-void uppercase hover:bg-white hover:text-void hover:translate-x-2 transition-all">
                                    Talk to an Expert <ChevronRight className="ml-2" />
                                </Link>
                            </div>
                        </div>
                    </div>

                </div>

            </div>
        </main>
    );
}
