
export default function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-md px-1 sm:px-0">

      {/* Ambient glow */}
      <div className="absolute inset-10 rounded-full bg-violet-600/20 blur-3xl" />

      {/* Main glass panel */}
      <div className="hero-visual relative rounded-2xl border border-white/10 bg-zinc-900/80 p-5 shadow-2xl backdrop-blur-xl sm:p-6">

        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <span className="text-sm font-medium text-zinc-300">
            developer.ts
          </span>
          <div className="flex gap-2">
            <span className="h-2 w-2 rounded-full bg-red-400" />
            <span className="h-2 w-2 rounded-full bg-yellow-400" />
            <span className="h-2 w-2 rounded-full bg-green-400" />
          </div>
        </div>

        <div className="space-y-4 py-6 font-mono text-sm">
          <p className="text-violet-400">// A little about me</p>

          <p className="text-zinc-400">
            <span className="text-purple-400">const</span>{" "}
            developer = {"{"}
          </p>

          <div className="space-y-3 pl-5">
            <p className="text-zinc-300">
              name: <span className="text-green-400">"Abhishek"</span>,
            </p>
            <p className="text-zinc-300">
              role: <span className="text-green-400">"Software Engineer"</span>,
            </p>
            <p className="text-zinc-300">
              focus: <span className="text-green-400">"Full Stack Development"</span>,
            </p>
            <p className="text-zinc-300">
              mindset: <span className="text-green-400">"Always Learning"</span>
            </p>
          </div>

          <p className="text-zinc-400">{"}"}</p>
        </div>

        <div className="border-t border-white/10 pt-5">
          <p className="mb-3 text-xs uppercase tracking-widest text-zinc-500">
            Exploring technologies
          </p>

          <div className="flex flex-wrap gap-2">
            {["React", "Next.js", "Node.js", "TypeScript"].map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-violet-500/20 bg-violet-500/10 px-3 py-2 text-xs text-violet-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
