const projects = [
  {
    number: "01",
    name: "CURVZ",
    category: "E-Commerce Platform",
    description:
      "A web development project focused on building an e-commerce experience.",
    technologies: ["React", "Node.js", "Express.js", "MongoDB"],
    status: "Project",
  },
  {
    number: "02",
    name: "Echo",
    category: "Real-Time Chat Application",
    description:
      "A chat application project exploring real-time communication and messaging.",
    technologies: ["React", "Node.js", "Socket.IO", "JWT"],
    status: "Project",
  },
  {
    number: "03",
    name: "Harmony",
    category: "Music Player",
    description:
      "A music player project focused on creating an engaging listening experience.",
    technologies: ["React", "JavaScript", "CSS"],
    status: "Project",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="px-6 py-32">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-16">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-violet-400">
            Things I've Created
          </p>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Featured <span className="text-violet-500">Projects.</span>
          </h2>

          <p className="mt-6 max-w-2xl leading-relaxed text-zinc-400">
            A selection of projects where I've explored ideas, experimented with
            technologies, and developed my software engineering skills.
          </p>
        </div>

        {/* Project Cards */}
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.number}
              className="group rounded-2xl border border-white/10 bg-white/3 p-7 transition duration-300 hover:-translate-y-1 hover:border-violet-500/40"
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="text-sm text-violet-400">
                  {project.number}
                </span>

                <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-zinc-400">
                  {project.status}
                </span>
              </div>

              <p className="mb-3 text-sm text-violet-400">{project.category}</p>

              <h3 className="mb-4 text-2xl font-semibold text-white transition group-hover:text-violet-300">
                {project.name}
              </h3>

              <p className="mb-8 min-h-12 text-sm leading-relaxed text-zinc-400">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-xs text-zinc-300"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
