import { Link } from 'react-router-dom'
import { benchmarkStats, customerCountries, pricingGroups, proofMetrics, reasons, servicePillars } from '../content/siteContent'

export default function Home() {
  const featuredPlans = pricingGroups[0].plans

  return (
    <div>
      <section className="section-pad relative overflow-hidden muted-grid">
        <div className="container-custom">
          <div className="grid items-end gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <span className="eyebrow">EliteFdo digital systems</span>
              <h1 className="max-w-5xl text-5xl font-bold leading-[0.93] text-white md:text-7xl lg:text-[5.6rem]">
                Premium websites, applications, and infrastructure with a stronger commercial edge.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-[#b8d0c6]">
                Inspired by the EliteJay feel, rebuilt for EliteFdo: dark emerald presentation, sharper authority, and structured packages that make premium work easier to buy.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link to="/pricing" className="btn-primary">Explore Pricing</Link>
                <Link to="/contact" className="btn-secondary">Book a Brief</Link>
              </div>
              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                <div className="rounded-[24px] border border-white/10 bg-white/5 px-5 py-5 backdrop-blur-sm">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4dd592]">Website systems</p>
                  <p className="mt-3 text-sm leading-7 text-[#d8e7e0]">Premium pages, strong messaging hierarchy, and a clearer conversion journey from first scroll to contact.</p>
                </div>
                <div className="rounded-[24px] border border-white/10 bg-white/5 px-5 py-5 backdrop-blur-sm">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4dd592]">Operational flow</p>
                  <p className="mt-3 text-sm leading-7 text-[#d8e7e0]">The landing sequence now feels more like a strategic technical consultancy than a generic template site.</p>
                </div>
                <div className="rounded-[24px] border border-white/10 bg-white/5 px-5 py-5 backdrop-blur-sm">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4dd592]">Global trust</p>
                  <p className="mt-3 text-sm leading-7 text-[#d8e7e0]">A clear countries list below the fold reinforces international delivery and premium positioning.</p>
                </div>
              </div>
            </div>

            <div className="surface-card relative overflow-hidden">
              <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[#4dd592]/20 blur-3xl" />
              <div className="absolute -bottom-16 -left-16 h-40 w-40 rounded-full bg-[#dcc39a]/20 blur-3xl" />
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#4dd592]">Structured delivery</p>
              <div className="mt-6 space-y-5">
                {proofMetrics.map((metric) => (
                  <div key={metric.label} className="flex items-start justify-between gap-4 border-b border-white/10 pb-5 last:border-b-0 last:pb-0">
                    <span className="font-['Space_Grotesk'] text-4xl font-bold text-white">{metric.value}</span>
                    <span className="max-w-[14rem] text-right text-sm leading-6 text-[#a6c2b7]">{metric.label}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8 rounded-[24px] border border-white/8 bg-[#0d342a] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#dcc39a]">Commercial framing</p>
                <p className="mt-3 text-sm leading-7 text-[#dbe8e2]">The home page now introduces the same core ideas as the reference site: premium build quality, predictable pricing, and international confidence signals.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad pt-8">
        <div className="container-custom">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="eyebrow">Benchmarks of mastery</span>
              <h2 className="section-title">More of the same landing-page rhythm, with stronger proof blocks.</h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-[#a6c2b7]">This section gives the home page the same dense, premium cadence as the reference site before it moves into services and credibility.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {benchmarkStats.map((item) => (
              <div key={item.title} className="surface-card">
                <div className="font-['Space_Grotesk'] text-5xl font-bold text-white">{item.value}</div>
                <h3 className="mt-6 text-xl font-bold text-white">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-[#acc5bb]">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-custom">
          <span className="eyebrow">Core services</span>
          <h2 className="section-title">A tighter service mix with clearer premium positioning.</h2>
          <p className="section-subtitle">
            Instead of sounding like a generic agency, the site now sells focused engineering outcomes: premium presentation, serious systems, and dependable infrastructure.
          </p>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {servicePillars.map((service) => (
              <div key={service.title} className="surface-card">
                <h3 className="text-2xl font-bold text-white">{service.title}</h3>
                <p className="mt-4 text-sm leading-7 text-[#acc5bb]">{service.summary}</p>
                <ul className="mt-6 space-y-3 text-sm text-[#e8f3ee]">
                  {service.items.map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <span className="h-2 w-2 rounded-full bg-[#4dd592]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-black/10">
        <div className="container-custom">
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <span className="eyebrow">Why this works</span>
              <h2 className="section-title">The page flow now mirrors a premium technical consultancy.</h2>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {reasons.map((reason) => (
                <div key={reason.title} className="surface-card">
                  <h3 className="text-xl font-bold text-white">{reason.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-[#a6c2b7]">{reason.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-custom">
          <div className="rounded-[32px] border border-white/10 bg-[#0a2b24] p-8 shadow-[0_24px_60px_rgba(0,0,0,0.26)] md:p-10">
            <span className="eyebrow">Customers from these countries</span>
            <h2 className="section-title">Trusted by clients across multiple regions.</h2>
            <p className="section-subtitle">
              International delivery is part of the operating model, not a one-off claim. These are the regions where customer work has been delivered and supported.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {customerCountries.map((country) => (
                <span
                  key={country}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-[#dce9e3]"
                >
                  {country}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-custom">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="eyebrow">Pricing snapshot</span>
              <h2 className="section-title">Same commercial direction, clearer packaging.</h2>
            </div>
            <Link to="/pricing" className="btn-secondary">View all packages</Link>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {featuredPlans.map((plan) => (
              <div key={plan.name} className={`surface-card ${plan.featured ? 'ring-1 ring-[#4dd592]/40' : ''}`}>
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-2xl font-bold text-white">{plan.name}</h3>
                  <span className="rounded-full border border-[#4dd592]/30 bg-[#4dd592]/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#4dd592]">
                    {plan.timeline}
                  </span>
                </div>
                <div className="mt-6 flex items-end gap-2">
                  <span className="font-['Space_Grotesk'] text-5xl font-bold text-white">{plan.price}</span>
                  <span className="pb-2 text-sm uppercase tracking-[0.16em] text-[#8fb1a5]">{plan.suffix}</span>
                </div>
                <p className="mt-4 text-sm leading-7 text-[#acc5bb]">{plan.summary}</p>
                <ul className="mt-6 space-y-3 text-sm text-[#e8f3ee]">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex gap-3">
                      <span className="mt-2 h-2 w-2 rounded-full bg-[#dcc39a]" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-12 rounded-[32px] border border-white/10 bg-[#0a2b24] px-8 py-10 text-center shadow-[0_24px_60px_rgba(0,0,0,0.26)]">
            <h2 className="text-3xl font-bold text-white md:text-4xl">Need the same energy on your custom brief?</h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-[#acc5bb]">
              The whole site now points prospects toward structured packages first, then a direct contact path for scoped work.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link to="/contact" className="btn-primary">Start your project</Link>
              <Link to="/services" className="btn-secondary">Review services</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
