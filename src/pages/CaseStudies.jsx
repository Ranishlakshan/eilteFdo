export default function CaseStudies() {
  const cases = [
    {
      id: 1,
      title: 'E-commerce Platform for Fashion Retailer',
      industry: 'Retail',
      challenge: 'Legacy system unable to handle peak traffic during sales events',
      solution: 'Built modern React-based e-commerce platform with Node.js backend, deployed on AWS',
      results: ['300% increase in transaction capacity', '45% improvement in load time', '2x increase in online sales'],
      image: 'bg-blue-100'
    },
    {
      id: 2,
      title: 'SaaS Dashboard for Financial Services',
      industry: 'Finance',
      challenge: 'Complex data visualization and real-time updates needed',
      solution: 'Developed interactive dashboard using React with WebSocket integration',
      results: ['Real-time data refresh', '40% reduction in data processing time', '99.9% uptime'],
      image: 'bg-green-100'
    },
    {
      id: 3,
      title: 'Mobile App for Logistics Company',
      industry: 'Logistics',
      challenge: 'Need for iOS and Android app without doubling development time',
      solution: 'Built cross-platform app using React Native with real-time GPS tracking',
      results: ['Single codebase for both platforms', '6-month faster to market', '4.8★ app rating'],
      image: 'bg-purple-100'
    },
    {
      id: 4,
      title: 'Cloud Migration & DevOps Setup',
      industry: 'Technology',
      challenge: 'On-premise infrastructure limiting scalability',
      solution: 'Migrated to AWS with Kubernetes orchestration and CI/CD pipelines',
      results: ['50% reduction in infrastructure costs', 'Auto-scaling capability', 'Zero-downtime deployments'],
      image: 'bg-orange-100'
    }
  ]

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="py-16 md:py-24 bg-gray-900 text-white">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Case Studies</h1>
          <p className="text-xl text-gray-300">Real projects, real results from our clients</p>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-16 md:py-24">
        <div className="container-custom">
          <div className="space-y-12">
            {cases.map((caseStudy) => (
              <div key={caseStudy.id} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition">
                <div className="grid grid-cols-1 md:grid-cols-2">
                  <div className={`${caseStudy.image} p-8 md:p-12 min-h-64 flex items-center justify-center`}>
                    <div className="text-center">
                      <div className="text-6xl font-bold text-gray-300 mb-4">Case {caseStudy.id}</div>
                      <p className="text-lg font-semibold text-gray-600">{caseStudy.industry}</p>
                    </div>
                  </div>
                  <div className="p-8 md:p-12 flex flex-col justify-center">
                    <h3 className="text-2xl font-bold mb-4 text-gray-900">{caseStudy.title}</h3>
                    
                    <div className="mb-4">
                      <h4 className="font-bold text-gray-900 mb-2">Challenge</h4>
                      <p className="text-gray-600">{caseStudy.challenge}</p>
                    </div>

                    <div className="mb-4">
                      <h4 className="font-bold text-gray-900 mb-2">Solution</h4>
                      <p className="text-gray-600">{caseStudy.solution}</p>
                    </div>

                    <div>
                      <h4 className="font-bold text-gray-900 mb-2">Results</h4>
                      <ul className="space-y-1">
                        {caseStudy.results.map((result, idx) => (
                          <li key={idx} className="text-gray-600 flex items-center gap-2">
                            <span className="text-blue-600">✓</span> {result}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 md:py-24 bg-gray-900 text-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">50+</div>
              <p className="text-gray-300">Projects Completed</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">40+</div>
              <p className="text-gray-300">Clients Served</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">8+</div>
              <p className="text-gray-300">Years Experience</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">98%</div>
              <p className="text-gray-300">Client Satisfaction</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
