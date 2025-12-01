"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  // Resume download handler
  const handleResumeDownload = () => {
    // You can change this to your actual resume file path
    const resumeUrl = "/Aleem_Malik.pdf"; // Make sure to add your resume file in public folder
    const link = document.createElement("a");
    link.href = resumeUrl;
    link.download = "Aleem_Malik_Frontend_Developer_Resume.pdf"; // Custom download filename
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <nav className="w-full bg-gradient-to-r from-blue-600 via-blue-700 to-blue-900 text-white shadow-lg fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 md:px-6 py-4">

        {/* Logo + Text (completely left) */}
        <Link href="/" className="flex items-center gap-2 hover:opacity-90 transition-opacity">
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white">
            <img
              src="/web.jpg" // Replace with your logo/path
              alt="Aleem Malik"
              className="w-full h-full object-cover"
            />
          </div>
          <span className="text-2xl font-bold">Aleem Malik</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 text-white font-medium items-center">
          <Link href="/" className="hover:text-blue-200 transition hover:scale-105">Home</Link>
          <Link href="/#about" className="hover:text-blue-200 transition hover:scale-105">About</Link>
          <Link href="/#projects" className="hover:text-blue-200 transition hover:scale-105">Projects</Link>
          <Link href="/#contact" className="hover:text-blue-200 transition hover:scale-105">Contact</Link>
          
          {/* Resume Button */}
          <button
            onClick={handleResumeDownload}
            className="px-6 py-2 bg-white text-blue-700 font-semibold rounded-full hover:bg-blue-50 hover:scale-105 transition-all duration-300 shadow-md hover:shadow-lg flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Resume
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-3xl text-white hover:text-blue-200 transition"
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-gradient-to-b from-blue-700 to-blue-900 px-6 py-6 space-y-4 text-white font-medium shadow-inner">
          <Link 
            href="/" 
            onClick={() => setOpen(false)} 
            className="block py-2 hover:text-blue-200 transition border-b border-blue-500/30"
          >
            Home
          </Link>
          <Link 
            href="/#about" 
            onClick={() => setOpen(false)} 
            className="block py-2 hover:text-blue-200 transition border-b border-blue-500/30"
          >
            About
          </Link>
          <Link 
            href="/#projects" 
            onClick={() => setOpen(false)} 
            className="block py-2 hover:text-blue-200 transition border-b border-blue-500/30"
          >
            Projects
          </Link>
          <Link 
            href="/#contact" 
            onClick={() => setOpen(false)} 
            className="block py-2 hover:text-blue-200 transition border-b border-blue-500/30"
          >
            Contact
          </Link>
          
          {/* Resume Button in Mobile Menu */}
          <button
            onClick={() => {
              handleResumeDownload();
              setOpen(false);
            }}
            className="w-full mt-4 py-3 bg-white text-blue-700 font-semibold rounded-lg hover:bg-blue-50 transition flex items-center justify-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Download Resume
          </button>
        </div>
      )}
    </nav>
  );
}