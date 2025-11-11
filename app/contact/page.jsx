"use client";

export default function ContactPage() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-16 sm:px-4 xs:py-12">
      <div className="flex flex-col md:flex-row gap-8">

        {/* Left: Contact Info */}
        <div className="md:w-1/2 bg-gray-50 rounded-xl shadow-lg p-6 sm:p-8 flex flex-col justify-center">
          <h1 className="text-3xl sm:text-4xl md:text-4xl font-bold mb-6 sm:mb-8 text-blue-600 text-center md:text-left">
            Contact Me
          </h1>

          <div className="space-y-4 sm:space-y-6 text-gray-700 text-base sm:text-lg">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
              <span className="font-semibold text-blue-600 min-w-[80px]">Name:</span>
              <span>Aleem Malik</span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
              <span className="font-semibold text-blue-600 min-w-[80px]">Email:</span>
              <a href="mailto:aleemmalik7786@gmail.com" className="text-blue-700 hover:underline break-all">
                aleemmalik7786@gmail.com
              </a>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
              <span className="font-semibold text-blue-600 min-w-[80px]">Phone:</span>
              <a href="tel:+916398523316" className="text-blue-700 hover:underline">
                +91 6398523316
              </a>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
              <span className="font-semibold text-blue-600 min-w-[80px]">Location:</span>
              <span>Noida Sector 62</span>
            </div>

            <div className="mt-4 sm:mt-6">
              <p className="text-gray-600 text-sm sm:text-base">
                Feel free to connect with me on social media or send me an email. 
                I'm always open to new opportunities and collaborations.
              </p>
            </div>
          </div>
        </div>

        {/* Right: Image Card */}
        <div className="md:w-1/2 bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl shadow-lg flex items-center justify-center h-64 sm:h-80 md:h-auto overflow-hidden">
          <img 
            src="/web.jpg" 
            alt="Contact" 
            className="object-cover w-full h-full rounded-xl"
          />
        </div>

      </div>
    </section>
  );
}
