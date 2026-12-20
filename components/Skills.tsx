const skillGroups = [
    {
        title: 'Frontend Development',
        description: 'Building responsive and interactive user interfaces using modern frontend technologies.',
        skills: ["HTML", "CSS", "JavaScript", "React", "Next.js", "Tailwind CSS"]
    },
    {
        title: 'Backend Development',
        description: 'Creating robust server-side applications and APIs to handle data and business logic.',
        skills: ["Node.js", "Express.js", "MongoDB", "SQL", "RESTful APIs"]
    },
    {
        title: 'Programming Languages',
        description: 'Proficient in multiple programming languages for various applications.',
        skills: ["Python", "Java", "Dart", "TypeScript"]
    },
    {
        title: 'Tools & Workflows',
        description: 'Utilizing essential tools and workflows for efficient development and collaboration.',
        skills: ["Git", "GitHub", "Docker", "CI/CD", "Agile Methodologies", "Postman"]
    },
];

export default function Skills() {
    return (
        <section id="skills" className="px-6 py-32">

            <div className="mx-auto max-w-7xl">

                {/* Heading */}
                <div className="mb-16">
                    <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-violet-400">
                        My Technical Toolkit
                    </p>

                    <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
                        Skills & <span className="text-violet-500">Technologies.</span>
                    </h2>

                    <p className="mt-6 max-w-2xl leading-relaxed text-zinc-400">
                        Technologies and tools I've worked with, explored, and continue
                        developing my skills in.
                    </p>
                </div>

                {/* Skill Cards */}
                <div className="grid gap-5 sm:grid-cols-2">
                    {skillGroups.map((group, index) => (
                        <div 
                            key={group.title}
                            className="group rounded-2xl border border-white/10 bg-white/3 p-7 transition duration-300 hover:-translate-y-1 hover:border-violet-500/40 hover:bg-violet-500/3"
                        >
                            <div className="mvb-6 flex items-center justify-between">
                                <span className="text-sm font-medium text-violet-400">
                                    0{index+1}
                                </span>

                                <span className="text-zinc-600 transition group-hover:text-violet-400">
                                    ↗
                                </span>
                            </div>

                            <h3 className="mb-3 text-xl font-semibold text-zinc-100">
                                {group.title}
                            </h3>

                            <p className="mb-7 text-sm leading-relaxed text-zinc-400">
                                {group.description}
                            </p>

                            <div className="flex flex-wrap gap-2">
                                {group.skills.map((skill) => (
                                    <span key={skill} className="rounded-lg border border-white/10 bg-white/4 px-3 py-2 text-xs text-zinc-300 transition hover:border-violet-500/40 hover:text-violet-300">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}