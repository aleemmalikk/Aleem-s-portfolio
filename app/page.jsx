"use client";

import Link from "next/link";

export default function HomePage() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      <div className="flex flex-col md:flex-row items-center gap-12">

        {/* LEFT SIDE – TEXT */}
        <div className="flex-1">
          <h1 className="text-5xl font-bold mb-6">
            Hi, I'm <span className="text-blue-600">Your Name</span>
          </h1>

          <p className="text-lg text-gray-700 max-w-2xl">
            I build fast, modern and responsive web applications using Next.js,
            React.js and Tailwind CSS. Check out my work and get in touch.
          </p>

          {/* Buttons */}
        
        </div>

        {/* RIGHT SIDE – IMAGE */}
        <div className="flex-1 flex justify-center">
          <img
            src="/web.jpg"
            alt="Profile"
            className="w-80 h-80 object-cover rounded-2xl shadow-lg"
          />
        </div>

      </div>

      {/* OTHER SECTIONS WILL COME BELOW */}
      <div className="mt-20 space-y-20">
        {/* Sections will go here */}
      </div>
    </section>
  );
}
