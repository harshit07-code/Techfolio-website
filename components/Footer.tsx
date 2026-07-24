"use client";

import Image from "next/image";
import Link from "next/link";
import logo from "@/public/images/logo-dark.png";

export default function Footer() {
  return (
    <footer className="bg-primary text-on-primary pt-16 pb-12 mt-20 border-t border-primary-container">
      <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop">
        <div className="grid grid-cols-12 gap-8 pb-12 border-b border-neutral-800">
          {/* Brand Info */}
          <div className="col-span-12 lg:col-span-4 space-y-4">
            <Link href="/" className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
          
         <Image src={logo} alt="logo" width={130} height={100} />
            </Link>
            <p className="text-neutral-400 text-sm max-w-sm leading-relaxed">
              Architecting high-scale digital solutions, custom enterprise software, next-gen cloud platforms, and intelligent AI applications.
            </p>
            <div className="flex gap-4 pt-2">
              <Link href="#" className="w-10 h-10 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-400 hover:text-white hover:border-secondary transition-colors">
                <span className="material-symbols-outlined text-lg">share</span>
              </Link>
              <Link href="#" className="w-10 h-10 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-400 hover:text-white hover:border-secondary transition-colors">
                <span className="material-symbols-outlined text-lg">code</span>
              </Link>
              <Link href="mailto:techfolio.tech@gmail.com" className="w-10 h-10 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-400 hover:text-white hover:border-secondary transition-colors">
                <span className="material-symbols-outlined text-lg">mail</span>
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-span-6 sm:col-span-3 lg:col-span-2 space-y-3">
            <h4 className="text-white font-semibold text-sm tracking-wider uppercase">Navigation</h4>
            <ul className="space-y-2 text-sm text-neutral-400">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors">Our Services</Link></li>
              <li><Link href="/portfolio" className="hover:text-white transition-colors">Portfolio</Link></li>
            </ul>
          </div>

          {/* Core Capabilities */}
          <div className="col-span-6 sm:col-span-3 lg:col-span-3 space-y-3">
            <h4 className="text-white font-semibold text-sm tracking-wider uppercase">Capabilities</h4>
            <ul className="space-y-2 text-sm text-neutral-400">
              <li><Link href="/services" className="hover:text-white transition-colors">Custom Software Development</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors">Web & Mobile Platforms</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors">AI & Machine Learning</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors">Cloud & DevOps Architecture</Link></li>
            </ul>
          </div>

          {/* Newsletter Subscription */}
          <div className="col-span-12 sm:col-span-6 lg:col-span-3 space-y-3">
            <h4 className="text-white font-semibold text-sm tracking-wider uppercase">Stay Updated</h4>
            <p className="text-neutral-400 text-xs leading-relaxed">
              Subscribe to Techfolio insights on cloud engineering and AI architecture.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-neutral-900 border border-neutral-800 text-white placeholder-neutral-500 text-xs px-4 py-2.5 rounded-lg focus:outline-none focus:border-secondary"
              />
              <button
                type="submit"
                className="bg-secondary hover:bg-blue-600 text-white text-xs font-semibold px-4 py-2.5 rounded-lg transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-neutral-500 gap-4">
          <p>© {new Date().getFullYear()} Techfolio Inc. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-neutral-300">Privacy Policy</a>
            <a href="#" className="hover:text-neutral-300">Terms of Service</a>
            <a href="#" className="hover:text-neutral-300">Security</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
