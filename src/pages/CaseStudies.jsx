import { caseStudies, testimonials } from '../content/siteContent'

export default function CaseStudies() {
  return (
    <div>
      <section className="section-pad">
        <div className="container-custom">
          <span className="eyebrow">Selected work</span>
          <h1 className="max-w-4xl text-5xl font-bold leading-tight text-white md:text-6xl">Case studies that support the premium story instead of filling space.</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-[#acc5bb]">The case study page now reads like proof: problem, intervention, and operational effect. That keeps the site consistent with the reference flow.</p>
        </div>
      </section>

      <section className="section-pad bg-black/10">
        <div className="container-custom">
          <div className="space-y-6">
            {caseStudies.map((caseStudy, index) => (
              <div key={caseStudy.title} className="surface-card grid gap-8 lg:grid-cols-[0.36fr_0.64fr]">
                <div className="rounded-[24px] border border-white/8 bg-gradient-to-br from-[#0f4034] to-[#08261f] p-8">
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#4dd592]">Case {index + 1}</p>
                  <h3 className="mt-4 text-3xl font-bold text-white">{caseStudy.sector}</h3>
                  <p className="mt-6 text-sm leading-7 text-[#acc5bb]">EliteFdo projects are framed around measurable improvement, not feature dumps.</p>
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-white">{caseStudy.title}</h3>
                  <div className="mt-6 grid gap-5 md:grid-cols-2">
                    <div>
                      <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-[#4dd592]">Challenge</h4>
                      <p className="mt-3 text-sm leading-7 text-[#acc5bb]">{caseStudy.challenge}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-[#4dd592]">Solution</h4>
                      <p className="mt-3 text-sm leading-7 text-[#acc5bb]">{caseStudy.solution}</p>
                    </div>
                  </div>
                  <div className="mt-6">
                    <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-[#dcc39a]">Operational outcomes</h4>
                    <ul className="mt-4 grid gap-3 md:grid-cols-3">
                      {caseStudy.outcomes.map((result) => (
                        <li key={result} className="rounded-2xl border border-white/8 bg-white/5 px-4 py-4 text-sm text-[#e8f3ee]">
                          {result}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-custom">
          <div className="grid gap-6 md:grid-cols-2">
            {testimonials.map((item) => (
              <div key={item.quote} className="surface-card">
                <p className="text-lg leading-8 text-white">&ldquo;{item.quote}&rdquo;</p>
                <p className="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-[#4dd592]">{item.author}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
