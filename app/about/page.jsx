export default function AboutPage() {
  return (
    <section className="max-w-5xl mx-auto px-6 py-16 sm:px-4 xs:py-12">
      {/* Page Heading */}
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8 text-center text-purple-700">
        About Me
      </h1>

      {/* Introduction */}
      <p className="text-base sm:text-lg md:text-xl text-gray-700 leading-relaxed text-center max-w-3xl mx-auto">
        I am a passionate Web Developer specializing in{" "}
        <span className="font-semibold text-purple-600">Next.js</span>,{" "}
        <span className="font-semibold text-purple-600">React</span>,{" "}
        <span className="font-semibold text-purple-600">Tailwind CSS</span>, and{" "}
        <span className="font-semibold text-purple-600">API Integration</span>. I create modern, clean, and responsive web applications that provide excellent user experiences.
      </p>

      {/* Skills & Experience Cards */}
      <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-8">
        {/* Skills Card */}
        <div className="p-6 sm:p-8 bg-gradient-to-br from-purple-100 to-purple-200 rounded-2xl shadow-lg hover:shadow-xl transition transform hover:-translate-y-1">
          <h2 className="text-lg sm:text-xl font-semibold mb-4 text-purple-700">
            Skills
          </h2>
          <ul className="list-disc list-inside text-gray-700 space-y-2 text-sm sm:text-base">
            <li>Next.js</li>
            <li>React.js</li>
            <li>Tailwind CSS</li>
            <li>API Integration</li>
          </ul>
        </div>

        {/* Experience Card */}
        <div className="p-6 sm:p-8 bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl shadow-lg hover:shadow-xl transition transform hover:-translate-y-1">
          <h2 className="text-lg sm:text-xl font-semibold mb-4 text-blue-700">
            Experience
          </h2>
          <p className="text-gray-700 text-sm sm:text-base">
            6+ months of professional experience building scalable and modern web applications with a focus on clean, maintainable code and excellent user interfaces.
          </p>
        </div>
      </div>
    </section>
  );
}
