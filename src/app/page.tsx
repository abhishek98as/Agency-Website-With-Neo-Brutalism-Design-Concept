"use client";

import { useEffect } from 'react';
import { Hero } from '@/sections/Hero';
import { Intro } from '@/sections/Intro';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
    useEffect(() => {
        // Refresh ScrollTrigger after all components mount
        const timeout = setTimeout(() => {
            ScrollTrigger.refresh();
        }, 100);

        return () => {
            clearTimeout(timeout);
        };
    }, []);

    return (
        <main className="relative">
            <Hero />
            <Intro />
        </main>
    );
}

