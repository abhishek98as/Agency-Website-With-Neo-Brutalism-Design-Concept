"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronRight, Check, Image as ImageIcon, Zap, Bot, BarChart3, Target, IndianRupee } from "lucide-react";

export default function ProductsPage() {
    const [adSpend, setAdSpend] = useState<number>(50000);

    // Highlighting ROI basic formula: Assume a conservative 3x ROAS baseline augmented by AI
    const estimatedRevenue = adSpend * 3.8;
    const estimatedProfit = estimatedRevenue - adSpend;

    return (
        <main className="w-full bg-white dark:bg-void min-h-screen text-void dark:text-white pt-[72px] pb-32">

            {/* HERO SECTION */}
            <section className="w-full bg-void text-white border-b-4 border-void dark:border-white py-20 px-6 lg:px-10">
                <div className="max-w-7xl mx-auto flex flex-col gap-6">
                    <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest opacity-60">
                        <Link href="/" className="hover:text-neon transition-colors">Home</Link>
                        <ChevronRight size={16} />
                        <span>Products</span>
                    </div>
                    <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tight">Our Product Suite</h1>
                    <p className="text-xl font-medium max-w-2xl text-white/80">
                        End-to-end AI-powered tools designed to automate, scale, and optimize your entire digital commerce operation.
                    </p>
                </div>
            </section>

            <div className="max-w-7xl mx-auto px-6 lg:px-10 mt-20 flex flex-col gap-32">

                {/* 1. AI PHOTOSHOOT */}
                <section id="ai-photoshoot" className="scroll-mt-32">
                    <div className="flex items-center gap-4 mb-8">
                        <div className="w-16 h-16 bg-neon border-4 border-void dark:border-white flex items-center justify-center custom-shadow">
                            <ImageIcon className="text-void w-8 h-8" />
                        </div>
                        <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight">AI Photoshoot</h2>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                        <div className="flex flex-col gap-8">
                            <p className="text-xl font-bold opacity-80">
                                Transform flat, boring product images into high-converting lifestyle studio shots in seconds.
                            </p>

                            <div className="bg-void text-white p-6 border-4 border-void dark:border-white">
                                <h3 className="text-xl font-black uppercase mb-4 text-neon">How It Works</h3>
                                <div className="flex flex-col gap-4">
                                    {[
                                        "Upload base product image (white bg).",
                                        "Select visual theme or write a prompt.",
                                        "AI generates 4 high-res studio variations."
                                    ].map((step, i) => (
                                        <div key={i} className="flex gap-4 items-start">
                                            <div className="w-8 h-8 bg-white text-void font-black flex items-center justify-center border-2 border-void flex-shrink-0">
                                                {i + 1}
                                            </div>
                                            <p className="font-bold pt-1">{step}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-3">
                                {['Fashion', 'Electronics', 'Home Decor', 'FMCG'].map(tag => (
                                    <span key={tag} className="px-4 py-2 border-2 border-void dark:border-white font-bold uppercase text-sm bg-gray-100 dark:bg-void-light">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="flex flex-col gap-6 bg-white dark:bg-void border-4 border-void dark:border-white p-8 custom-shadow">
                            <h3 className="text-2xl font-black uppercase border-b-4 border-void dark:border-white pb-4">Pricing</h3>
                            <div className="flex justify-between items-end border-b-2 border-dashed border-void/20 dark:border-white/20 pb-4">
                                <span className="font-bold text-lg">Pay As You Go</span>
                                <span className="font-black text-2xl">₹10<span className="text-sm">/image</span></span>
                            </div>
                            <div className="flex justify-between items-end border-b-2 border-dashed border-void/20 dark:border-white/20 pb-4">
                                <span className="font-bold text-lg">Pro Subscription</span>
                                <span className="font-black text-2xl">₹2999<span className="text-sm">/mo</span></span>
                            </div>
                            <div className="mt-auto pt-6 flex gap-4">
                                <Link href="/pricing" className="flex-1 text-center py-4 bg-void text-white font-black hover:bg-neon hover:text-void transition-colors border-4 border-void">TRY FREE</Link>
                                <Link href="/demo" className="flex-1 text-center py-4 bg-white text-void font-black transition-colors border-4 border-void hover:bg-gray-100">BOOK DEMO</Link>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 2. AI ECOMMERCE LISTING */}
                <section id="ai-listing" className="scroll-mt-32">
                    <div className="flex items-center gap-4 mb-8">
                        <div className="w-16 h-16 bg-primary border-4 border-void dark:border-white flex items-center justify-center custom-shadow">
                            <Bot className="text-void w-8 h-8" />
                        </div>
                        <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight">AI Ecommerce Listing</h2>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                        <div className="flex flex-col gap-8 order-2 lg:order-1">
                            {/* Sample Listing Mockup Card */}
                            <div className="w-full border-4 border-void dark:border-white bg-white text-void custom-shadow p-6 flex flex-col gap-4">
                                <div className="flex gap-4 border-b-4 border-void pb-4">
                                    <div className="w-24 h-24 bg-gray-200 border-2 border-void flex-shrink-0" />
                                    <div className="flex flex-col gap-2 flex-grow">
                                        <div className="w-full h-4 bg-primary rounded-sm" />
                                        <div className="w-3/4 h-4 bg-primary/40 rounded-sm" />
                                        <div className="flex gap-1 mt-2">
                                            {[1, 2, 3, 4, 5].map(i => <span key={i} className="text-neon text-xs">★</span>)}
                                        </div>
                                    </div>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <div className="w-full h-3 bg-gray-200 rounded-sm" />
                                    <div className="w-full h-3 bg-gray-200 rounded-sm" />
                                    <div className="w-5/6 h-3 bg-gray-200 rounded-sm" />
                                </div>
                                <div className="flex gap-2 mt-4">
                                    <div className="px-2 py-1 bg-neon border-2 border-void text-xs font-bold w-max">SEO Keyword: 'Wireless Headphones'</div>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col gap-8 order-1 lg:order-2">
                            <p className="text-xl font-bold opacity-80">
                                Instantly generate marketplace-compliant titles, bullet points, and backend search terms optimized to rank on page 1.
                            </p>

                            <div className="w-full overflow-x-auto border-4 border-void dark:border-white custom-shadow">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="bg-void text-white">
                                            <th className="p-4 border-b-4 border-void dark:border-white font-black uppercase">Marketplace</th>
                                            <th className="p-4 border-b-4 border-void dark:border-white font-black uppercase text-center">Compatibility</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {[
                                            { name: 'Amazon', status: true },
                                            { name: 'Flipkart', status: true },
                                            { name: 'Myntra', status: true },
                                            { name: 'Nykaa', status: true }
                                        ].map((row, i) => (
                                            <tr key={row.name} className={`${i % 2 === 0 ? 'bg-white text-void' : 'bg-gray-100 text-void'} border-b-2 border-void/20 dark:border-void`}>
                                                <td className="p-4 font-bold">{row.name}</td>
                                                <td className="p-4 flex justify-center"><Check className={`w-6 h-6 ${row.status ? 'text-primary' : 'text-gray-300'}`} /></td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 3. REALTIME ANALYTICS DASHBOARD */}
                <section id="dashboards" className="scroll-mt-32">
                    <div className="flex items-center gap-4 mb-8">
                        <div className="w-16 h-16 bg-white border-4 border-void dark:border-white flex items-center justify-center custom-shadow">
                            <BarChart3 className="text-void w-8 h-8" />
                        </div>
                        <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight">Realtime Analytics</h2>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                        <div className="flex flex-col gap-8">
                            <p className="text-xl font-bold opacity-80">
                                Stop guessing. Connect all your marketplaces into one God-View dashboard and track revenue, inventory alerts, and competitor pricing globally.
                            </p>

                            <ul className="flex flex-col gap-4">
                                {[
                                    "Live multi-channel order tracking",
                                    "Consolidated Revenue & Profitability (EBITDA)",
                                    "Predictive Inventory Alerts",
                                    "Automated Competitor Pricing Scrape"
                                ].map(item => (
                                    <li key={item} className="flex items-center gap-3 font-bold text-lg">
                                        <Zap className="text-neon flex-shrink-0" /> {item}
                                    </li>
                                ))}
                            </ul>

                            <div className="flex flex-col gap-4 mt-4">
                                <span className="font-black uppercase tracking-widest text-sm opacity-60">Tech Stack</span>
                                <div className="flex flex-wrap gap-3">
                                    {['React', 'WebSockets', 'Node.js', 'PostgreSQL'].map(tech => (
                                        <span key={tech} className="px-3 py-1 bg-void text-white font-bold text-xs uppercase border-2 border-transparent dark:border-white">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="w-full bg-void border-4 border-void dark:border-white p-6 custom-shadow-white relative overflow-hidden flex flex-col gap-6">
                            <div className="flex justify-between items-center border-b-2 border-white/20 pb-4">
                                <span className="text-white font-black tracking-widest">GLOBAL STATS</span>
                                <span className="text-neon font-bold flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-neon animate-pulse" /> LIVE</span>
                            </div>

                            <div className="flex gap-4 items-end h-40 pt-4 border-b-2 border-white/20 pb-2">
                                {/* Fake CSS Bar Chart */}
                                {[40, 60, 30, 80, 50, 90, 100, 70].map((height, i) => (
                                    <div key={i} className="flex-1 bg-primary relative group cursor-crosshair hover:bg-neon transition-colors" style={{ height: `${height}%` }}>
                                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-white text-void px-2 font-bold text-xs opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity">
                                            {height}k
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="bg-white/10 p-4 border-2 border-white/20">
                                    <p className="text-white/60 text-xs font-bold uppercase mb-1">Total Revenue</p>
                                    <p className="text-white font-black text-2xl">₹4.2M</p>
                                </div>
                                <div className="bg-white/10 p-4 border-2 border-white/20">
                                    <p className="text-white/60 text-xs font-bold uppercase mb-1">Active Orders</p>
                                    <p className="text-white font-black text-2xl">1,842</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 4. AD MANAGEMENT AI & ROI CALCULATOR */}
                <section id="ad-management" className="scroll-mt-32">
                    <div className="flex items-center gap-4 mb-8">
                        <div className="w-16 h-16 bg-neon border-4 border-void dark:border-white flex items-center justify-center custom-shadow">
                            <Target className="text-void w-8 h-8" />
                        </div>
                        <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight">Ad Management AI</h2>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                        <div className="flex flex-col gap-8">
                            <div className="w-full bg-white dark:bg-void border-4 border-void dark:border-white p-8 custom-shadow flex flex-col gap-8">
                                <div className="flex items-center justify-between border-b-4 border-void dark:border-white pb-4">
                                    <h3 className="text-2xl font-black uppercase">ROI Calculator</h3>
                                    <span className="px-2 py-1 bg-neon text-void font-bold text-xs">AI Estimation</span>
                                </div>

                                <div className="flex flex-col gap-4">
                                    <label className="font-bold text-lg flex justify-between">
                                        <span>Monthly Ad Spend</span>
                                        <span className="text-primary flex items-center"><IndianRupee size={16} />{adSpend.toLocaleString()}</span>
                                    </label>
                                    <input
                                        type="range"
                                        min="10000"
                                        max="500000"
                                        step="10000"
                                        value={adSpend}
                                        onChange={(e) => setAdSpend(Number(e.target.value))}
                                        className="w-full h-4 bg-void/10 dark:bg-white/10 rounded-none appearance-none cursor-pointer accent-primary border-2 border-void dark:border-white"
                                    />
                                    <div className="flex justify-between text-xs font-bold opacity-60">
                                        <span>₹10K</span>
                                        <span>₹500K</span>
                                    </div>
                                </div>

                                <div className="flex flex-col gap-4 bg-gray-100 dark:bg-void-light p-6 border-4 border-void dark:border-white mt-4">
                                    <div className="flex justify-between items-center text-lg">
                                        <span className="font-bold">Estimated ROAS</span>
                                        <span className="font-black">3.8x</span>
                                    </div>
                                    <div className="flex justify-between items-center text-xl">
                                        <span className="font-bold">Estimated Revenue</span>
                                        <span className="font-black text-void dark:text-white flex items-center"><IndianRupee size={18} />{estimatedRevenue.toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between items-center text-2xl pt-4 border-t-2 border-void/20 dark:border-white/20">
                                        <span className="font-bold">Est. Profit Margin</span>
                                        <span className="font-black text-primary flex items-center"><IndianRupee size={22} />{estimatedProfit.toLocaleString()}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col gap-8">
                            <p className="text-xl font-bold opacity-80">
                                Put your Paid Ads on autopilot. Our ML engine manages Search, Display, Shopping, and Retargeting campaigns with sub-second bid optimization.
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {[
                                    "Dynamic AI Bid Optimization",
                                    "Automated A/B Ad Testing",
                                    "Smart Budget Pacing Engine",
                                    "Cross-Platform Retargeting"
                                ].map((feature, i) => (
                                    <div key={i} className="bg-void text-white p-4 border-b-4 border-neon flex items-center justify-center text-center font-bold">
                                        {feature}
                                    </div>
                                ))}
                            </div>

                            <Link href="/contact" className="w-max px-8 py-4 bg-primary text-void font-black text-lg border-4 border-void hover:-translate-y-1 custom-shadow transition-all uppercase mt-4">
                                Audit My Campaigns Free
                            </Link>
                        </div>
                    </div>
                </section>

            </div>
        </main>
    );
}
