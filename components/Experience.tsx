const experiences = [
  {
    role: "Software Engineer Intern",
    company: "NHPC Limited",
    location: "Faridabad, India",
    duration: "January 2024 - April 2024",
    description:
      "Worked on a dashboard application for industrial engineering and HR-related workflows.",
    responsibilities: [
      "Developed application interfaces using Flutter and Dart.",
      "Used Provider for state management and integrated charts for data visualization.",
      "Worked with role-based access control and application workflows.",
      "Gained exposure to backend integration, databases, and collaborative development.",
    ],
    technologies: [
      "Flutter",
      "Dart",
      "Provider",
      "Node.js",
      "SQL",
      "Oracle",
      "Git",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="px-6 py-32">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-16">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-violet-400">
            Where I've Worked
          </p>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Professional <span className="text-violet-500">Experience.</span>
          </h2>
        </div>

        {/* Experience Timeline */}
        <div className="relative border-l border-violet-500/30 pl-8 sm:pl-10">
          {experiences.map((experience) => (
            <article key={experience.company} className="relative">
              {/* Timeline Marker */}
              <span className="absolute -left-9.25 top-50 h-4 w-4 rounded-full border-4 border-[#09090b] bg-violet-500 sm:-left-11.25" />

              <div className="rounded-2xl border border-white/10 bg-white/3 p-7 sm:p-9">
                <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div>
                    <h3 className="text-2xl font-semibold text-white">
                      {experience.role}
                    </h3>

                    <p className="mt-2 text-lg text-violet-400">
                      {experience.company}
                    </p>

                    <p className="mt-1 text-sm text-zinc-500">
                      {experience.location}
                    </p>
                  </div>

                  <span className="w-fit rounded-full border border-white/10 px-4 py-2 text-xs text-zinc-400">
                    {experience.duration}
                  </span>
                </div>

                <p className="mb-6 leading-relaxed text-zinc-400">
                  {experience.description}
                </p>

                <ul className="mb-8 space-y-3">
                  {experience.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-sm leading-relaxed text-zinc-400"
                    >
                      <span className="text-violet-400">▹</span>
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {experience.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-lg border border-violet-500/20 bg-violet-500/10 px-3 py-2 text-xs text-violet-300"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
