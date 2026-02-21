"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronRight, Calendar, Video, Clock, CheckSquare, Square, Zap, Users } from "lucide-react";

export default function DemoPage() {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        date: "",
        time: "",
        needs: [] as string[]
    });

    const needsOptions = [
        "AI Photoshoot Generation",
        "Marketplace Onboarding",
        "Ad Spend Optimization",
        "Inventory & Logistics Sync",
        "Custom Enterprise API"
    ];

    const toggleNeed = (need: string) => {
        if (formData.needs.includes(need)) {
            setFormData({ ...formData, needs: formData.needs.filter(n => n !== need) });
        } else {
            setFormData({ ...formData, needs: [...formData.needs, need] });
        }
    };

    const handleBook = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.date || !formData.time) return;
        setStep(2); // Move to confirmation
    };

    return (
        <main className="w-full bg-white dark:bg-void min-h-screen text-void dark:text-white pt-[72px] pb-32">

            {/* HERO SECTION */}
            <section className="w-full bg-void text-white border-b-4 border-void dark:border-white py-20 px-6 lg:px-10">
                <div className="max-w-7xl mx-auto flex flex-col gap-6">
                    <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest opacity-60">
                        <Link href="/" className="hover:text-neon transition-colors">Home</Link>
                        <ChevronRight size={16} />
                        <span>Request Demo</span>
                    </div>
                    <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tight max-w-4xl">
                        See the Engine in <span className="text-primary">Motion</span>.
                    </h1>
                    <p className="text-xl font-medium max-w-2xl text-white/80 mt-2">
                        Schedule a 30-minute personalized walkthrough. No aggressive sales pitches. Just raw, unedited software capabilities.
                    </p>
                </div>
            </section>

            <div className="max-w-7xl mx-auto px-6 lg:px-10 mt-16 flex flex-col lg:flex-row gap-16">

                {/* DEMO BENEFITS & SOCIAL PROOF SIDEBAR */}
                <div className="w-full lg:w-1/3 flex flex-col gap-12 order-2 lg:order-1">
                    <div className="bg-neon text-void border-4 border-void p-8 custom-shadow">
                        <h3 className="text-2xl font-black uppercase mb-6">What to Expect</h3>
                        <ul className="flex flex-col gap-4 font-bold text-lg">
                            <li className="flex items-start gap-3">
                                <Video className="flex-shrink-0 mt-1" />
                                Live screen-share of the unified dashboard.
                            </li>
                            <li className="flex items-start gap-3">
                                <Clock className="flex-shrink-0 mt-1" />
                                30 minutes exact. We respect your time.
                            </li>
                            <li className="flex items-start gap-3">
                                <Zap className="flex-shrink-0 mt-1" />
                                Real-time ROI calculation for your specific ad spend.
                            </li>
                        </ul>
                    </div>

                    <div className="flex flex-col gap-4 border-l-4 border-void dark:border-white pl-6">
                        <div className="flex items-center gap-2 text-primary font-black text-4xl">
                            4.9 <span className="text-2xl text-void dark:text-white opacity-40">/ 5</span>
                        </div>
                        <div className="flex gap-1 text-primary">{'★★★★★'}</div>
                        <p className="font-bold opacity-80 mt-2">&quot;The best software demo I&apos;ve ever attended. They showed me exactly how much I was bleeding in ad spend within the first 10 minutes.&quot;</p>
                        <div className="flex items-center gap-3 mt-4">
                            <div className="w-10 h-10 bg-gray-200 border-2 border-void flex items-center justify-center font-black text-void overflow-hidden">
                                <img src="https://picsum.photos/40" alt="avatar" />
                            </div>
                            <div className="flex flex-col">
                                <span className="font-black text-sm uppercase">Karan V.</span>
                                <span className="font-bold text-xs opacity-60">VP Category, Myntra Vendor</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* BOOKING FORM OR CONFIRMATION */}
                <div className="w-full lg:w-2/3 order-1 lg:order-2">
                    {step === 1 ? (
                        <form onSubmit={handleBook} className="flex flex-col gap-8 bg-white dark:bg-void border-4 border-void dark:border-white p-8 md:p-12 custom-shadow">
                            <h2 className="text-3xl font-black uppercase">Schedule Your Walkthrough</h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Date Picker (Native HTML5 Date) */}
                                <div className="flex flex-col gap-2">
                                    <label className="font-black uppercase text-sm tracking-widest flex items-center gap-2">
                                        <Calendar size={16} /> Select Date
                                    </label>
                                    <input
                                        type="date"
                                        required
                                        value={formData.date}
                                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                        className="p-4 font-bold text-lg bg-gray-50 dark:bg-void-light border-4 border-void dark:border-white focus:outline-none focus:border-primary transition-colors cursor-pointer appearance-none"
                                    />
                                </div>

                                {/* Time Dropdown */}
                                <div className="flex flex-col gap-2">
                                    <label className="font-black uppercase text-sm tracking-widest flex items-center gap-2">
                                        <Clock size={16} /> Select Time (IST)
                                    </label>
                                    <select
                                        required
                                        value={formData.time}
                                        onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                                        className="p-4 font-bold text-lg bg-gray-50 dark:bg-void-light border-4 border-void dark:border-white focus:outline-none focus:border-primary transition-colors cursor-pointer appearance-none"
                                    >
                                        <option value="" disabled>Choose a slot</option>
                                        <option value="10:00 AM">10:00 AM</option>
                                        <option value="11:30 AM">11:30 AM</option>
                                        <option value="02:00 PM">02:00 PM</option>
                                        <option value="04:30 PM">04:30 PM</option>
                                    </select>
                                </div>
                            </div>

                            {/* Needs Checkboxes */}
                            <div className="flex flex-col gap-4 mt-4">
                                <label className="font-black uppercase text-sm tracking-widest">What do you want to see? (Select all that apply)</label>
                                <div className="flex flex-col gap-3">
                                    {needsOptions.map(need => (
                                        <label key={need} className="flex items-center gap-4 cursor-pointer group">
                                            <button
                                                type="button"
                                                onClick={() => toggleNeed(need)}
                                                className="focus:outline-none transition-transform group-hover:scale-110"
                                            >
                                                {formData.needs.includes(need) ? (
                                                    <CheckSquare size={28} className="text-primary" />
                                                ) : (
                                                    <Square size={28} className="text-void/30 dark:text-white/30" />
                                                )}
                                            </button>
                                            <span className={`font-bold text-lg transition-colors ${formData.needs.includes(need) ? 'text-void dark:text-white' : 'text-void/60 dark:text-white/60'}`}>
                                                {need}
                                            </span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="mt-6 w-full py-6 bg-primary text-void font-black text-xl uppercase border-4 border-void hover:-translate-y-1 transition-transform custom-shadow"
                            >
                                Confirm Booking
                            </button>
                        </form>
                    ) : (
                        <div className="w-full bg-void text-white border-4 border-void dark:border-white p-12 custom-shadow flex flex-col items-center text-center gap-6 min-h-[500px] justify-center animate-in fade-in zoom-in duration-500">
                            <Calendar className="w-24 h-24 text-primary drop-shadow-[4px_4px_0_rgba(255,255,255,1)]" />
                            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight">Demo Confirmed</h2>
                            <div className="bg-white/10 border-2 border-white p-6 my-4 w-full max-w-sm flex flex-col gap-2">
                                <span className="font-black uppercase tracking-widest text-neon">Your Slot</span>
                                <span className="text-2xl font-black">{formData.date}</span>
                                <span className="text-xl font-bold">{formData.time} (IST)</span>
                            </div>
                            <p className="text-lg font-bold max-w-md opacity-80">
                                A Google Meet invitation has been sent to your email. You can close this page.
                            </p>
                            <button
                                onClick={() => setStep(1)}
                                className="mt-4 font-black uppercase border-b-2 border-white hover:text-primary hover:border-primary transition-colors pb-1"
                            >
                                Reschedule
                            </button>
                        </div>
                    )}
                </div>

            </div>
        </main>
    );
}
