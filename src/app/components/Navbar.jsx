"use client";
import { useState } from "react";
import { Menu, X, Mail, Home, DollarSign, Users as UsersIcon, Info } from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Features", href: "#features", icon: Home },
    { name: "Pricing", href: "#pricing", icon: DollarSign },
    { name: "Who it’s for", href: "#who", icon: UsersIcon },
    { name: "How we work", href: "#how", icon: Info },
    { name: "Contact Us", href: "mailto:hellotriptribe@gmail.com", icon: Mail },
  ];

  return (
    <nav className="w-full bg-[rgba(18,20,48,0.95)] border-b border-gray-800 sticky top-0 z-20">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-14">
        {/* Logo */}
        <a href="#" className="text-xl font-extrabold tracking-tight text-sky-400 select-none">
          ezonboard
        </a>

        {/* Hamburger on mobile */}
        <button
          className="md:hidden flex items-center text-gray-300 hover:text-sky-300"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Desktop Nav */}
        <ul className="hidden md:flex gap-8 text-sm font-medium text-gray-200">
          {navLinks.map(({ name, href }) => (
            <li key={name}>
              <a href={href} className="hover:text-sky-300 transition">
                {name}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Mobile Menu Drawer */}
      {menuOpen && (
        <div className="md:hidden bg-[rgba(18,20,48,0.98)] px-4 pb-4 shadow-lg">
          <ul className="flex flex-col gap-3 mt-2 text-sm font-medium text-gray-200">
            {navLinks.map(({ name, href, icon: Icon }) => (
              <li key={name}>
                <a
                  href={href}
                  className="flex items-center gap-2 hover:text-sky-300 transition"
                  onClick={() => setMenuOpen(false)}
                >
                  <Icon size={16} className="text-sky-400" />
                  {name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
