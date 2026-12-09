"use client";

import { ArrowRight, Download, X } from "lucide-react";
import { Bars3Icon } from "@heroicons/react/24/outline";
import { useEffect, useState } from "react";

import Image from "next/image";
import Link from "next/link";
import { hammad } from "@/assets";
import { navLinks } from "@/utils";

export default function NavBar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 50);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const path = window.location.pathname;
    const currentLink = navLinks.find((link) => link.href === path);
    if (currentLink) setActive(currentLink.title);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  return (
    <>
      {/* Floating Pill Nav */}
      <header className="fixed z-50 top-0 left-0 right-0 flex justify-center pointer-events-none min-h-[72px] lg:min-h-[80px]">
        <nav
          className={`
            pointer-events-auto
            mt-4 lg:mt-5
            flex items-center gap-1
            px-2 lg:px-3
            py-2
            rounded-full
            animate-fade-in-down
            transition-all duration-500
            ${
              scrolled
                ? "bg-[#08061a]/85 backdrop-blur-2xl border border-white/10 shadow-2xl shadow-violet-500/5"
                : "bg-[#08061a]/50 backdrop-blur-xl border border-white/5"
            }
          `}
          aria-label="Global navigation"
        >
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 px-3 py-1.5 rounded-full hover:bg-white/5 transition-all duration-300"
            onClick={() => {
              window.scrollTo(0, 0);
              setActive("");
            }}
          >
            <div className="w-8 h-8 rounded-full overflow-hidden border border-white/10">
              <Image
                src={hammad}
                alt="Hammad ul Hasan - Home"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="hidden xl:block text-sm font-heading font-bold text-white">
              HH
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-0.5">
            {navLinks.map((link) => (
              <Link
                key={link.id}
                href={link.href}
                className={`relative text-sm font-medium px-4 py-2 rounded-full transition-all duration-300 ${
                  active === link.title
                    ? "text-white"
                    : "text-gray-400 hover:text-white hover:bg-white/5"
                }`}
                onClick={() => setActive(link.title)}
              >
                {active === link.title && (
                  <div className="absolute inset-0 bg-white/10 rounded-full border border-violet-400/25 transition-all duration-300" />
                )}
                <span className="relative z-10">{link.title}</span>
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-2 ml-1">
            <a
              href="/Hammad_ul_Hasan.docx"
              download
              className="flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-gray-300 hover:text-white rounded-full hover:bg-white/5 transition-all duration-300"
            >
              <Download className="w-3.5 h-3.5 text-cyan-400" />
              Resume
            </a>
            <Link
              href="/contact"
              className="flex items-center gap-1.5 px-5 py-2 text-xs font-semibold text-white bg-gradient-to-r from-cyan-700 to-violet-600 rounded-full shadow-lg shadow-violet-500/20 transition-all duration-300"
            >
              Connect
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2.5 rounded-full hover:bg-white/5 transition-all duration-300 ml-1"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open menu"
          >
            <Bars3Icon className="h-5 w-5 text-white" />
          </button>
        </nav>
      </header>

      {/* Mobile Bottom Sheet - CSS transitions instead of AnimatePresence */}
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-50 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${
          mobileMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setMobileMenuOpen(false)}
      />

      {/* Sheet */}
      <div
        className={`fixed bottom-0 left-0 right-0 z-50 bg-[#08061a] border-t border-white/10 rounded-t-3xl px-6 pb-8 pt-4 max-h-[85vh] overflow-y-auto transition-transform duration-300 ease-out ${
          mobileMenuOpen ? "translate-y-0" : "translate-y-full"
        }`}
      >
        {/* Handle bar */}
        <div className="flex justify-center mb-6">
          <div className="w-12 h-1 bg-white/20 rounded-full" />
        </div>

        {/* Close button */}
        <button
          onClick={() => setMobileMenuOpen(false)}
          className="absolute top-5 right-6 p-2 rounded-full hover:bg-white/5 transition-all"
          aria-label="Close menu"
        >
          <X className="w-5 h-5 text-gray-400" />
        </button>

        {/* Mobile links */}
        <div className="space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.id}
              href={link.href}
              className={`block px-5 py-4 rounded-xl text-base font-medium transition-all duration-300 ${
                active === link.title
                  ? "text-white bg-cyan-500/10 border border-cyan-500/20"
                  : "text-gray-400 hover:text-white hover:bg-white/5 border border-transparent"
              }`}
              onClick={() => {
                setMobileMenuOpen(false);
                setActive(link.title);
              }}
            >
              {link.title}
            </Link>
          ))}
        </div>

        {/* Mobile CTAs */}
        <div className="mt-6 space-y-3">
          <a
            href="/Hammad_ul_Hasan.docx"
            download
            className="flex items-center justify-center gap-2 w-full px-6 py-4 text-sm font-medium text-white glass-card rounded-xl"
            onClick={() => setMobileMenuOpen(false)}
          >
            <Download className="w-4 h-4 text-cyan-400" />
            Download Resume
          </a>
          <Link
            href="/contact"
            className="flex items-center justify-center gap-2 w-full px-6 py-4 text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 to-violet-500 rounded-xl shadow-lg shadow-cyan-500/20"
            onClick={() => setMobileMenuOpen(false)}
          >
            Let&apos;s Connect
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </>
  );
}
