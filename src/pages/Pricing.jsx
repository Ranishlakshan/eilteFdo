import { Link } from 'react-router-dom'
import { pricingGroups } from '../content/siteContent'

export default function Pricing() {
  return (
    <div>
      <section className="section-pad">
        <div className="container-custom">
          <span className="eyebrow">Strategic engagement stacks</span>
          <h1 className="max-w-5xl text-5xl font-bold leading-tight text-white md:text-6xl">
            Structured packages with the same pricing direction and a much stronger visual frame.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-[#acc5bb]">
            The pricing page now works like the reference: categorized offers, fixed entry points, delivery windows, and enough detail to make the contact page feel like the next logical step.
          </p>
        </div>
      </section>

      <section className="section-pad bg-black/10">
        <div className="container-custom space-y-16">
          {pricingGroups.map((group) => (
            <div key={group.category}>
              <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <h2 className="text-3xl font-bold text-white md:text-4xl">{group.category}</h2>
                  <p className="mt-3 max-w-3xl text-base leading-7 text-[#acc5bb]">{group.description}</p>
                </div>
                <span className="text-sm font-semibold uppercase tracking-[0.18em] text-[#4dd592]">
                  {group.plans.length} stacks available
                </span>
              </div>

              <div className={`grid gap-6 ${group.plans.length === 2 ? 'lg:grid-cols-2' : 'lg:grid-cols-3'}`}>
                {group.plans.map((plan) => (
                  <div key={plan.name} className={`surface-card ${plan.featured ? 'ring-1 ring-[#4dd592]/50' : ''}`}>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-2xl font-bold text-white">{plan.name}</h3>
                        <p className="mt-4 text-sm leading-7 text-[#acc5bb]">{plan.summary}</p>
                      </div>
                      <span className="rounded-full border border-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#dcc39a]">
                        {plan.timeline}
                      </span>
                    </div>

                    <div className="mt-8 flex items-end gap-3">
                      <span className="font-['Space_Grotesk'] text-5xl font-bold text-white">{plan.price}</span>
                      <span className="pb-2 text-xs uppercase tracking-[0.2em] text-[#8fb1a5]">{plan.suffix}</span>
                    </div>

                    <ul className="mt-8 space-y-4 text-sm text-[#e8f3ee]">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex gap-3">
                          <span className="mt-2 h-2 w-2 rounded-full bg-[#4dd592]" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-8">
                      <Link to="/contact" className={plan.featured ? 'btn-primary w-full' : 'btn-secondary w-full'}>
                        Start this stack
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div className="rounded-[32px] border border-[#4dd592]/20 bg-[#0a2b24] px-8 py-10 text-center shadow-[0_24px_60px_rgba(0,0,0,0.26)]">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#4dd592]">All stacks include structured handoff</p>
            <h2 className="mt-4 text-3xl font-bold text-white md:text-4xl">Need a hybrid scope?</h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-[#acc5bb]">
              Blend the closest stack with a custom brief instead of starting from a blank quote. That keeps the sales conversation fast and grounded.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
