"use client";

export default function Home() {
  return (
    <div className="w-full">

      {/* Hero Section with Background Image */}
      <section
        className="bg-cover bg-center bg-no-repeat py-32 sm:py-24 xs:py-20 text-center text-white"
        style={{ backgroundImage: "url('/code.jpg')" }}
      >
        <div className="bg-black/50 py-32 sm:py-24 xs:py-16 px-6">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
            Welcome to My Portfolio
          </h1>
          <p className="text-base sm:text-lg md:text-xl max-w-2xl mx-auto">
            I am a Front-End Developer specializing in building modern, high-performance web applications.
          </p>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="max-w-6xl mx-auto py-16 sm:py-20 px-6 sm:px-4">
        <div className="bg-gradient-to-r from-purple-50 to-purple-100 rounded-xl p-6 sm:p-10 shadow-lg hover:shadow-xl transition">
          <h2 className="text-2xl sm:text-3xl md:text-3xl font-bold mb-4 sm:mb-6 text-purple-700 text-center">About Me</h2>
          <p className="text-gray-700 leading-7 sm:leading-8 text-center text-base sm:text-lg md:text-lg">
            I am a dedicated Front-End Developer with expertise in React, Next.js, and modern web technologies. 
            I specialize in building clean, responsive, and highly performant web applications that provide 
            exceptional user experiences. My focus is on writing maintainable code and creating intuitive, 
            user-friendly interfaces that align with business goals and design principles.
          </p>
        </div>
      </section>

      {/* Skills Section */}
      <section className="bg-gray-50 py-16 sm:py-20 px-6 sm:px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-3xl font-bold mb-8 sm:mb-10 text-center">Skills</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6 text-white">
            <div className="p-4 sm:p-6 rounded-xl text-center bg-gradient-to-r from-blue-400 to-indigo-500 shadow-lg transform hover:scale-105 transition">
              HTML5
            </div>
            <div className="p-4 sm:p-6 rounded-xl text-center bg-gradient-to-r from-green-400 to-teal-500 shadow-lg transform hover:scale-105 transition">
              CSS3
            </div>
            <div className="p-4 sm:p-6 rounded-xl text-center bg-gradient-to-r from-yellow-400 to-orange-500 shadow-lg transform hover:scale-105 transition">
              JavaScript
            </div>
            <div className="p-4 sm:p-6 rounded-xl text-center bg-gradient-to-r from-cyan-400 to-blue-500 shadow-lg transform hover:scale-105 transition">
              React.js
            </div>
            <div className="p-4 sm:p-6 rounded-xl text-center bg-gradient-to-r from-purple-400 to-pink-500 shadow-lg transform hover:scale-105 transition">
              Next.js
            </div>
            <div className="p-4 sm:p-6 rounded-xl text-center bg-gradient-to-r from-teal-400 to-green-500 shadow-lg transform hover:scale-105 transition">
              Tailwind CSS
            </div>
            <div className="p-4 sm:p-6 rounded-xl text-center bg-gradient-to-r from-gray-400 to-gray-600 shadow-lg transform hover:scale-105 transition">
              GitHub
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="max-w-6xl mx-auto py-16 sm:py-20 px-6 sm:px-4">
        <h2 className="text-2xl sm:text-3xl md:text-3xl font-bold mb-8 sm:mb-10 text-center">Projects</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
          <div className="border rounded-xl p-4 sm:p-6 shadow-lg bg-gradient-to-br from-indigo-50 to-indigo-100 hover:from-indigo-100 hover:to-indigo-200 transform hover:scale-105 transition">
            <h3 className="text-lg sm:text-xl font-semibold mb-2 text-indigo-700">Wikinstape</h3>
            <p className="text-gray-600 mb-4 text-sm sm:text-base">
              A modern web app built with Next.js and Tailwind CSS.
            </p>
            <a href="/projects" className="text-indigo-600 font-medium hover:underline text-sm sm:text-base">View Details</a>
          </div>

          <div className="border rounded-xl p-4 sm:p-6 shadow-lg bg-gradient-to-br from-green-50 to-green-100 hover:from-green-100 hover:to-green-200 transform hover:scale-105 transition">
            <h3 className="text-lg sm:text-xl font-semibold mb-2 text-green-700">Primepay</h3>
            <p className="text-gray-600 mb-4 text-sm sm:text-base">
              A full-stack project with authentication and dashboards.
            </p>
            <a href="/projects" className="text-green-600 font-medium hover:underline text-sm sm:text-base">View Details</a>
          </div>

          <div className="border rounded-xl p-4 sm:p-6 shadow-lg bg-gradient-to-br from-pink-50 to-pink-100 hover:from-pink-100 hover:to-pink-200 transform hover:scale-105 transition">
            <h3 className="text-lg sm:text-xl font-semibold mb-2 text-pink-700">Aleem's Portfolio</h3>
            <p className="text-gray-600 mb-4 text-sm sm:text-base">
              Mobile-friendly UI with reusable components.
            </p>
            <a href="/projects" className="text-pink-600 font-medium hover:underline text-sm sm:text-base">View Details</a>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="bg-gradient-to-r from-blue-50 to-blue-100 py-16 sm:py-20 px-6 sm:px-4">
        <div className="max-w-3xl mx-auto text-center bg-white rounded-2xl shadow-lg p-6 sm:p-10 hover:shadow-xl transition">
          <h2 className="text-2xl sm:text-3xl md:text-3xl font-bold mb-4 sm:mb-6 text-blue-700">Contact Me</h2>
          
          <p className="text-gray-700 mb-3 text-sm sm:text-base">
            <span className="font-semibold text-blue-600">Name:</span> Aleem Malik
          </p>
          <p className="text-gray-700 mb-3 text-sm sm:text-base">
            <span className="font-semibold text-blue-600">Email:</span>{" "}
            <a href="mailto:aleemmalik7786@gmail.com" className="text-blue-700 hover:underline break-all">
              aleemmalik7786@gmail.com
            </a>
          </p>
          <p className="text-gray-700 mb-3 text-sm sm:text-base">
            <span className="font-semibold text-blue-600">Phone:</span>{" "}
            <a href="tel:+916398523316" className="text-blue-700 hover:underline">
              +91 6398523316
            </a>
          </p>
          <p className="text-gray-700 mb-3 text-sm sm:text-base">
            <span className="font-semibold text-blue-600">Location:</span> Noida Sector 62
          </p>

          <p className="text-gray-600 mt-4 sm:mt-6 text-sm sm:text-base">
            Feel free to connect with me on social media or send me an email. I'm always open to new opportunities and collaborations.
          </p>
        </div>
      </section>

    </div>
  );
}
 