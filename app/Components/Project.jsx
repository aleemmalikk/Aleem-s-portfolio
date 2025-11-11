"use client";

export default function Project() {
  const projects = [
    {
      name: "Portfolio Website",
      desc: "A modern responsive portfolio using Next.js",
    },
    {
      name: "Admin Dashboard",
      desc: "Dashboard UI with API integration",
    },
  ];

  return (
    <section className="mt-10">
      <h2 className="text-3xl font-bold mb-6">Projects</h2>

      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((p, i) => (
          <div
            key={i}
            className="p-6 bg-gray-100 rounded-xl shadow hover:shadow-lg transition"
          >
            <h3 className="text-xl font-semibold mb-2">{p.name}</h3>
            <p className="text-gray-700">{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
