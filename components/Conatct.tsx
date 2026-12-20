const contactLinks = [
  {
    name: "GitHub",
    value: "github.com/AbhishekJha1916",
    url: "https://github.com/AbhishekJha1916",
  },
  {
    name: "LinkedIn",
    value: "linkedin.com/in/thisisabhishekjha",
    url: "https://linkedin.com/in/thisisabhishekjha",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="px-6 py-32">
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-3xl border border-violet-500/20 bg-zinc-900/70 px-8 py-16 text-center sm:px-16">
          {/* Background Glow */}
          <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-violet-600/20 blur-3xl" />

          <div className="relative z-10">
            <p className="mb-5 text-sm font-medium uppercase tracking-[0.3em] text-violet-400">
              Have a project or opportunity?
            </p>

            <h2 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">
              Let's build something
              <span className="block text-violet-500">
                meaningful together.
              </span>
            </h2>

            <p className="mx-auto mt-7 max-w-xl leading-relaxed text-zinc-400">
              I'm open to software engineering opportunities, interesting
              projects, and conversations about technology. Feel free to reach
              out.
            </p>

            <a
              href="mailto:akjha418@gmail.com"
              className="mt-10 inline-flex rounded-full bg-violet-600 px-8 py-4 font-medium text-white transition hover:bg-violet-500"
            >
              Say Hello →
            </a>

            <div className="mt-14 flex flex-wrap justify-center gap-8">
              {contactLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-zinc-400 transition hover:text-violet-400"
                >
                  <span className="mb-1 block font-medium text-zinc-200">
                    {link.name}
                  </span>
                  {link.value}
                </a>
              ))}
            </div>

            <p className="mt-10 text-sm text-zinc-500">
              Email: akjha418@gmail.com
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
