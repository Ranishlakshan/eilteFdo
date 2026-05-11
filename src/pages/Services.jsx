import { Link } from 'react-router-dom'

export default function Services() {
  const services = [
    {
      title: 'Web Application Development',
      description: 'Custom web applications built with modern frameworks and best practices',
      features: ['React & Vue.js', 'Node.js Backend', 'Real-time Updates', 'Scalable Architecture', 'Database Design', 'API Integration']
    },
    {
      title: 'E-commerce Solutions',
      description: 'Complete online store platforms with payment processing and analytics',
      features: ['Product Management', 'Shopping Cart & Checkout', 'Payment Gateway Integration', 'Inventory Tracking', 'Order Management', 'Customer Analytics']
    },
    {
      title: 'Mobile App Development',
      description: 'Native iOS, Android, and cross-platform applications',
      features: ['iOS Development', 'Android Development', 'React Native', 'Flutter', 'App Store Deployment', 'Push Notifications']
    },
    {
      title: 'UI/UX Design Services',
      description: 'User-centered design that drives engagement and conversions',
      features: ['Wireframing', 'Prototyping', 'Visual Design', 'Usability Testing', 'Responsive Design', 'Design Systems']
    },
    {
      title: 'Cloud & DevOps',
      description: 'Infrastructure setup, deployment, and ongoing management',
      features: ['AWS/Azure/GCP', 'Docker & Kubernetes', 'CI/CD Pipelines', 'Server Management', 'Database Administration', 'Monitoring & Alerts']
    },
    {
      title: 'Digital Consulting',
      description: 'Strategic guidance for digital transformation initiatives',
      features: ['Technology Roadmap', 'Architecture Review', 'Security Audit', 'Performance Optimization', 'Migration Planning', 'Team Training']
    }
  ]

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="py-16 md:py-24 bg-gray-900 text-white">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Services</h1>
          <p className="text-xl text-gray-300">Comprehensive digital solutions tailored to your business needs</p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 md:py-24">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {services.map((service, idx) => (
              <div key={idx} className="border border-gray-200 rounded-lg p-8 hover:shadow-lg transition">
                <h3 className="text-2xl font-bold mb-3 text-gray-900">{service.title}</h3>
                <p className="text-gray-600 mb-6">{service.description}</p>
                <div className="space-y-2">
                  {service.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-3 text-gray-700">
                      <span className="text-blue-600 font-bold">•</span>
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container-custom">
          <h2 className="section-title">Our Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Discovery', desc: 'Understand your goals, requirements, and challenges' },
              { step: '02', title: 'Planning', desc: 'Create detailed roadmap and technical specifications' },
              { step: '03', title: 'Development', desc: 'Build and iterate with regular feedback cycles' },
              { step: '04', title: 'Launch & Support', desc: 'Deploy, monitor, and provide ongoing support' }
            ].map((item, idx) => (
              <div key={idx} className="text-center">
                <div className="text-5xl font-bold text-blue-600 mb-4">{item.step}</div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-blue-600 text-white text-center">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Let's Build Something Great Together</h2>
          <Link to="/contact" className="inline-block px-8 py-3 bg-white text-blue-600 font-bold rounded-lg hover:bg-gray-100 transition">
            Start Your Project
          </Link>
        </div>
      </section>
    </div>
  )
}
