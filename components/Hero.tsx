import HeroVisual from "./HeroVisual";

export default function Hero() {
  return (
    <section
      id="main-content"
      className="relative flex min-h-[85vh] items-center overflow-hidden px-5 sm:px-6"
    >
      {/* Animated Background */}
      <div className="hero-background">
        <div className="hero-orb hero-orb-one"></div>
        <div className="hero-orb hero-orb-two"></div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-14 py-20 sm:py-24 lg:grid-cols-2 lg:gap-16">
        {/* Left Column */}
        <div>
          <div className="mb-8 flex items-center gap-3">
            <span className="h-2 w-2 animate-pulse rounded-full bg-violet-500" />
            <span className="text-sm uppercase tracking-widest text-zinc-400">
              Software Engineer
            </span>
          </div>

          <h1 className="text-4xl font-bold leading-[1.15] tracking-tight sm:text-6xl md:text-7xl">
            Hi, I'm Abhishek
            <span className="block text-violet-500">Kumar Jha.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400 sm:mt-8 sm:text-lg">
            I build modern digital experiences through software engineering,
            full-stack development, and thoughtful problem-solving.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-full bg-violet-600 px-7 py-3 font-medium text-white transition hover:bg-violet-500"
            >
              Explore My Work →
            </a>

            <a
              href="mailto:akjha418@gmail.com"
              className="rounded-full border border-white/15 px-7 py-3 font-medium text-white transition hover:border-violet-500 hover:bg-violet-500/10"
            >
              Get In Touch
            </a>
            <a
              href="/resume.pdf"
              download="Abhishek_Kumar_Jha_resume.pdf"
              className="rounded-full border border-violet-500/40 px-7 py-3 font-medium text-violet-300 transition hover:bg-violet-500/10"
            >
              Download Resume ↓
            </a>
          </div>

          <div className="mt-16 flex flex-wrap items-center gap-4 text-sm text-zinc-500">
            <span>Based in India</span>
            <span className="h-1 w-1 rounded-full bg-zinc-600" />
            <span>Open to Opportunities</span>
          </div>
        </div>

        {/* Right Column */}
        <div className="flex justify-center lg:justify-end">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}
