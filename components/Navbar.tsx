"use client";
import { useState } from "react";

const navLinks = ["Home", "Services", "Courses", "Portfolio", "About"];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 px-6 md:px-12 py-4 flex items-center justify-between">
      {/* Logo */}
      <a
        href="#"
        className="text-xl tracking-tight"
        style={{ fontFamily: "var(--font-syne)", fontWeight: 800 }}
      >
        <span className="text-brand-red">dev</span>agency
      </a>

      {/* Desktop links */}
      <ul className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
        {navLinks.map((link) => (
          <li key={link}>
            <a
              href="#"
              className="hover:text-brand-red transition-colors duration-200"
            >
              {link}
            </a>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <button className="hidden md:block bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-5 py-2 rounded-lg transition-all duration-200 hover:-translate-y-0.5 shadow-md">
        Contact Us
      </button>

      {/* Hamburger */}
      <button
        className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        <span className="block w-5 h-0.5 bg-gray-800 mb-1.5 transition-transform"></span>
        <span className="block w-5 h-0.5 bg-gray-800 mb-1.5 transition-transform"></span>
        <span className="block w-5 h-0.5 bg-gray-800 transition-transform"></span>
      </button>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="absolute top-full left-0 w-full bg-white border-b border-gray-100 shadow-lg md:hidden animate-fade-up">
          <ul className="flex flex-col py-3">
            {navLinks.map((link) => (
              <li key={link}>
                <a
                  href="#"
                  className="block px-6 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:text-brand-red transition-colors"
                >
                  {link}
                </a>
              </li>
            ))}
            <li className="px-6 py-3">
              <button className="w-full bg-blue-600 text-white text-sm font-medium px-5 py-2.5 rounded-lg shadow-md transition-all duration-200 hover:-translate-y-0.5">
                Contact Us
              </button>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}