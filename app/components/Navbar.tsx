"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Mood Check-In", href: "/mood-checkin" },
  ];

  return (
    <nav 
      className="fixed top-0 left-0 right-0 h-[64px] z-50 flex items-center justify-between px-6 md:px-10"
      style={{
        background: 'rgba(250,250,245,0.85)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(99,153,34,0.12)'
      }}
    >
      <Link href="/" className="font-heading text-[1.3rem] text-[#1A1A0F]">
        Healthy<span className="text-[#3B6D11]">Sip.</span>
      </Link>

      {/* Desktop Nav */}
      <div className="hidden md:flex items-center gap-8">
        <div className="flex gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`text-[14px] font-sans transition-colors duration-200 hover:text-[#3B6D11] ${
                pathname === link.href ? "text-[#3B6D11]" : "text-[#6B6B58]"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>
        <div className="flex gap-3">
          <Link 
            href="/login"
            className="bg-transparent text-[#6B6B58] border-[1.5px] border-black/15 rounded-full px-5 py-2 text-[14px] font-sans font-medium transition-all duration-200 hover:border-[#3B6D11] hover:text-[#3B6D11]"
          >
            Masuk
          </Link>
          <Link 
            href="/register"
            className="bg-[#3B6D11] text-white border-none rounded-full px-5 py-2 text-[14px] font-sans font-medium transition-all duration-200 hover:bg-[#2D5016] hover:-translate-y-[1px]"
            style={{ boxShadow: '0 4px 16px rgba(59,109,17,0.25)' }}
          >
            Daftar
          </Link>
        </div>
      </div>

      {/* Mobile Toggle */}
      <button
        className="md:hidden p-2 text-dark"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        aria-label="Toggle menu"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          {isMobileMenuOpen ? (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          ) : (
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-[64px] left-0 w-full bg-cream shadow-card py-6 px-6 flex flex-col gap-4 border-b border-primary/10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`block py-2 text-base font-medium ${
                pathname === link.href ? "text-[#3B6D11]" : "text-[#6B6B58]"
              }`}
            >
              {link.name}
            </Link>
          ))}
          <div className="h-px bg-primary/10 my-2" />
          <Link 
            href="/login" 
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex justify-center items-center w-full bg-transparent text-[#6B6B58] border-[1.5px] border-black/15 rounded-full px-5 py-3 text-[14px] font-sans font-medium"
          >
            Masuk
          </Link>
          <Link 
            href="/register" 
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex justify-center items-center w-full bg-[#3B6D11] text-white border-none rounded-full px-5 py-3 text-[14px] font-sans font-medium shadow-[0_4px_16px_rgba(59,109,17,0.25)]"
          >
            Daftar
          </Link>
        </div>
      )}
    </nav>
  );
}
