export default function About() {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="py-16 md:py-24 bg-gray-900 text-white">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About EliteFdo</h1>
          <p className="text-xl text-gray-300">Building digital solutions that drive real business impact</p>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 md:py-24">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6 text-gray-900">Our Story</h2>
              <p className="text-gray-600 mb-4">
                Founded in 2016, EliteFdo started with a simple mission: help businesses leverage technology to achieve their goals. What began as a small team of passionate developers has grown into a full-service digital agency trusted by enterprises across multiple industries.
              </p>
              <p className="text-gray-600 mb-4">
                We've always believed that great software isn't just about code—it's about understanding your business, your customers, and your vision. That's why we partner closely with every client to deliver solutions that truly make a difference.
              </p>
              <p className="text-gray-600">
                Today, we're proud to have delivered over 50 projects for clients ranging from startups to Fortune 500 companies, with a consistent track record of exceeding expectations.
              </p>
            </div>
            <div className="bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg p-12 text-white h-96 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl font-bold mb-4">50+</div>
                <p className="text-xl">Projects Delivered Since 2016</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container-custom">
          <h2 className="section-title">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Excellence',
                desc: 'We deliver high-quality solutions that exceed expectations and stand the test of time.'
              },
              {
                title: 'Integrity',
                desc: 'Transparency and honesty in all our dealings. We communicate clearly and deliver on our promises.'
              },
              {
                title: 'Innovation',
                desc: 'We stay on the cutting edge of technology and constantly explore new ways to solve problems.'
              },
              {
                title: 'Collaboration',
                desc: 'We work as an extension of your team, listening and adapting to your evolving needs.'
              },
              {
                title: 'Impact',
                desc: 'Our goal is to create meaningful change in your business through thoughtful technology solutions.'
              },
              {
                title: 'Growth',
                desc: 'We invest in our team and our clients, fostering continuous learning and development.'
              }
            ].map((value, idx) => (
              <div key={idx} className="bg-white p-8 rounded-lg">
                <h3 className="text-xl font-bold mb-3 text-gray-900">{value.title}</h3>
                <p className="text-gray-600">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 md:py-24">
        <div className="container-custom">
          <h2 className="section-title">Our Team</h2>
          <p className="text-lg text-gray-600 max-w-2xl mb-12">
            We're a diverse group of designers, developers, and strategists united by a passion for building exceptional digital products.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { name: 'Sarah Johnson', role: 'Founder & CEO', specialty: 'Strategy & Leadership' },
              { name: 'Mike Chen', role: 'CTO', specialty: 'Full Stack Development' },
              { name: 'Emma Davis', role: 'Design Director', specialty: 'UI/UX Design' },
              { name: 'Alex Kumar', role: 'Lead Developer', specialty: 'Backend Architecture' }
            ].map((member, idx) => (
              <div key={idx} className="bg-gray-100 rounded-lg p-6 text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full mx-auto mb-4"></div>
                <h3 className="text-lg font-bold text-gray-900">{member.name}</h3>
                <p className="text-blue-600 font-semibold mb-2">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.specialty}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 md:py-24 bg-blue-600 text-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold mb-2">8+</div>
              <p className="text-xl">Years in Business</p>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">50+</div>
              <p className="text-xl">Projects Completed</p>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">40+</div>
              <p className="text-xl">Happy Clients</p>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">25+</div>
              <p className="text-xl">Team Members</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
