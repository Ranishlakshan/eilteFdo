import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="container-custom">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Digital Solutions for Enterprise Growth
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl">
            Custom web applications, e-commerce platforms, and digital transformation services designed to drive measurable business results for mid-size enterprises.
          </p>
          <div className="flex gap-4 flex-wrap">
            <Link to="/services" className="btn-primary">Explore Services</Link>
            <Link to="/contact" className="btn-secondary bg-white text-gray-900">Get Started</Link>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-16 md:py-24">
        <div className="container-custom">
          <h2 className="section-title">What We Build</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: 'Web Applications', desc: 'Scalable, modern web apps built with React, Vue, and Node.js' },
              { title: 'E-commerce Platforms', desc: 'Complete online stores with payment integration and inventory management' },
              { title: 'Mobile Apps', desc: 'Native and cross-platform mobile applications for iOS and Android' },
              { title: 'UI/UX Design', desc: 'Intuitive interfaces and engaging user experiences' },
              { title: 'Cloud & DevOps', desc: 'AWS, Azure, Docker, Kubernetes setup and management' },
              { title: 'Digital Strategy', desc: 'Technical consulting and digital transformation roadmaps' }
            ].map((service, idx) => (
              <div key={idx} className="p-6 border border-gray-200 rounded-lg hover:shadow-lg transition">
                <h3 className="text-xl font-bold mb-3 text-gray-900">{service.title}</h3>
                <p className="text-gray-600">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container-custom">
          <h2 className="section-title">Why Choose EliteFdo</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold mb-4">Proven Expertise</h3>
              <p className="text-gray-600 mb-4">With years of experience serving enterprise clients, we understand the complexity of large-scale projects and deliver solutions that scale.</p>
              <ul className="space-y-2 text-gray-600">
                <li>✓ 50+ successful projects delivered</li>
                <li>✓ Expert team of developers & architects</li>
                <li>✓ On-time, on-budget delivery record</li>
                <li>✓ Ongoing support & maintenance</li>
              </ul>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-4">Modern Technology Stack</h3>
              <p className="text-gray-600 mb-4">We build with the latest technologies and best practices to ensure your solution is fast, secure, and future-proof.</p>
              <ul className="space-y-2 text-gray-600">
                <li>✓ React, Vue, Angular for frontend</li>
                <li>✓ Node.js, Python, Go for backend</li>
                <li>✓ Cloud-native architecture</li>
                <li>✓ Security-first approach</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-blue-600 text-white text-center">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Transform Your Business?</h2>
          <p className="text-xl mb-8 text-blue-100">Let's discuss your project and find the perfect solution</p>
          <Link to="/contact" className="inline-block px-8 py-3 bg-white text-blue-600 font-bold rounded-lg hover:bg-gray-100 transition">
            Schedule a Consultation
          </Link>
        </div>
      </section>
    </div>
  )
}
