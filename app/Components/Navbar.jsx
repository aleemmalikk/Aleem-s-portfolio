"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full bg-gradient-to-r from-blue-600 via-blue-700 to-blue-900 text-white shadow fixed top-0 left-0 z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">

        {/* Logo + Text */}
        <Link href="/" className="flex items-center gap-2">
          <img
            src="/web.jpg" // Replace with your logo path
            alt="Logo"
            className="w-10 h-10 object-contain"
          />
          <span className="text-2xl font-bold">MyPortfolio</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 text-white font-medium">
          <Link href="/home" className="hover:text-gray-200 transition">Home</Link>
          <Link href="/about" className="hover:text-gray-200 transition">About</Link>
          <Link href="/projects" className="hover:text-gray-200 transition">Projects</Link>
          <Link href="/contact" className="hover:text-gray-200 transition">Contact Me</Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-3xl text-white"
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-gradient-to-r from-blue-600 via-blue-700 to-blue-900 px-6 py-4 space-y-4 text-white font-medium shadow-inner">
          <Link href="/" onClick={() => setOpen(false)} className="block">Home</Link>
          <Link href="/about" onClick={() => setOpen(false)} className="block">About</Link>
          <Link href="/projects" onClick={() => setOpen(false)} className="block">Projects</Link>
          <Link href="/contact" onClick={() => setOpen(false)} className="block">Contact</Link>
        </div>
      )}
    </nav>
  );
}
