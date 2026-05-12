import { Link } from 'react-router-dom'
import { processSteps, servicePillars } from '../content/siteContent'

export default function Services() {
  return (
    <div>
      <section className="section-pad">
        <div className="container-custom">
          <span className="eyebrow">Service architecture</span>
          <h1 className="max-w-4xl text-5xl font-bold leading-tight text-white md:text-6xl">Services shaped like a premium operator, not a commodity agency.</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-[#acc5bb]">
            Each offer now points to a commercial outcome: authority, automation, delivery stability, or security. That keeps the pages flowing naturally from home to pricing to contact.
          </p>
        </div>
      </section>

      <section className="section-pad bg-black/10">
        <div className="container-custom">
          <div className="grid gap-6 lg:grid-cols-3">
            {servicePillars.map((service) => (
              <div key={service.title} className="surface-card">
                <h3 className="text-2xl font-bold text-white">{service.title}</h3>
                <p className="mt-4 text-sm leading-7 text-[#acc5bb]">{service.summary}</p>
                <div className="mt-6 rounded-2xl border border-white/8 bg-white/4 p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#4dd592]">Common deliverables</p>
                  <ul className="mt-4 space-y-3 text-sm text-[#e8f3ee]">
                    {service.items.map((feature) => (
                      <li key={feature} className="flex items-center gap-3">
                        <span className="h-2 w-2 rounded-full bg-[#dcc39a]" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-custom">
          <span className="eyebrow">Delivery process</span>
          <h2 className="section-title">A four-step path that keeps the brief commercial and technical at the same time.</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {processSteps.map((item) => (
              <div key={item.step} className="surface-card">
                <div className="font-['Space_Grotesk'] text-5xl font-bold text-[#4dd592]">{item.step}</div>
                <h3 className="mt-6 text-xl font-bold text-white">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-[#acc5bb]">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad pt-0">
        <div className="container-custom">
          <div className="rounded-[32px] border border-white/10 bg-[#0a2b24] px-8 py-10 text-center shadow-[0_24px_60px_rgba(0,0,0,0.26)]">
            <h2 className="text-3xl font-bold text-white md:text-4xl">Need help choosing the right stack?</h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-[#acc5bb]">Use the pricing page as the first filter, then bring the brief into contact so the conversation starts with scope instead of guesswork.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link to="/pricing" className="btn-primary">See pricing stacks</Link>
              <Link to="/contact" className="btn-secondary">Talk through requirements</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
