import Link from "next/link";

const CASE_STUDIES = [
  {
    title: "Apex Logistics & Fleet Dispatcher",
    type: "Web Platform & Realtime GPS Tracking",
    description:
      "Engineered an enterprise dispatcher web application handling 50,000+ live telemetry pings per minute with interactive route optimization and automated driver invoicing.",
    metrics: [
      { label: "Latency", value: "<85ms" },
      { label: "Telemetry Load", value: "50k/min" },
      { label: "Time Saved", value: "32 hrs/wk" },
    ],
    tech: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "WebSockets"],
  },
  {
    title: "PulseHealth Patient & Teleconsult App",
    type: "Cross-Platform iOS & Android Mobile App",
    description:
      "Built an intuitive healthcare mobile app allowing patients to schedule video consultations, sync vital records, and order e-prescriptions seamlessly.",
    metrics: [
      { label: "App Store Rating", value: "4.9 ★" },
      { label: "Consults Handled", value: "120k+" },
      { label: "Compliance", value: "100%" },
    ],
    tech: ["React Native", "WebRTC", "Supabase", "Node.js", "Stripe API"],
  },
  {
    title: "Novus Commerce & Headless Checkout",
    type: "High-Volume Web & Mobile Commerce Engine",
    description:
      "Architected a custom headless storefront with sub-second checkout, real-time inventory allocation, and integration into enterprise ERP systems.",
    metrics: [
      { label: "Page Load Speed", value: "0.6s" },
      { label: "Conversion Lift", value: "+28%" },
      { label: "Uptime SLA", value: "99.98%" },
    ],
    tech: ["Next.js", "Tailwind CSS", "Redis", "AWS Lambda", "PostgreSQL"],
  },
];

export default function Projects() {
  return (
    <section id="work" className="border-t border-[#e5e7e0] bg-[#f7f7f5] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
              [Selected Work & Deliveries]
            </span>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Engineered for real users, proven under real load.
            </h2>
            <p className="mt-3 text-base text-slate-600">
              A sample of the production systems and mobile apps built by the ByteNLearn team.
            </p>
          </div>

          <Link
            href="#contact"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-950 hover:text-primary"
          >
            <span>Have a project in mind?</span>
            <span>&rarr;</span>
          </Link>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {CASE_STUDIES.map((cs, idx) => (
            <div
              key={idx}
              className="flex flex-col justify-between rounded-2xl border border-[#e2e5dc] bg-white p-7 shadow-xs transition hover:border-slate-400 hover:shadow-md"
            >
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-primary font-semibold">
                  {cs.type}
                </span>
                <h3 className="mt-2 text-xl font-bold text-slate-950">{cs.title}</h3>
                <p className="mt-3 text-xs text-slate-600 leading-relaxed">{cs.description}</p>

                <div className="mt-6 grid grid-cols-3 gap-2 border-y border-slate-100 py-4 text-center">
                  {cs.metrics.map((m, mIdx) => (
                    <div key={mIdx}>
                      <span className="block text-base font-bold text-slate-900">{m.value}</span>
                      <span className="block text-[10px] text-slate-500 uppercase tracking-tight">
                        {m.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-1.5">
                {cs.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded bg-slate-50 border border-slate-200/80 px-2 py-0.5 font-mono text-[11px] text-slate-600"
                  >
                    {t}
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
