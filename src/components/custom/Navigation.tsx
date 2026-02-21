"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, Waves } from "lucide-react";

const productsDropdown = [
  { label: "AI Photoshoot", href: "/products#ai-photoshoot" },
  { label: "AI Ecommerce Listing", href: "/products#ai-listing" },
  { label: "Ad Management", href: "/products#ad-management" },
  { label: "Realtime Dashboards", href: "/products#dashboards" },
];

const solutionsDropdown = [
  { label: "Ecommerce", href: "/solutions#ecommerce" },
  { label: "Cloud", href: "/solutions#cloud" },
  { label: "Automation", href: "/solutions#automation" },
  { label: "AI & ML", href: "/solutions#ai" },
  { label: "Marketplace Onboarding", href: "/solutions#onboarding" },
];



function NavDropdown({
  label,
  href,
  items,
}: {
  label: string;
  href: string;
  items: { label: string; href: string }[];
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className="relative group"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <Link
        href={href}
        className="flex items-center gap-1 text-sm font-bold tracking-widest text-void dark:text-white group-hover:text-primary transition-colors py-2"
      >
        {label}
        <ChevronDown
          size={16}
          className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""
            }`}
        />
      </Link>

      {/* Dropdown Menu */}
      <div
        className={`absolute top-full left-0 pt-2 w-56 transition-all duration-200 origin-top-left ${isOpen
          ? "opacity-100 scale-100 pointer-events-auto"
          : "opacity-0 scale-95 pointer-events-none"
          }`}
      >
        <div className="flex flex-col py-2 bg-white dark:bg-void border-2 border-void dark:border-white custom-shadow">
          {items.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="px-4 py-2 text-sm font-semibold text-void dark:text-white hover:bg-neon hover:text-void transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setIsMobileMenuOpen(false), 0);
    return () => clearTimeout(timer);
  }, [pathname]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 h-[72px] transition-all duration-300 border-b-2 border-transparent ${isScrolled
          ? "bg-white dark:bg-void border-void dark:border-white shadow-[0_4px_0_0_rgba(0,0,0,1)] dark:shadow-[0_4px_0_0_rgba(255,255,255,1)]"
          : "bg-white dark:bg-void"
          }`}
      >
        <div className="w-full h-full px-6 lg:px-10 flex items-center justify-between max-w-7xl mx-auto">
          {/* Logo Section */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="relative flex items-center justify-center p-1 bg-primary border-2 border-void group-hover:-translate-y-1 group-hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all">
              <Waves size={24} className="text-void" strokeWidth={3} />
            </div>
            <span className="text-2xl font-black tracking-tighter text-void dark:text-white uppercase">
              TheDigiOcean
            </span>
          </Link>

          {/* Desktop Center Links */}
          <div className="hidden lg:flex items-center gap-8">
            <Link
              href="/"
              className="text-sm font-bold tracking-widest text-void dark:text-white hover:text-primary transition-colors"
            >
              HOME
            </Link>
            <NavDropdown label="PRODUCTS" href="/products" items={productsDropdown} />
            <NavDropdown label="SOLUTIONS" href="/solutions" items={solutionsDropdown} />
            <Link href="/pricing" className="text-sm font-bold tracking-widest text-void dark:text-white hover:text-primary transition-colors">
              PRICING
            </Link>
            <Link href="/about" className="text-sm font-bold tracking-widest text-void dark:text-white hover:text-primary transition-colors">
              ABOUT US
            </Link>
          </div>

          {/* Desktop Right CTAs */}
          <div className="hidden lg:flex items-center gap-4">
            <Link
              href="/demo"
              className="px-5 py-2 text-sm font-bold border-2 border-void text-white bg-primary hover:bg-primary/90 hover:-translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:hover:shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] transition-all"
            >
              REQUEST DEMO
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-4">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 border-2 border-void dark:border-white bg-white dark:bg-void text-void dark:text-white hover:bg-neon transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      <div
        className={`fixed inset-0 z-40 bg-white dark:bg-void transition-transform duration-500 lg:hidden pt-[72px] overflow-y-auto ${isMobileMenuOpen ? "translate-y-0" : "-translate-y-full"
          }`}
      >
        <div className="flex flex-col p-6 gap-6">
          <Link href="/" className="text-3xl font-black text-void dark:text-white">HOME</Link>

          <div className="flex flex-col gap-2">
            <Link href="/products" className="text-3xl font-black text-void dark:text-white">PRODUCTS</Link>
            <div className="pl-4 flex flex-col gap-2 border-l-4 border-neon">
              {productsDropdown.map(item => (
                <Link key={item.label} href={item.href} className="text-lg font-bold text-void/70 dark:text-white/70">{item.label}</Link>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <Link href="/solutions" className="text-3xl font-black text-void dark:text-white">SOLUTIONS</Link>
            <div className="pl-4 flex flex-col gap-2 border-l-4 border-neon">
              {solutionsDropdown.map(item => (
                <Link key={item.label} href={item.href} className="text-lg font-bold text-void/70 dark:text-white/70">{item.label}</Link>
              ))}
            </div>
          </div>


          <Link href="/pricing" className="text-3xl font-black text-void dark:text-white">PRICING</Link>
          <Link href="/about" className="text-3xl font-black text-void dark:text-white">ABOUT US</Link>

          <div className="flex flex-col gap-4 mt-8">
            <Link
              href="/demo"
              className="text-center px-6 py-4 text-xl font-black border-4 border-void text-white bg-primary custom-shadow"
            >
              REQUEST DEMO
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
