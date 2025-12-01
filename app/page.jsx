"use client";

import { useEffect, useRef } from 'react';

export default function Home() {
  const skillBarsRef = useRef([]);

  useEffect(() => {
    // Animate skill bars on scroll
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = skillBarsRef.current.indexOf(entry.target);
            if (index !== -1) {
              setTimeout(() => {
                entry.target.style.width = `${85 + Math.random() * 15}%`;
              }, 100 + index * 100);
            }
          }
        });
      },
      { threshold: 0.5 }
    );

    skillBarsRef.current.forEach((bar) => {
      if (bar) observer.observe(bar);
    });

    return () => {
      skillBarsRef.current.forEach((bar) => {
        if (bar) observer.unobserve(bar);
      });
    };
  }, []);

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">

      {/* Hero Section with Background Image - Removed unwanted effects */}
      <section
        className="relative bg-cover bg-center bg-no-repeat py-32 sm:py-24 xs:py-20 text-center text-white overflow-hidden"
        style={{ backgroundImage: "url('/code.jpg')" }}
      >
        {/* Removed gradient overlay */}
        <div className="relative z-10 max-w-6xl mx-auto px-6 py-32 sm:py-24 xs:py-16">
          <div>
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Welcome to My <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Portfolio</span>
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl max-w-3xl mx-auto mb-8 text-gray-200">
              I craft exceptional digital experiences with modern web technologies
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-10">
              <a 
                href="#projects" 
                className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full font-semibold hover:from-blue-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                View My Work
              </a>
              <a 
                href="#contact" 
                className="px-8 py-3 bg-transparent border-2 border-white rounded-full font-semibold hover:bg-white/10 transform hover:scale-105 transition-all duration-300"
              >
                Get In Touch
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="max-w-6xl mx-auto py-16 sm:py-24 px-6">
        <div className="relative">
          {/* Removed blur effect */}
          <div className="bg-white rounded-2xl p-8 sm:p-12 shadow-2xl">
            <div className="text-center mb-10">
              <span className="inline-block px-4 py-1 bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 rounded-full text-sm font-semibold mb-4">
                ABOUT ME
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-gray-800">
                Passionate <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500">Front-End Developer</span>
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <div>
                <p className="text-gray-600 leading-relaxed text-lg mb-6">
                  I specialize in creating modern, high-performance web applications using cutting-edge technologies like React, Next.js, and Tailwind CSS. With a keen eye for design and a passion for clean code, I transform complex problems into elegant solutions.
                </p>
                <p className="text-gray-600 leading-relaxed text-lg">
                  My approach combines technical expertise with user-centered design principles to deliver seamless digital experiences that drive results and exceed expectations.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-xl border border-purple-100">
                  <div className="text-3xl font-bold text-purple-600 mb-2">2+</div>
                  <div className="text-gray-700 font-medium">Years Experience</div>
                </div>
                <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-6 rounded-xl border border-blue-100">
                  <div className="text-3xl font-bold text-blue-600 mb-2">50+</div>
                  <div className="text-gray-700 font-medium">Projects Completed</div>
                </div>
                <div className="bg-gradient-to-br from-green-50 to-teal-50 p-6 rounded-xl border border-green-100">
                  <div className="text-3xl font-bold text-green-600 mb-2">100%</div>
                  <div className="text-gray-700 font-medium">Client Satisfaction</div>
                </div>
                <div className="bg-gradient-to-br from-orange-50 to-red-50 p-6 rounded-xl border border-orange-100">
                  <div className="text-3xl font-bold text-orange-600 mb-2">24/7</div>
                  <div className="text-gray-700 font-medium">Available</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-16 sm:py-24 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1 bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-700 rounded-full text-sm font-semibold mb-4">
              SKILLS & EXPERTISE
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-gray-800">
              Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">Proficiency</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Mastery of modern web technologies and frameworks
            </p>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5">
            {[
              { name: "HTML5", color: "from-orange-500 to-red-500", icon: "🅷" },
              { name: "CSS3", color: "from-blue-500 to-indigo-500", icon: "🅲" },
              { name: "JavaScript", color: "from-yellow-500 to-orange-500", icon: "🄹" },
              { name: "React.js", color: "from-cyan-500 to-blue-500", icon: "⚛" },
              { name: "Next.js", color: "from-gray-700 to-gray-900", icon: "▲" },
              { name: "Tailwind CSS", color: "from-teal-500 to-emerald-500", icon: "🎨" },
              { name: "TypeScript", color: "from-blue-600 to-blue-800", icon: "🆃" },
              { name: "GitHub", color: "from-gray-600 to-gray-800", icon: "🐙" },
            ].map((skill, index) => (
              <div
                key={skill.name}
                className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
              >
                {/* Removed background gradient circle */}
                <div className="relative z-10">
                  <div className="text-4xl mb-4">{skill.icon}</div>
                  <h3 className="text-lg font-bold text-gray-800 mb-2">{skill.name}</h3>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div 
                      className={`h-full bg-gradient-to-r ${skill.color} rounded-full transition-all duration-1000`}
                      style={{ width: '0%' }}
                      ref={(el) => {
                        if (el) {
                          skillBarsRef.current[index] = el;
                        }
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="max-w-6xl mx-auto py-16 sm:py-24 px-6">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 bg-gradient-to-r from-green-100 to-emerald-100 text-green-700 rounded-full text-sm font-semibold mb-4">
            PORTFOLIO
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-gray-800">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-500">Projects</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            A showcase of my recent work and contributions
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              title: "Wikinstape",
              description: "A modern social media analytics platform with real-time data visualization and interactive dashboards.",
              gradient: "from-indigo-500 to-purple-600",
              tags: ["Next.js", "Tailwind", "Chart.js"],
              link: "/projects"
            },
            {
              title: "Primepay",
              description: "Full-stack payment processing solution with secure authentication and comprehensive financial dashboards.",
              gradient: "from-green-500 to-teal-600",
              tags: ["React", "Node.js", "MongoDB"],
              link: "/projects"
            },
            {
              title: "Portfolio Pro",
              description: "Modern portfolio template with dynamic animations, dark mode, and CMS integration capabilities.",
              gradient: "from-pink-500 to-rose-600",
              tags: ["Next.js 14", "Framer Motion", "Sanity"],
              link: "/projects"
            }
          ].map((project, index) => (
            <div
              key={project.title}
              className="group relative overflow-hidden rounded-2xl bg-white shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
            >
              <div className={`h-2 bg-gradient-to-r ${project.gradient}`}></div>
              <div className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold text-gray-800">{project.title}</h3>
                  <div className="text-3xl opacity-20 group-hover:opacity-40 transition-opacity">0{index + 1}</div>
                </div>
                <p className="text-gray-600 mb-6 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tags.map(tag => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  href={project.link}
                  className="inline-flex items-center text-gray-800 font-semibold group/link hover:text-gray-900"
                >
                  View Project Details
                  <svg 
                    className="w-5 h-5 ml-2 transform group-hover/link:translate-x-2 transition-transform" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <a
            href="/projects"
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-gray-800 to-gray-900 text-white rounded-full font-semibold hover:from-gray-900 hover:to-black transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            View All Projects
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 sm:py-24 bg-gradient-to-br from-gray-900 to-gray-800">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1 bg-gradient-to-r from-blue-100/20 to-cyan-100/20 text-blue-300 rounded-full text-sm font-semibold mb-4">
              GET IN TOUCH
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-white">
              Let's <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Build</span> Together
            </h2>
            <p className="text-gray-300 max-w-2xl mx-auto text-lg">
              Have a project in mind? I'd love to hear about it
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-xl">
                  <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89-4.26a2 2 0 012.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Email</h3>
                  <a 
                    href="mailto:aleemmalik7786@gmail.com" 
                    className="text-blue-300 hover:text-blue-200 transition-colors break-all"
                  >
                    aleemmalik7786@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-3 bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-xl">
                  <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Phone</h3>
                  <a 
                    href="tel:+916398523316" 
                    className="text-green-300 hover:text-green-200 transition-colors"
                  >
                    +91 6398523316
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-3 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-xl">
                  <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Location</h3>
                  <p className="text-gray-300">Noida Sector 62, India</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-800 rounded-2xl p-8 border border-gray-700">
              <form className="space-y-6">
                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-2">Your Name</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-2">Your Email</label>
                  <input 
                    type="email" 
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-2">Message</label>
                  <textarea 
                    rows={4}
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    placeholder="Tell me about your project..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-cyan-700 transform hover:scale-[1.02] transition-all duration-300"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 border-t border-gray-800 py-8">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-6 md:mb-0">
              <div className="text-2xl font-bold text-white">Aleem Malik</div>
              <p className="text-gray-400 mt-2">Front-End Developer & UI/UX Enthusiast</p>
            </div>
            <div className="flex space-x-6">
              {["LinkedIn", "GitHub", "Twitter", "Dribbble"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
            © {new Date().getFullYear()} Aleem Malik. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}