const STACKS = [
  {
    category: "Web & Frontend",
    description: "Component-driven, responsive, and SEO-optimized architecture.",
    technologies: ["Next.js", "React.js", "TypeScript", "Tailwind CSS", "Redux/Zustand"],
  },
  {
    category: "Mobile Apps",
    description: "Cross-platform consistency and native performance.",
    technologies: ["React Native", "Flutter", "iOS (Swift)", "Android (Kotlin)", "Expo"],
  },
  {
    category: "Backend & APIs",
    description: "Type-safe services, data pipelines, and real-time sockets.",
    technologies: ["Node.js", "Python / FastAPI", "GraphQL", "REST APIs", "WebSockets"],
  },
  {
    category: "Database & Cloud",
    description: "Secure data persistence, caching, and CI/CD automation.",
    technologies: ["PostgreSQL", "MongoDB", "Redis", "Docker", "AWS / Vercel", "Prisma"],
  },
];

export default function TechStack() {
  return (
    <section id="stack" className="border-t border-[#e5e7e0] bg-[#f1f2ec] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
            [Technologies & Frameworks]
          </span>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            Battle-tested technologies we engineer with every day.
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            We choose proven, production-grade tools that give your product high performance, easy
            maintainability, and long lifespan.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STACKS.map((stk, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-[#e2e5dc] bg-white p-6 shadow-xs"
            >
              <h3 className="text-sm font-bold text-slate-950">{stk.category}</h3>
              <p className="mt-1.5 text-xs text-slate-500 leading-relaxed">{stk.description}</p>

              <div className="mt-6 flex flex-wrap gap-2">
                {stk.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700"
                  >
                    {tech}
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
