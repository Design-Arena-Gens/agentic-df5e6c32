const services = [
  {
    title: "Digital Marketing",
    description:
      "360° campaigns, performance media, automation, and CRM journeys designed to convert attention into revenue.",
    points: ["Lifecycle funnels", "Paid media strategy", "Conversion optimization"],
    accent: "from-cyan-400/20 to-blue-500/20",
  },
  {
    title: "Website Development",
    description:
      "Lightning fast, search-ready websites built on modern frameworks and optimized for scale.",
    points: ["Next.js engineering", "Headless CMS", "Technical SEO"],
    accent: "from-emerald-400/20 to-teal-500/20",
  },
  {
    title: "UI/UX Design",
    description:
      "Human-centered experiences anchored in research, crafted to delight and keep users loyal.",
    points: ["Journey mapping", "Design systems", "Interactive prototyping"],
    accent: "from-violet-400/20 to-indigo-500/20",
  },
  {
    title: "Business Solutions",
    description:
      "Product strategy, analytics, and automation that turn your digital ecosystem into a growth engine.",
    points: ["Product roadmaps", "BI dashboards", "Workflow automation"],
    accent: "from-amber-400/20 to-orange-500/20",
  },
];

const stats = [
  { label: "Growth catalyst", value: "4x", detail: "Average ROI across growth retainers" },
  { label: "Launch velocity", value: "12 wks", detail: "From concept to market-ready platform" },
  { label: "Retention uplift", value: "+37%", detail: "Increase in customer lifetime value" },
];

const process = [
  {
    step: "01",
    title: "Discover & Diagnose",
    summary:
      "We audit your digital footprint, map customer journeys, and define the KPIs that matter most to your growth plan.",
  },
  {
    step: "02",
    title: "Design & Prototype",
    summary:
      "UX, UI, and service blueprints come together in collaborative sprints with your core team at the table.",
  },
  {
    step: "03",
    title: "Build & Automate",
    summary:
      "Engineering, content, and marketing streams move in parallel with agile delivery and integrated analytics.",
  },
  {
    step: "04",
    title: "Scale & Optimize",
    summary:
      "Continuous experimentation, CRO, and lifecycle campaigns keep momentum compounding after launch.",
  },
];

const testimonials = [
  {
    quote:
      "Nexaurro transformed our lead gen engine. Within one quarter we saw triple digit growth and a completely reimagined sales experience.",
    name: "Priya Sharma",
    role: "VP Growth, Vector Labs",
  },
  {
    quote:
      "From discovery through launch, the Nexaurro team operated like an in-house squad. Our platform finally expresses the brand we envisioned.",
    name: "Daniel Brooks",
    role: "Founder, Northfield Ventures",
  },
];

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <div className="pointer-events-none absolute inset-x-0 top-[-20rem] z-0 h-[32rem] bg-[radial-gradient(circle,_rgba(56,189,248,0.4)_0%,_rgba(15,23,42,0)_60%)] blur-3xl" />

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 pb-20 pt-10 sm:px-10">
        <header className="flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-white/5 bg-white/5 px-6 py-5 backdrop-blur-xl">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400/60 to-blue-600/60 text-xl font-bold text-white">
              N
            </div>
            <div>
              <p className="text-xl font-semibold tracking-tight">Nexaurro</p>
              <p className="text-sm text-slate-300">Digital services engineered for growth</p>
            </div>
          </div>

          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-200 md:flex">
            <a className="transition hover:text-white" href="#services">
              Services
            </a>
            <a className="transition hover:text-white" href="#process">
              Process
            </a>
            <a className="transition hover:text-white" href="#work">
              Results
            </a>
            <a className="transition hover:text-white" href="#contact">
              Partner With Us
            </a>
          </nav>

          <div className="flex w-full items-center justify-end gap-3 md:w-auto">
            <a
              className="inline-flex items-center justify-center rounded-full border border-cyan-400/40 px-5 py-2 text-sm font-semibold text-cyan-300 transition hover:border-cyan-300 hover:text-white"
              href="#services"
            >
              Explore Services
            </a>
            <a
              className="hidden items-center justify-center rounded-full bg-cyan-400 px-5 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 md:inline-flex"
              href="#contact"
            >
              Book a Strategy Call
            </a>
          </div>
        </header>

        <main className="mt-16 flex flex-1 flex-col gap-24">
          <section className="grid gap-16 md:grid-cols-[1.15fr_0.85fr] md:items-center">
            <div>
              <span className="inline-flex items-center rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-200">
                Digital Growth Studio
              </span>
              <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Build products, campaigns, and experiences that scale your impact.
              </h1>
              <p className="mt-6 max-w-xl text-lg text-slate-300">
                Nexaurro blends strategy, design, and engineering into a single partner. From first touch to lifetime loyalty,
                we design journeys that unlock measurable growth for ambitious teams.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  className="inline-flex items-center justify-center rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_20px_40px_-15px_rgba(56,189,248,0.45)] transition hover:bg-cyan-300"
                  href="#contact"
                >
                  Book Your Discovery Session
                </a>
                <a
                  className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/40 hover:text-cyan-200"
                  href="#work"
                >
                  View Success Metrics
                </a>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 rounded-[32px] bg-gradient-to-br from-cyan-400/20 via-blue-500/10 to-transparent blur-3xl" />
              <div className="relative flex flex-col gap-6 overflow-hidden rounded-[32px] border border-white/10 bg-white/10 p-8 backdrop-blur-3xl">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-200/80">
                  Impact Snapshot
                </p>
                <ul className="flex flex-col gap-6">
                  {stats.map((stat) => (
                    <li key={stat.label} className="flex items-center justify-between gap-6 rounded-2xl border border-white/5 bg-white/5 px-6 py-5">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-300/80">
                          {stat.label}
                        </p>
                        <p className="mt-2 text-base text-slate-300">{stat.detail}</p>
                      </div>
                      <span className="text-3xl font-semibold text-white">{stat.value}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section id="services" className="space-y-12">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-200">Services</p>
                <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
                  Cross-functional expertise built around your business goals.
                </h2>
              </div>
              <p className="max-w-2xl text-base text-slate-300">
                We assemble multidisciplinary pods that partner with your stakeholders, delivering measurable outcomes every
                sprint—never disconnected deliverables.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {services.map((service) => (
                <div
                  key={service.title}
                  className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/40`}
                >
                  <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${service.accent} opacity-0 transition-opacity duration-300 group-hover:opacity-100`} />
                  <div className="relative z-10">
                    <div className="flex items-center gap-3">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-lg font-semibold text-cyan-200">
                        {service.title.slice(0, 2)}
                      </span>
                      <h3 className="text-xl font-semibold text-white">{service.title}</h3>
                    </div>
                    <p className="mt-4 text-base text-slate-200/90">{service.description}</p>
                  </div>
                  <ul className="relative z-10 mt-6 flex flex-wrap gap-2 text-sm text-cyan-200/90">
                    {service.points.map((point) => (
                      <li
                        key={point}
                        className="rounded-full border border-cyan-200/20 bg-cyan-200/10 px-3 py-1"
                      >
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section id="process" className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div className="space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-200">Process</p>
              <h2 className="text-3xl font-semibold text-white sm:text-4xl">
                A collaborative operating rhythm that keeps momentum high.
              </h2>
              <p className="text-base text-slate-300">
                Every engagement is anchored in co-creation. We plug into your stack, align with your cadence, and provide full
                transparency on insights, decisions, and delivery.
              </p>
            </div>
            <div className="space-y-4">
              {process.map((item) => (
                <div
                  key={item.step}
                  className="flex flex-col gap-3 rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:border-cyan-300/40"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold uppercase tracking-[0.4em] text-cyan-200/80">
                      {item.step}
                    </span>
                    <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                  </div>
                  <p className="text-base text-slate-300">{item.summary}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="work" className="space-y-10">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-200">Results</p>
                <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
                  Proof that strategy, design, and execution works better as one team.
                </h2>
              </div>
              <p className="max-w-2xl text-base text-slate-300">
                We co-own the KPI dashboard with our clients, optimizing continuously instead of stopping at launch day.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {testimonials.map((testimonial) => (
                <blockquote
                  key={testimonial.name}
                  className="flex h-full flex-col justify-between gap-6 rounded-3xl border border-white/10 bg-white/5 p-8"
                >
                  <p className="text-lg italic text-slate-100/90">“{testimonial.quote}”</p>
                  <footer>
                    <p className="text-base font-semibold text-white">{testimonial.name}</p>
                    <p className="text-sm text-slate-300">{testimonial.role}</p>
                  </footer>
                </blockquote>
              ))}
              <div className="flex flex-col justify-between gap-6 rounded-3xl border border-cyan-300/30 bg-cyan-400/10 p-8">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-100/80">KPIs in motion</p>
                  <h3 className="mt-3 text-2xl font-semibold text-white">
                    Align your leadership team around one growth narrative.
                  </h3>
                </div>
                <ul className="space-y-3 text-sm text-cyan-50/90">
                  <li className="flex items-center gap-3">
                    <span className="h-2 w-2 rounded-full bg-cyan-300" />
                    Integrated analytics & insights reporting
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="h-2 w-2 rounded-full bg-cyan-300" />
                    Shared OKR dashboards with live experiment logs
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="h-2 w-2 rounded-full bg-cyan-300" />
                    Executive-level playbooks to scale repeatable wins
                  </li>
                </ul>
              </div>
            </div>
          </section>

          <section
            id="contact"
            className="grid gap-10 rounded-[40px] border border-white/10 bg-white/5 p-10 shadow-[0_30px_90px_-40px_rgba(59,130,246,0.5)] lg:grid-cols-[1fr_1fr]"
          >
            <div className="flex flex-col gap-6">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-100/80">Partner With Nexaurro</p>
              <h2 className="text-3xl font-semibold text-white">
                Let’s co-create the next chapter of your digital ecosystem.
              </h2>
              <p className="text-base text-slate-200">
                Share your challenges and ambitions—our team will come prepared with insights, a roadmap outline, and the
                specialists ready to execute.
              </p>
              <div className="flex flex-wrap gap-4 text-sm text-slate-200">
                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/10 px-4 py-2">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-cyan-400/20 text-cyan-200">24/5</span>
                  Global delivery teams
                </div>
                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/10 px-4 py-2">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-cyan-400/20 text-cyan-200">ISO</span>
                  Secure by design
                </div>
              </div>
            </div>
            <form className="grid gap-4 text-sm text-slate-100">
              <div className="grid gap-2">
                <label className="font-medium text-slate-200" htmlFor="name">
                  Name
                </label>
                <input
                  id="name"
                  placeholder="Your full name"
                  className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-white outline-none transition focus:border-cyan-300/60 focus:bg-white/20"
                  type="text"
                />
              </div>
              <div className="grid gap-2">
                <label className="font-medium text-slate-200" htmlFor="email">
                  Work email
                </label>
                <input
                  id="email"
                  placeholder="name@company.com"
                  className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-white outline-none transition focus:border-cyan-300/60 focus:bg-white/20"
                  type="email"
                />
              </div>
              <div className="grid gap-2">
                <label className="font-medium text-slate-200" htmlFor="budget">
                  Monthly growth budget
                </label>
                <select
                  id="budget"
                  className="appearance-none rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-white outline-none transition focus:border-cyan-300/60 focus:bg-white/20"
                  defaultValue=""
                >
                  <option value="" disabled>
                    Select a range
                  </option>
                  <option value="under-5k">Under $5K</option>
                  <option value="5k-15k">$5K - $15K</option>
                  <option value="15k-30k">$15K - $30K</option>
                  <option value="30k-plus">$30K +</option>
                </select>
              </div>
              <div className="grid gap-2">
                <label className="font-medium text-slate-200" htmlFor="message">
                  What do you want to achieve?
                </label>
                <textarea
                  id="message"
                  placeholder="Tell us about your product, KPI targets, and timeline."
                  className="min-h-[120px] rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-white outline-none transition focus:border-cyan-300/60 focus:bg-white/20"
                />
              </div>
              <button
                type="submit"
                className="mt-2 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_25px_60px_-30px_rgba(56,189,248,0.8)] transition hover:from-cyan-200 hover:via-sky-300 hover:to-blue-400"
              >
                Request a Strategy Workshop
              </button>
            </form>
          </section>
        </main>

        <footer className="mt-20 flex flex-col gap-6 border-t border-white/10 py-10 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Nexaurro. Crafted for ambitious digital teams.</p>
          <div className="flex flex-wrap gap-4">
            <a className="transition hover:text-white" href="#services">
              Services
            </a>
            <a className="transition hover:text-white" href="#process">
              Process
            </a>
            <a className="transition hover:text-white" href="#work">
              Results
            </a>
            <a className="transition hover:text-white" href="#contact">
              Contact
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}
