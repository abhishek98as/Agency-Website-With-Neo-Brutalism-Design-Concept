"use client";
import Link from 'next/link';
import { Instagram, Twitter, Linkedin, Github } from 'lucide-react';
import { useTextScramble } from '@/hooks/useTextScramble';
import { useRef } from 'react';

function ScrambleText({
  children,
  className
}: {
  children: string;
  className?: string;
}) {
  const textRef = useRef<HTMLSpanElement>(null);
  const { scramble } = useTextScramble();

  const handleMouseEnter = () => {
    if (textRef.current) {
      scramble(textRef.current, children, 300);
    }
  };

  return (
    <span
      ref={textRef}
      className={className}
      onMouseEnter={handleMouseEnter}
    >
      {children}
    </span>
  );
}

export function Footer() {
  return (
    <footer className="relative bg-void border-t border-white/10">
      {/* Main CTA Section */}
      <div className="w-full px-6 md:px-10 py-20 md:py-32">
        <div className="max-w-7xl mx-auto">
          <p className="text-sm font-medium tracking-widest text-white/50 mb-6">
            READY TO START?
          </p>
          <Link
            href="/contact"
            className="group block"
          >
            <h2 className="text-section text-white group-hover:text-neon transition-colors duration-300">
              LET'S WORK
            </h2>
            <h2 className="text-section text-white group-hover:text-neon transition-colors duration-300">
              TOGETHER
            </h2>
          </Link>

          {/* Email Link */}
          <a
            href="mailto:hello@krown.agency"
            className="inline-block mt-10 text-2xl md:text-4xl font-bold text-neon hover:text-white transition-colors relative group"
          >
            <ScrambleText>HELLO@KROWN.AGENCY</ScrambleText>
            <span className="absolute -bottom-2 left-0 w-full h-[2px] bg-neon transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
          </a>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="w-full px-6 md:px-10 py-8 border-t border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Social Links */}
          <div className="flex items-center gap-6">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/60 hover:text-neon transition-colors"
              aria-label="Instagram"
            >
              <Instagram size={24} />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/60 hover:text-neon transition-colors"
              aria-label="Twitter"
            >
              <Twitter size={24} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/60 hover:text-neon transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/60 hover:text-neon transition-colors"
              aria-label="GitHub"
            >
              <Github size={24} />
            </a>
          </div>

          {/* Copyright */}
          <p className="text-sm text-white/40">
            <ScrambleText>© 2024 KROWN AGENCY. ALL RIGHTS RESERVED.</ScrambleText>
          </p>

          {/* Back to Top */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-sm font-bold tracking-widest text-white/60 hover:text-neon transition-colors"
          >
            <ScrambleText>BACK TO TOP ↑</ScrambleText>
          </button>
        </div>
      </div>

      {/* Large Background Text */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden pointer-events-none">
        <p className="text-[20vw] font-black text-white/[0.02] leading-none tracking-tighter text-center translate-y-1/3">
          KROWN
        </p>
      </div>
    </footer>
  );
}

