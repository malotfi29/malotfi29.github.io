const projects = [
  {
    title: "Turino",
    description:
      "A full-featured tour booking app with OTP authentication, user dashboard, and search by date, origin & destination.Used Next.js API routes as a secure layer between the frontend and backend.",
    tech: ["Next.js","API Routes", "CSS"],

    color: "from-[#2d1b69] to-[#c77dff]",
    github: "https://github.com/malotfi29/final_project-turino",
  },
  {
    title: "Warehouse Admin Panel",
    description:
      "An admin dashboard for managing e-commerce products with React Query, React Hook Form, and Yup validation.",
    tech: ["React", "React Query"],

    color: "from-[#1a0533] to-[#ff6eb4]",
    github: "https://github.com/malotfi29/negar-lotfi_week19",
  },
  {
    title: "Giahland",
    description:
      "An online flower shop with product search, shopping cart, and localStorage for saving cart data.",
    tech: ["React", "Tailwind"],

    color: "from-[#0d0d0d] to-[#c77dff]",
    github: "https://github.com/malotfi29/giahland",
  },
  {
    title: "Rick & Morty Explorer",
    description:
      "A character explorer app using the Rick and Morty API with search and filter functionality.",
    tech: ["React"],

    color: "from-[#2d1b69] to-[#ff6eb4]",
    github: "https://github.com/malotfi29/rick-and-morty",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-24 min-h-150 flex items-center justify-center text-center px-8 "
    >
      <div className="max-w-5xl mx-auto flex flex-col  gap-6">
        <h2 className="text-4xl font-extrabold text-center mb-16 text-violet-600">
          Projects
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-white rounded-3xl shadow-md overflow-hidden hover:shadow-xl transition-shadow"
            >
              <div
                className={`bg-linear-to-br ${project.color} h-16 flex items-center justify-center`}
              >
                <h3 className="text-white text-2xl font-bold tracking-wide">
                  {project.title}
                </h3>
              </div>

              <div className=" flex flex-col min-h-32 justify-between ">
                <p
                  style={{ padding: "8px" }}
                  className="text-gray-500 text-left text-m  leading-relaxed"
                >
                  {project.description}
                </p>

                <div
                  className="flex flex-wrap gap-2 mb-4"
                  style={{ padding: "8px" }}
                >
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      style={{ padding: "5px" }}
                      className="px-3 py-1 bg-violet-100 text-violet-600 rounded-full text-xs font-semibold"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <a
                  href={project.github}
                  target="_blank"
                  style={{ padding: "8px" }}
                  className="inline-block px-5 py-2 bg-linear-to-r from-[#c77dff] to-[#ff6eb4] text-white  text-sm font-semibold hover:scale-105 transition-transform"
                >
                  View on GitHub
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
