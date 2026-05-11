import { Link } from 'react-router-dom'

export default function Pricing() {
  const plans = [
    {
      name: 'Startup Package',
      price: '$5,000',
      description: 'Perfect for MVP and proof of concept',
      features: [
        'Web Application (5-10 pages)',
        'Basic UI/UX Design',
        'Database Setup',
        'Deployment to Production',
        '30 days Support',
        'Source Code Included'
      ]
    },
    {
      name: 'Business Solution',
      price: '$15,000',
      description: 'Comprehensive web platform',
      features: [
        'Full Web Application',
        'Advanced UI/UX Design',
        'API Integration',
        'Admin Dashboard',
        'Cloud Infrastructure Setup',
        '90 days Support',
        'Performance Optimization'
      ],
      featured: true
    },
    {
      name: 'Enterprise Custom',
      price: 'Custom',
      description: 'Large-scale solutions tailored to your needs',
      features: [
        'Full Custom Development',
        'Complex Integrations',
        'Dedicated Team',
        'DevOps Setup',
        'Security Audit',
        '12 months Support',
        'Ongoing Maintenance'
      ]
    }
  ]

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="py-16 md:py-24 bg-gray-900 text-white">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Transparent Pricing</h1>
          <p className="text-xl text-gray-300">Quality solutions at competitive rates</p>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-16 md:py-24">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan, idx) => (
              <div 
                key={idx} 
                className={`rounded-lg p-8 transition ${
                  plan.featured 
                    ? 'bg-blue-600 text-white shadow-xl scale-105' 
                    : 'border-2 border-gray-200 bg-white'
                }`}
              >
                <h3 className={`text-2xl font-bold mb-2 ${plan.featured ? 'text-white' : 'text-gray-900'}`}>
                  {plan.name}
                </h3>
                <p className={`mb-6 ${plan.featured ? 'text-blue-100' : 'text-gray-600'}`}>
                  {plan.description}
                </p>
                
                <div className="mb-8">
                  <span className={`text-4xl font-bold ${plan.featured ? 'text-white' : 'text-gray-900'}`}>
                    {plan.price}
                  </span>
                  {plan.price !== 'Custom' && <span className={plan.featured ? 'text-blue-100' : 'text-gray-600'}>/project</span>}
                </div>

                <button className={`w-full py-3 rounded-lg font-bold mb-8 transition ${
                  plan.featured
                    ? 'bg-white text-blue-600 hover:bg-gray-100'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}>
                  Get Started
                </button>

                <ul className="space-y-3">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <span>✓</span>
                      <span className={plan.featured ? 'text-blue-100' : 'text-gray-700'}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container-custom">
          <h2 className="section-title">Frequently Asked Questions</h2>
          <div className="space-y-6 max-w-3xl">
            {[
              {
                q: 'What is included in the price?',
                a: 'All plans include development, design, deployment, testing, and initial support. Custom solutions can be tailored to include additional services.'
              },
              {
                q: 'Do you offer maintenance and support?',
                a: 'Yes, all packages include post-launch support. We also offer ongoing maintenance plans for long-term partnerships.'
              },
              {
                q: 'Can I customize a package?',
                a: 'Absolutely. Our pricing is flexible. Contact us to discuss a custom solution tailored to your specific needs.'
              },
              {
                q: 'What is the typical project timeline?',
                a: 'Startup packages typically take 4-6 weeks. Business solutions take 8-12 weeks. Enterprise solutions vary based on scope.'
              },
              {
                q: 'Do you offer payment plans?',
                a: 'Yes, we can arrange payment schedules. Typically 50% upfront, 50% upon completion.'
              }
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-6 rounded-lg">
                <h3 className="font-bold text-lg mb-3 text-gray-900">{item.q}</h3>
                <p className="text-gray-600">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-blue-600 text-white text-center">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl mb-8 text-blue-100">Schedule a free consultation to discuss your project</p>
          <Link to="/contact" className="inline-block px-8 py-3 bg-white text-blue-600 font-bold rounded-lg hover:bg-gray-100 transition">
            Schedule Consultation
          </Link>
        </div>
      </section>
    </div>
  )
}
