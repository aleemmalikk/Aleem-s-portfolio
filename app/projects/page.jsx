"use client";

export default function ProjectsPage() {
  const projects = [
    {
      title: "Wikinstape",
      desc: "A modern and high-speed service platform with smooth UI and advanced features.",
      tech: "Next.js,HTML5,JS, Tailwind CSS, API Integration",
      link: "https://your-wikinstape-link.com",
      logo: "logo.png", // Replace with your logo
    },
    {
      title: "PrimePay",
      desc: "A secure and fast digital payment system with dashboard & analytics.",
      tech: "HTML5,Tailwind CSS, JS React, Payment APIs",
      link: "https://your-primepay-link.com",
      logo: "prime.jpeg", // Replace with your logo
    },
     {
      title: "Aleem's Portfolio",
      desc: "A secure and fast digital payment system with dashboard & analytics.",
      tech: "HTML5,Tailwind CSS, JS Next.js, ",
      link: "https://aleem-s-portfolio.vercel.app/",
      logo: "web.jpg", // Replace with your logo
    },
  ];

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8 text-center">Projects</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {projects.map((p, i) => (
          <div
            key={i}
            className="flex flex-col items-center p-6 sm:p-6 md:p-6 rounded-2xl shadow-lg bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-700 text-white hover:scale-[1.02] hover:shadow-2xl transition-all duration-300 w-full max-w-sm mx-auto"
          >
            {/* Logo */}
            <img
              src={p.logo}
              alt={`${p.title} logo`}
              className="w-16 sm:w-20 h-16 sm:h-20 mb-4 rounded-lg shadow-lg bg-white p-2 object-contain"
            />

            {/* Title */}
            <h2 className="text-xl sm:text-2xl font-bold mb-2 text-center">{p.title}</h2>

            {/* Description */}
            <p className="text-gray-200 text-sm sm:text-base mb-3 text-center">{p.desc}</p>

            {/* Tech Used */}
            <p className="text-xs sm:text-sm text-gray-300 mb-4 text-center">
              Tech Used: <span className="font-semibold">{p.tech}</span>
            </p>

            {/* Link Button */}
            <a
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-auto px-4 sm:px-6 py-2 sm:py-3 bg-white text-blue-700 font-semibold rounded-lg shadow hover:bg-gray-200 transition text-sm sm:text-base"
            >
              View Project
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
