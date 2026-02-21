"use client";
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { useTextScramble } from '@/hooks/useTextScramble';

const navItems = [
  { label: 'WORK', href: '/work' },
  { label: 'SERVICES', href: '/services' },
  { label: 'ABOUT', href: '/about' },
  { label: 'CONTACT', href: '/contact' },
];

function ScrambleLink({
  href,
  label,
  className,
  onClick
}: {
  href: string;
  label: string;
  className?: string;
  onClick?: () => void;
}) {
  const linkRef = useRef<HTMLAnchorElement>(null);
  const { scramble } = useTextScramble();

  const handleMouseEnter = () => {
    if (linkRef.current) {
      scramble(linkRef.current, label, 400);
    }
  };

  return (
    <Link
      ref={linkRef}
      href={href}
      className={className}
      onMouseEnter={handleMouseEnter}
      onClick={onClick}
    >
      {label}
    </Link>
  );
}

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
          ? 'bg-void/90 backdrop-blur-md py-4'
          : 'bg-transparent py-6'
          }`}
      >
        <div className="w-full px-6 md:px-10 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="relative group">
            <span className="text-2xl md:text-3xl font-black tracking-tighter text-white">
              KROWN
            </span>
            <span className="absolute -bottom-1 left-0 w-0 h-[3px] bg-neon transition-all duration-300 group-hover:w-full" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-10">
            {navItems.map((item) => (
              <ScrambleLink
                key={item.label}
                href={item.href}
                label={item.label}
                className="text-sm font-bold tracking-widest text-white/80 hover:text-white transition-colors relative group"
              />
            ))}
          </div>

          {/* CTA Button */}
          <Link
            href="/contact"
            className="hidden md:inline-flex btn-brutal text-sm"
          >
            START PROJECT
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-white"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 bg-void transition-transform duration-500 md:hidden ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {navItems.map((item, index) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-4xl font-black tracking-tighter text-white hover:text-neon transition-colors"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setIsMobileMenuOpen(false)}
            className="btn-brutal mt-8"
          >
            START PROJECT
          </Link>
        </div>
      </div>
    </>
  );
}

