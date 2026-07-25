import Image from "next/image";
import Link from "next/link";
import { hammad } from "@/assets";
import ScrollToTopButton from "./ScrollToTopButton";

const navLinks = [
  { href: "/#about", label: "About" },
  { href: "/#experience", label: "Experience" },
  { href: "/#work", label: "Projects" },
  { href: "/#contact", label: "Contact" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10">
      {/* Status strip */}
      <div className="border-t border-cyan-500/20 bg-[#05040f]">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-center md:justify-between gap-x-6 gap-y-1 font-mono text-[11px] uppercase tracking-[0.15em]">
          <span className="flex items-center gap-2 text-green-400">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
            </span>
            Status: Available
          </span>
          <span className="text-gray-400">Lahore → Remote · UTC+5</span>
          <span className="text-gray-400">
            Currently shipping: Stay
          </span>
        </div>
      </div>

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {/* Main content */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Left: Logo + name + tagline */}
          <div className="flex items-center gap-3">
            <Image
              src={hammad}
              alt="Hammad ul Hasan"
              className="w-10 h-10 rounded-md object-cover"
            />
            <div>
              <p className="text-white font-mono font-semibold text-lg">
                Hammad ul Hasan
              </p>
              <p className="text-gray-400 font-mono text-xs uppercase tracking-wider">
                Full Stack JavaScript Engineer
              </p>
            </div>
          </div>

          {/* Right: Nav links */}
          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="font-mono text-xs uppercase tracking-wider text-gray-400 hover:text-cyan-300 transition-colors duration-300"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5 flex items-center justify-between">
          <p className="text-gray-400 font-mono text-xs">
            &copy; {currentYear} Hammad ul Hasan. All rights reserved.
          </p>
          <ScrollToTopButton />
        </div>
      </div>
    </footer>
  );
}
