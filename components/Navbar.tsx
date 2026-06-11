"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Download } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Determine active section
      const sections = portfolioData.navigation.map((nav) =>
        nav.href.substring(1)
      );

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = () => {
    setIsOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white shadow-md"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo */}
          <Link
            href="#home"
            className={`font-bold text-xl transition-all duration-300 ${
              isScrolled
                ? "text-slate-900"
                : "text-slate-900"
            }`}
          >
            AADI JAIN
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {portfolioData.navigation.map((nav) => {
              const sectionId = nav.href.substring(1);
              const isActive = activeSection === sectionId;

              return (
                <Link
                  key={nav.name}
                  href={nav.href}
                  className={`font-medium text-sm transition-all duration-300 relative group ${
                    isActive
                      ? "text-blue-600"
                      : isScrolled
                        ? "text-slate-600 hover:text-slate-900"
                        : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {nav.name}
                  <span
                    className={`absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 transition-all duration-300 ${
                      isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </div>

          {/* Desktop Resume Button */}
          <button
            className="hidden md:flex btn-primary gap-2"
            onClick={() => window.open("/Aadi_Jain_Resume_New.pdf", "_blank")}
          >
            <Download size={18} />
            Resume
          </button>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden flex items-center justify-center w-10 h-10 rounded-lg hover:bg-slate-100 transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <X size={24} className="text-slate-900" />
            ) : (
              <Menu size={24} className="text-slate-900" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden bg-white border-t border-slate-200 py-4 space-y-3">
            {portfolioData.navigation.map((nav) => {
              const sectionId = nav.href.substring(1);
              const isActive = activeSection === sectionId;

              return (
                <Link
                  key={nav.name}
                  href={nav.href}
                  className={`block px-4 py-2 rounded-lg font-medium transition-all ${
                    isActive
                      ? "text-blue-600 bg-blue-50"
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                  onClick={handleNavClick}
                >
                  {nav.name}
                </Link>
              );
            })}
            <button
              className="w-full btn-primary justify-center gap-2"
              onClick={() => {
                window.open("/Aadi_Jain_Resume_New.pdf", "_blank");
                handleNavClick();
              }}
            >
              <Download size={18} />
              Resume
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
