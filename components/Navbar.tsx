"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Our Services", href: "/services" },
    { name: "Portfolio", href: "/portfolio" },
  ];

  return (
    <nav className="bg-surface/90 backdrop-blur-md text-primary sticky top-0 z-50 shadow-sm border-b border-surface-container/50">
      <div className="flex justify-between items-center w-full px-6 md:px-margin-desktop py-4 max-w-container-max mx-auto">
        <Link href="/" className="text-2xl font-bold tracking-tight text-primary flex items-center gap-2">
          <span className="bg-secondary text-white w-8 h-8 rounded-lg flex items-center justify-center text-lg font-black">T</span>
          Techfolio
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8 font-medium text-sm">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`transition-colors duration-200 py-1 ${
                  isActive
                    ? "text-secondary font-bold border-b-2 border-secondary"
                    : "text-on-surface-variant hover:text-secondary"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>

        {/* CTA Button */}
        <div className="hidden md:flex items-center gap-4">
          <Link
            href="/#contact"
            className="bg-primary hover:bg-neutral-800 text-on-primary px-5 py-2.5 rounded-full text-sm font-semibold active:scale-95 transition-all duration-200 shadow-sm hover:shadow"
          >
            Start Your Project
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-on-surface hover:bg-surface-container rounded-lg"
          aria-label="Toggle Menu"
        >
          <span className="material-symbols-outlined">{mobileMenuOpen ? "close" : "menu"}</span>
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-surface border-b border-surface-container px-6 py-4 space-y-3">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block py-2 text-base ${
                  isActive ? "text-secondary font-bold" : "text-on-surface-variant hover:text-secondary"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
          <div className="pt-2">
            <Link
              href="/#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-center bg-primary text-on-primary px-5 py-2.5 rounded-full text-sm font-semibold"
            >
              Start Your Project
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
