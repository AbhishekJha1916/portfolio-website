const education = [
  {
    degree: "Master of Technology",
    specialization: "IC Design & Technology",
    institution:
      "Atal Bihari Vajpayee - Indian Institute of Information Technology and Management",
    shortName: "ABV-IIITM Gwalior",
    duration: "2024 - 2026",
    score: "CGPA: 8.42 / 10",
  },
  {
    degree: "Bachelor of Technology",
    specialization: "Computer Science & Engineering",
    institution: "Sikkim Manipal Institute of Technology",
    shortName: "SMIT",
    duration: "2020 - 2024",
    score: "CGPA: 8.24 / 10",
  },
];

export default function Education() {
  return (
    <section id="education" className="px-6 py-32">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mb-16">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-violet-400">
            Academic Background
          </p>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            My <span className="text-violet-500">Education.</span>
          </h2>

          <p className="mt-6 max-w-2xl leading-relaxed text-zinc-400">
            My academic journey and the foundations that shaped my understanding
            of technology and engineering.
          </p>
        </div>

        {/* Education Cards */}
        <div className="grid gap-6 md:grid-cols-2">
          {education.map((item, index) => (
            <article
              key={item.shortName}
              className="rounded-2xl border border-white/10 bg-white/3 p-8 transition duration-300 hover:-translate-y-1 hover:border-violet-500/40"
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="text-sm font-medium text-violet-400">
                  0{index + 1}
                </span>

                <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-zinc-400">
                  {item.duration}
                </span>
              </div>

              <h3 className="mb-2 text-2xl font-semibold text-white">
                {item.degree}
              </h3>

              <p className="mb-6 text-violet-400">{item.specialization}</p>

              <div className="border-t border-white/10 pt-6">
                <p className="font-medium text-zinc-200">{item.shortName}</p>

                <p className="mt-2 text-sm leading-relaxed text-zinc-500">
                  {item.institution}
                </p>

                <p className="mt-6 text-sm font-medium text-zinc-300">
                  {item.score}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
