"use client";
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);


export function Providers({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();

    useEffect(() => {
        // Refresh ScrollTrigger after route change
        setTimeout(() => {
            ScrollTrigger.refresh();
        }, 100);
    }, [pathname]);

    useEffect(() => {
        // Initialize smooth scrolling behavior
        document.documentElement.style.scrollBehavior = 'smooth';

        // Refresh ScrollTrigger on window resize
        const handleResize = () => {
            ScrollTrigger.refresh();
        };

        window.addEventListener('resize', handleResize);

        // Initial refresh after mount
        const timeout = setTimeout(() => {
            ScrollTrigger.refresh();
        }, 100);

        return () => {
            window.removeEventListener('resize', handleResize);
            clearTimeout(timeout);
        };
    }, []);

    return (
        <>
            {children}
        </>
    );
}
