import { proofMetrics, reasons } from '../content/siteContent'

export default function About() {
  return (
    <div>
      <section className="section-pad">
        <div className="container-custom">
          <span className="eyebrow">About EliteFdo</span>
          <h1 className="max-w-4xl text-5xl font-bold leading-tight text-white md:text-6xl">A sharper story for the business behind the work.</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-[#acc5bb]">This page now supports the same voice as the rest of the site: technical confidence, direct ownership, and commercial clarity.</p>
        </div>
      </section>

      <section className="section-pad bg-black/10">
        <div className="container-custom">
          <div className="grid items-center gap-8 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <h2 className="text-4xl font-bold text-white">Built to present expertise with more authority.</h2>
              <p className="mt-6 text-base leading-8 text-[#acc5bb]">
                EliteFdo now reads less like a broad digital studio and more like a focused engineering partner. The messaging emphasizes premium web presence, system design, infrastructure reliability, and direct accountability from discovery to launch.
              </p>
              <p className="mt-4 text-base leading-8 text-[#acc5bb]">
                That shift matters because serious buyers need confidence quickly. The redesign reduces noise, improves consistency across pages, and makes the pricing page feel earned instead of dropped in at the end.
              </p>
            </div>
            <div className="surface-card">
              <div className="grid gap-5 sm:grid-cols-2">
                {proofMetrics.map((metric) => (
                  <div key={metric.label} className="rounded-[24px] border border-white/8 bg-white/4 p-6">
                    <div className="font-['Space_Grotesk'] text-4xl font-bold text-white">{metric.value}</div>
                    <p className="mt-3 text-sm leading-6 text-[#acc5bb]">{metric.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-custom">
          <span className="eyebrow">Operating principles</span>
          <h2 className="section-title">The whole site now reinforces the same buying logic.</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {reasons.map((value) => (
              <div key={value.title} className="surface-card">
                <h3 className="text-xl font-bold text-white">{value.title}</h3>
                <p className="mt-4 text-sm leading-7 text-[#acc5bb]">{value.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad pt-0">
        <div className="container-custom">
          <div className="surface-card flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-3xl font-bold text-white md:text-4xl">What changed most</h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-[#acc5bb]">The brand now carries one consistent mood across all pages: dark, technical, premium, and commercial. That is what makes the site flow.</p>
            </div>
            <div className="flex flex-wrap gap-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#4dd592]">
              <span className="rounded-full border border-white/10 px-4 py-3">Premium tone</span>
              <span className="rounded-full border border-white/10 px-4 py-3">Consistent pricing</span>
              <span className="rounded-full border border-white/10 px-4 py-3">Unified layout</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
