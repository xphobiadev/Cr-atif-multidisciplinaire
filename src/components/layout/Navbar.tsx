"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "py-2" : "py-0"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between glass-strong rounded-b-2xl">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 via-violet-500 to-pink-500 flex items-center justify-center font-bold text-black">
            MB
          </div>
          <div className="hidden sm:block">
            <div className="font-bold text-sm">Mohamed Bouliani</div>
            <div className="text-[10px] text-cyan-300 mono uppercase tracking-widest">
              Creative Designer & DJ
            </div>
          </div>
        </Link>
        
        <ul className="hidden lg:flex items-center gap-8 text-sm font-medium">
          <li><Link className="nav-link" href="/#hero">Accueil</Link></li>
          <li><Link className="nav-link" href="/#about">À propos</Link></li>
          <li><Link className="nav-link" href="/#portfolio">Portfolio</Link></li>
          <li><Link className="nav-link" href="/#cases">Case Studies</Link></li>
          <li><Link className="nav-link" href="/#services">Services</Link></li>
          <li><Link className="nav-link" href="/#dj">DJ & Music</Link></li>
          <li><Link className="nav-link" href="/gallery">Galerie</Link></li>
          <li><Link className="nav-link" href="/#contact">Contact</Link></li>
        </ul>
        
        <Link
          href="/#contact"
          className="btn-primary px-5 py-2.5 rounded-xl text-sm hidden md:inline-flex items-center gap-2"
        >
          <i className="fa-solid fa-paper-plane"></i> Démarrer un projet
        </Link>
        <button
          className="lg:hidden text-2xl"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <i className="fa-solid fa-bars"></i>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden glass-strong mx-6 mt-2 rounded-2xl p-6 transition-all duration-300">
          <ul className="space-y-3 text-sm">
            <li><Link href="/#about" onClick={() => setIsMenuOpen(false)}>À propos</Link></li>
            <li><Link href="/#portfolio" onClick={() => setIsMenuOpen(false)}>Portfolio</Link></li>
            <li><Link href="/#cases" onClick={() => setIsMenuOpen(false)}>Case Studies</Link></li>
            <li><Link href="/#services" onClick={() => setIsMenuOpen(false)}>Services</Link></li>
            <li><Link href="/#dj" onClick={() => setIsMenuOpen(false)}>DJ & Music</Link></li>
            <li><Link href="/gallery" onClick={() => setIsMenuOpen(false)}>Galerie</Link></li>
            <li><Link href="/#contact" onClick={() => setIsMenuOpen(false)}>Contact</Link></li>
          </ul>
        </div>
      )}
    </nav>
  );
}

