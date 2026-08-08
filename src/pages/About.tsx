import { Link } from 'react-router-dom'

const coreValues = [
  {
    icon: '⚖️',
    title: 'Integrity',
    desc: 'Transparent dealings and ethical business practices in every aspect of our work.',
  },
  {
    icon: '🏗️',
    title: 'Quality',
    desc: 'High construction standards and meticulous attention to detail across all projects.',
  },
  {
    icon: '🌿',
    title: 'Sustainability',
    desc: 'Environmentally responsible design and operations for a greener tomorrow.',
  },
  {
    icon: '🤝',
    title: 'Customer Focus',
    desc: 'Superior service before, during, and after sale — you are our priority.',
  },
  {
    icon: '💡',
    title: 'Innovation',
    desc: 'Modern design, smart technologies, and efficient processes that shape the future.',
  },
  {
    icon: '🏘️',
    title: 'Community',
    desc: 'Developments that strengthen neighbourhoods and support local economies.',
  },
]

const services = [
  {
    title: 'Residential & Commercial Developments',
    desc: 'Apartments, office buildings, mixed-use centres, and retail spaces designed to the highest standards.',
    icon: '🏢',
  },
  {
    title: 'Project Planning & Design',
    desc: 'End-to-end master planning, architecture, and interior design with a focus on liveability.',
    icon: '📐',
  },
  {
    title: 'Construction Management',
    desc: 'End-to-end project delivery with rigorous quality control and timely completion.',
    icon: '🔧',
  },
  {
    title: 'Property Management',
    desc: 'Facility management, leasing support, and comprehensive post-sales service.',
    icon: '🗝️',
  },
  {
    title: 'Investment & Advisory',
    desc: 'Real estate investment opportunities and in-depth feasibility studies for smart investing.',
    icon: '📈',
  },
]

const leadership = [
  { name: 'Pujitha Batuwitaarachchi', title: 'Chief Executive Officer' },
  { name: 'Nimesh Batuwitaarachchi', title: 'Director, Development & Construction' },
  { name: 'Nilupul Batuwitaarachchi', title: 'Director, Sales, Marketing & Finance' },
]

export default function About() {
  return (
    <div className="bg-[#F8F6F1]">
      {/* Hero */}
      <section
        className="relative pt-32 pb-24 px-6 lg:px-10 overflow-hidden"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1742276996765-a29276857f21?w=1600&h=700&fit=crop&auto=format)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-[#1C1C1C]/75" />
        <div className="relative max-w-4xl mx-auto text-center">
          <span className="text-[#7CB82F] text-xs uppercase tracking-widest font-semibold">Who We Are</span>
          <h1 className="font-display text-4xl lg:text-6xl font-bold text-white mt-4 mb-6">About Us</h1>
          <p className="text-white/75 text-base lg:text-lg max-w-2xl mx-auto">
            Building Sri Lanka's most trusted and innovative property developments since 2002.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 px-6 lg:px-10 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-3 gap-12 items-start">
          <div className="lg:col-span-2">
            <span className="text-[#4A8C1C] text-xs uppercase tracking-widest font-semibold">Our Story</span>
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-[#1C1C1C] mt-4 mb-6">
              Green Valley Developments (PVT) LTD
            </h2>
            <p className="text-[#5C5650] leading-relaxed mb-4">
              Founded in 2002 and headquartered in Colombo 08, Green Valley Developments has grown from a boutique developer into one of Sri Lanka's most respected names in commercial and residential real estate. We specialise in delivering sustainable, high-quality properties that stand the test of time.
            </p>
            <p className="text-[#5C5650] leading-relaxed mb-4">
              Our developments span the length of Colombo — from B-Grade commercial buildings in Colombo 09 to A-Grade office towers in Colombo 08, and luxury residential apartments in Colombo 06 and 10. Every project we undertake reflects our commitment to design excellence, community impact, and environmental stewardship.
            </p>
            <p className="text-[#5C5650] leading-relaxed">
              With over 250,000 square feet of developed space and 500+ satisfied clients, we continue to set new benchmarks in Sri Lankan real estate.
            </p>
          </div>
          <div className="space-y-6">
            <div className="bg-[#1C1C1C] text-white p-8 rounded-sm">
              <h3 className="font-display text-lg font-semibold text-[#7CB82F] mb-3">Our Mission</h3>
              <p className="text-white/80 text-sm leading-relaxed">
                Deliver thoughtfully designed, sustainable properties that enhance quality of life and create long-term value for homeowners, businesses, and investors.
              </p>
            </div>
            <div className="bg-[#4A8C1C] text-white p-8 rounded-sm">
              <h3 className="font-display text-lg font-semibold mb-3">Our Vision</h3>
              <p className="text-white/90 text-sm leading-relaxed">
                To be Sri Lanka's most trusted and innovative property developer, setting benchmarks in design excellence, environmental stewardship, and community impact.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-14">
            <span className="text-[#4A8C1C] text-xs uppercase tracking-widest font-semibold">What We Stand For</span>
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-[#1C1C1C] mt-3">Core Values</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {coreValues.map((v) => (
              <div key={v.title} className="group p-8 border border-[#E8E3D9] rounded-sm hover:border-[#4A8C1C] hover:shadow-md transition-all">
                <span className="text-3xl mb-4 block">{v.icon}</span>
                <h3 className="font-display text-xl font-semibold text-[#1C1C1C] mb-3">{v.title}</h3>
                <p className="text-sm text-[#5C5650] leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 px-6 lg:px-10 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <span className="text-[#4A8C1C] text-xs uppercase tracking-widest font-semibold">What We Do</span>
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-[#1C1C1C] mt-3 mb-8">Our Services</h2>
            <div className="space-y-6">
              {services.map((s) => (
                <div key={s.title} className="flex gap-5 group">
                  <div className="w-12 h-12 bg-[#F0F7E8] flex items-center justify-center rounded-sm shrink-0 group-hover:bg-[#4A8C1C] transition-colors text-xl">
                    {s.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#1C1C1C] mb-1">{s.title}</h3>
                    <p className="text-sm text-[#5C5650] leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1626705337675-c5b4c5756172?w=800&h=700&fit=crop&auto=format"
              alt="Commercial building"
              className="w-full h-[480px] object-cover rounded-sm"
            />
            <div className="absolute top-6 -left-6 bg-white shadow-xl p-5 rounded-sm hidden lg:block border border-[#E8E3D9]">
              <div className="font-display text-2xl font-bold text-[#4A8C1C]">A-Grade</div>
              <div className="text-xs text-[#8C8680] mt-0.5">Commercial Standards</div>
            </div>
          </div>
        </div>
      </section>

      {/* Sustainability & Innovation */}
      <section className="py-20 bg-[#1C1C1C]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <span className="text-[#7CB82F] text-xs uppercase tracking-widest font-semibold">Green Building</span>
              <h2 className="font-display text-3xl font-bold text-white mt-3 mb-8">Sustainability & Innovation</h2>
              <ul className="space-y-4">
                {[
                  'Green building practices: energy-efficient design, LED lighting, high-performance glazing, and natural ventilation strategies.',
                  'Renewable energy: rooftop solar PV on select developments.',
                  'Water management: rainwater harvesting, low-flow fixtures, and wastewater recycling.',
                  'Landscape & biodiversity: native planting, urban green corridors, and communal open spaces.',
                  'Smart living features: building automation, remote management, and high-speed connectivity.',
                ].map((item) => (
                  <li key={item} className="flex gap-3 items-start">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#7CB82F] mt-2 shrink-0" />
                    <p className="text-white/75 text-sm leading-relaxed">{item}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <span className="text-[#7CB82F] text-xs uppercase tracking-widest font-semibold">Standards</span>
              <h2 className="font-display text-3xl font-bold text-white mt-3 mb-8">Quality & Certifications</h2>
              <ul className="space-y-4 mb-10">
                {[
                  'Adherence to local building codes and international construction standards.',
                  'Quality assurance through third-party inspections and testing.',
                  'Pursuit of green building ratings where applicable (LEED/SB Green/SLGBC).',
                ].map((item) => (
                  <li key={item} className="flex gap-3 items-start">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#7CB82F] mt-2 shrink-0" />
                    <p className="text-white/75 text-sm leading-relaxed">{item}</p>
                  </li>
                ))}
              </ul>
              <div className="border-t border-[#2E2E2E] pt-8">
                <span className="text-[#7CB82F] text-xs uppercase tracking-widest font-semibold block mb-4">Corporate Social Responsibility</span>
                <ul className="space-y-3">
                  {[
                    'Contributions to local schools, clinics, and public amenities in project areas.',
                    'Skills development: training and employment for local contractors and labour.',
                    'Environmental programs: tree planting, waste reduction, and community awareness campaigns.',
                  ].map((item) => (
                    <li key={item} className="flex gap-3 items-start">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#7CB82F] mt-2 shrink-0" />
                      <p className="text-white/75 text-sm leading-relaxed">{item}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-24 px-6 lg:px-10 max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-[#4A8C1C] text-xs uppercase tracking-widest font-semibold">Our Team</span>
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-[#1C1C1C] mt-3">Leadership & Governance</h2>
          <p className="text-[#5C5650] text-sm mt-4 max-w-xl mx-auto">
            Our board comprises experienced professionals from real estate, finance, and engineering sectors with a commitment to transparent reporting and stakeholder engagement.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-3xl mx-auto">
          {leadership.map((l) => (
            <div key={l.name} className="text-center p-8 border border-[#E8E3D9] rounded-sm bg-white hover:shadow-md transition-shadow">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#7CB82F] to-[#2E5A0F] mx-auto mb-5 flex items-center justify-center">
                <span className="text-white font-bold font-display text-xl">{l.name[0]}</span>
              </div>
              <h3 className="font-semibold text-[#1C1C1C] text-sm mb-1">{l.name}</h3>
              <p className="text-xs text-[#4A8C1C] font-medium">{l.title}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Financial Strength & Customer Experience */}
      <section className="py-20 bg-[#F0F7E8]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <span className="text-[#4A8C1C] text-xs uppercase tracking-widest font-semibold">Partnerships</span>
              <h2 className="font-display text-2xl font-bold text-[#1C1C1C] mt-3 mb-6">Financial Strength & Partnerships</h2>
              <ul className="space-y-3">
                {[
                  'Strategic partnerships with leading banks, architects, and construction firms.',
                  'Proven track record of delivering projects on schedule and within budget.',
                  'Transparent financial reporting and strong risk management protocols.',
                ].map((item) => (
                  <li key={item} className="flex gap-3 items-start">
                    <div className="w-5 h-5 rounded-full bg-[#4A8C1C] flex items-center justify-center shrink-0 mt-0.5">
                      <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <p className="text-sm text-[#5C5650] leading-relaxed">{item}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <span className="text-[#4A8C1C] text-xs uppercase tracking-widest font-semibold">Client Care</span>
              <h2 className="font-display text-2xl font-bold text-[#1C1C1C] mt-3 mb-6">Customer Experience</h2>
              <ul className="space-y-3">
                {[
                  'End-to-end sales support: clear purchase process, transparent pricing, and financing assistance.',
                  'After-sales service and property management for long-term asset care.',
                  'Regular client communications and community engagement events.',
                ].map((item) => (
                  <li key={item} className="flex gap-3 items-start">
                    <div className="w-5 h-5 rounded-full bg-[#4A8C1C] flex items-center justify-center shrink-0 mt-0.5">
                      <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <p className="text-sm text-[#5C5650] leading-relaxed">{item}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 lg:px-10 bg-[#4A8C1C]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display text-3xl font-bold text-white mb-4">
            Ready to Work With Us?
          </h2>
          <p className="text-white/80 mb-8">
            Contact our team today to discuss your property goals.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="px-8 py-3.5 bg-white text-[#4A8C1C] font-semibold text-sm hover:bg-[#F0F7E8] transition-colors rounded-sm">
              Get in Touch
            </Link>
            <Link to="/projects" className="px-8 py-3.5 border border-white text-white font-semibold text-sm hover:bg-white/10 transition-colors rounded-sm">
              View Our Projects
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
