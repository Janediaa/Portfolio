"use client";

import { Github, Linkedin, Mail, Heart } from "lucide-react";
import Link from "next/link";
import { portfolioData } from "@/data/portfolio";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <h3 className="font-bold text-2xl mb-2">
              {portfolioData.personal.name}
            </h3>
            <p className="text-slate-400 text-sm">
              {portfolioData.personal.subtitle}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {portfolioData.navigation.map((nav) => (
                <li key={nav.name}>
                  <Link
                    href={nav.href}
                    className="text-slate-400 hover:text-blue-400 transition-colors text-sm"
                  >
                    {nav.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-4">Contact</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href={`mailto:${portfolioData.personal.email}`}
                  className="text-slate-400 hover:text-blue-400 transition-colors text-sm"
                >
                  Email
                </Link>
              </li>
              <li>
                <Link
                  href={`tel:${portfolioData.personal.phone}`}
                  className="text-slate-400 hover:text-blue-400 transition-colors text-sm"
                >
                  Phone
                </Link>
              </li>
              <li className="text-slate-400 text-sm">
                {portfolioData.personal.location}
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Follow</h4>
            <div className="flex gap-3">
              <Link
                href={portfolioData.social[0].url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-blue-600 flex items-center justify-center transition-all duration-300"
                aria-label="GitHub"
              >
                <Github size={20} />
              </Link>
              <Link
                href={portfolioData.social[1].url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-blue-600 flex items-center justify-center transition-all duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </Link>
              <Link
                href={portfolioData.social[2].url}
                className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-blue-600 flex items-center justify-center transition-all duration-300"
                aria-label="Email"
              >
                <Mail size={20} />
              </Link>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-800 py-8" />

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          {/* Copyright */}
          <p className="text-slate-400 text-sm">
            © {currentYear} {portfolioData.personal.name}. All Rights Reserved.
          </p>

          {/* Made with love */}
          <div className="flex items-center gap-1 text-slate-400 text-sm">
            <span>Made with</span>
            <Heart size={16} className="text-red-500 fill-red-500" />
            <span>using Next.js & Tailwind</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
