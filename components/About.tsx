export default function About() {
  return (
    <section id="about" className="relative px-6 py-32">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-16">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-violet-400">
            Get to know me
          </p>

          <h2 className="text-4xl font-bold tracking-light sm:text-5xl">
            About <span className="text-violet-500">Me.</span>
          </h2>
        </div>

        {/* Two Column Layout */}
        <div className="grid gap-16 lg:grid-cols-2">
          {/* Introduction */}
          <div>
            <h3 className="mb-6 text-2xl font-semibold text-zinc-200">
              Turning ideas into meaningful digital experience.
            </h3>

            <div className="space-y-5 leading-relaxed text-zinc-400">
              <p>
                I'm Abhishek Kumar Jha, a software engineering enthusiast
                interested in building practical, user-focused digital products.
              </p>

              <p>
                My academic journey includes a B.Tech. in Computer Science and
                Engineering and an M.Tech. in IC Design and Technology. Along
                the way, I've explored software development, application design,
                and problem-solving.
              </p>

              <p>
                I have also gained industry eposure through my software
                engineering internship at NHPC Limited, where I worked on a
                dashboard application and explored real-world development
                workflows.
              </p>

              <p>
                Currently, I'm focused on strengthening my full-stack
                development skills and building projects that combine thoughtful
                engineering with good user experiences.
              </p>
            </div>
          </div>

          {/* Information Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/3 p-6 transition hover:border-violet-500/40">
              <span className="mb-5 block text-2xl">🎓</span>
              <h4 className="mb-2 font-semibold text-zinc-200">Education</h4>
              <p className="text-sm leading-relaxed text-zinc-400">
                B.Tech. in Computer Science and Engineering and M.Tech. in IC
                Design and Technology.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/3 p-6 transition hover:border-violet-500/40">
              <span className="mb-5 block text-2xl">💻</span>
              <h4 className="mb-2 font-semibold text-zinc-200">Development</h4>
              <p className="text-sm leading-relaxed text-zinc-400">
                Interested in full-stack engineering and building useful
                applications.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/3 p-6 transition hover:border-violet-500/40">
              <span className="mb-5 block text-2xl">🚀</span>
              <h4 className="mb-2 font-semibold text-zinc-200">Building</h4>
              <p className="text-sm leading-relaxed text-zinc-400">
                Exploring ideas through practical projects and experimentation.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/3 p-6 transition hover:border-violet-500/40">
              <span className="mb-5 block text-2xl">🧠</span>
              <h4 className="mb-2 font-semibold text-zinc-200">Mindset</h4>
              <p className="text-sm leading-relaxed text-zinc-400">
                Curious, adaptable and committed to continuous learning.
              </p>
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
}
