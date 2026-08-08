import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const heroSlides = [
  {
    img: 'https://images.unsplash.com/photo-1743518186120-d39a33f64bd9?w=1600&h=900&fit=crop&auto=format',
    tag: 'Established 2002 · Colombo, Sri Lanka',
    heading: 'Building Sri Lanka\'s\nFuture, One Landmark\nat a Time.',
    sub: 'Commercial and residential developments across Colombo, crafted with precision, delivered with purpose.',
    cta: { label: 'Explore Projects', to: '/projects' },
    cta2: { label: 'About Us', to: '/about' },
  },
  {
    img: 'https://images.unsplash.com/photo-1758526116315-361575027838?w=1600&h=900&fit=crop&auto=format',
    tag: 'Featured Project',
    heading: 'Anara Residences\nLuxury Living in the\nHeart of Colombo 10.',
    sub: 'A 16-storey landmark with 33 thoughtfully designed 3-bedroom units opposite Ananda College.',
    cta: { label: 'Discover Anara', to: '/anara-residences' },
    cta2: { label: 'View Floor Plans', to: '/anara-residences#floor-plans' },
  },
  {
    img: 'https://images.unsplash.com/photo-1762758731316-419c3c283ed9?w=1600&h=900&fit=crop&auto=format',
    tag: 'Sustainability · Quality · Community',
    heading: 'Thoughtfully Designed.\nSustainably Built.\nTimely Delivered.',
    sub: 'Green building practices, smart technologies, and community-focused development since 2002.',
    cta: { label: 'Our Approach', to: '/about' },
    cta2: { label: 'Contact Us', to: '/contact' },
  },
]

const stats = [
  { value: '500+', label: 'Happy Clients' },
  { value: '20+', label: 'Completed Projects' },
  { value: '250,000+', label: 'Square Feet Developed' },
  { value: '20+', label: 'Years of Excellence' },
]

const projects = [
  {
    id: 1,
    img: 'https://images.unsplash.com/photo-1740904259901-2063800012ab?w=600&h=440&fit=crop&auto=format',
    name: 'Commercial A-Grade Building',
    location: 'Colombo 08, Sri Lanka',
    area: '27,000 Sqft · 9 Storeys',
    status: 'completed',
    type: 'Commercial',
  },
  {
    id: 2,
    img: 'https://images.unsplash.com/photo-1626705337675-c5b4c5756172?w=600&h=440&fit=crop&auto=format',
    name: 'Commercial A-Grade Building',
    location: 'Cotta Terrace, Colombo 08',
    area: '40,000 Sqft · 8 Storeys',
    status: 'completed',
    type: 'Commercial',
  },
  {
    id: 3,
    img: 'https://images.unsplash.com/photo-1740904258597-ac3105406453?w=600&h=440&fit=crop&auto=format',
    name: 'Luxury Apartment Building',
    location: 'Rajasinghe Road, Colombo 06',
    area: '35,000 Sqft · 35 Units',
    status: 'completed',
    type: 'Residential',
  },
  {
    id: 4,
    img: 'https://images.unsplash.com/photo-1742276996765-a29276857f21?w=600&h=440&fit=crop&auto=format',
    name: 'Commercial A-Grade Office',
    location: 'Colombo 08, Sri Lanka',
    area: '40,000 Sqft · 10 Storeys',
    status: 'ongoing',
    type: 'Commercial',
  },
  {
    id: 5,
    img: 'https://images.unsplash.com/photo-1758526116315-361575027838?w=600&h=440&fit=crop&auto=format',
    name: 'Anara Residences',
    location: 'Kularathna Mawatha, Colombo 10',
    area: '62,000 Sqft · 33 Units · 16 Storeys',
    status: 'upcoming',
    type: 'Residential',
  },
  {
    id: 6,
    img: 'https://images.unsplash.com/photo-1762758731316-419c3c283ed9?w=600&h=440&fit=crop&auto=format',
    name: 'Urban8 Residences',
    location: 'Danister De Silva Road, Colombo 08',
    area: '38,000 Sqft · 32 Units',
    status: 'upcoming',
    type: 'Residential',
  },
]

const filterLabels: Record<string, string> = {
  all: 'All Projects',
  completed: 'Completed',
  ongoing: 'Ongoing',
  upcoming: 'Upcoming',
}

export default function Home() {
  const [slide, setSlide] = useState(0)
  const [filter, setFilter] = useState('all')
  const [animating, setAnimating] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => {
      setAnimating(true)
      setTimeout(() => {
        setSlide((s) => (s + 1) % heroSlides.length)
        setAnimating(false)
      }, 400)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  const goTo = (i: number) => {
    setAnimating(true)
    setTimeout(() => {
      setSlide(i)
      setAnimating(false)
    }, 300)
  }

  const filtered = filter === 'all' ? projects : projects.filter((p) => p.status === filter)
  const current = heroSlides[slide]

  return (
    <div className="bg-[#F8F6F1]">
      {/* Hero Slideshow */}
      <section className="relative h-screen min-h-[600px] overflow-hidden">
        <div
          className={`absolute inset-0 transition-opacity duration-700 ${animating ? 'opacity-0' : 'opacity-100'}`}
          style={{
            backgroundImage: `url(${current.img})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
        </div>

        <div className="relative h-full flex items-end pb-24 px-6 lg:px-20 max-w-7xl mx-auto">
          <div className={`transition-all duration-700 ${animating ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
            <span className="inline-block px-3 py-1 bg-[#4A8C1C]/80 text-white text-xs font-semibold uppercase tracking-widest mb-5 rounded-sm">
              {current.tag}
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-white font-bold leading-tight mb-6 whitespace-pre-line">
              {current.heading}
            </h1>
            <p className="text-white/80 text-base md:text-lg max-w-xl mb-8 leading-relaxed">
              {current.sub}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to={current.cta.to}
                className="inline-flex items-center px-7 py-3.5 bg-[#4A8C1C] text-white font-semibold text-sm hover:bg-[#2E5A0F] transition-colors rounded-sm"
              >
                {current.cta.label}
              </Link>
              <Link
                to={current.cta2.to}
                className="inline-flex items-center px-7 py-3.5 bg-white/15 border border-white/40 text-white font-semibold text-sm hover:bg-white/25 transition-colors rounded-sm"
              >
                {current.cta2.label}
              </Link>
            </div>
          </div>
        </div>

        {/* Slide indicators */}
        <div className="absolute bottom-10 right-10 flex gap-2">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`h-1 rounded-full transition-all duration-300 ${
                i === slide ? 'w-8 bg-[#7CB82F]' : 'w-3 bg-white/40'
              }`}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/50">
          <span className="text-[10px] uppercase tracking-widest">Scroll</span>
          <div className="w-px h-8 bg-white/30" />
        </div>
      </section>

      {/* Stats strip */}
      <section className="bg-[#1C1C1C] py-0">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-[#2E2E2E]">
            {stats.map((s) => (
              <div key={s.label} className="py-10 px-8 text-center">
                <div className="font-display text-3xl lg:text-4xl font-bold text-[#7CB82F] mb-1">{s.value}</div>
                <div className="text-xs uppercase tracking-widest text-[#8C8680]">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About snippet */}
      <section className="py-24 px-6 lg:px-10 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-[#4A8C1C] text-xs uppercase tracking-widest font-semibold">About Green Valley Developments</span>
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-[#1C1C1C] mt-4 mb-6 leading-snug">
              Sri Lanka's Most Trusted Property Developer Since 2002
            </h2>
            <p className="text-[#5C5650] leading-relaxed mb-5">
              Established in Colombo 08, Green Valley Developments (PVT) LTD has been delivering thoughtfully designed, sustainable properties that enhance quality of life and create long-term value for homeowners, businesses, and investors.
            </p>
            <p className="text-[#5C5650] leading-relaxed mb-8">
              Our portfolio spans commercial A-Grade office buildings, luxury residential apartments, and mixed-use developments — all built to international standards with a deep respect for community and environment.
            </p>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#4A8C1C] hover:text-[#2E5A0F] border-b border-[#4A8C1C] pb-0.5 transition-colors"
            >
              Learn More About Us <span>→</span>
            </Link>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1743518186120-d39a33f64bd9?w=800&h=600&fit=crop&auto=format"
              alt="Colombo skyline"
              className="w-full h-80 lg:h-96 object-cover rounded-sm"
            />
            <div className="absolute -bottom-6 -left-6 bg-[#4A8C1C] text-white p-6 rounded-sm shadow-xl hidden lg:block">
              <div className="font-display text-2xl font-bold">20+</div>
              <div className="text-xs text-white/80 mt-1">Years of Excellence</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Project: Anara */}
      <section className="py-20 bg-[#1C1C1C]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between mb-10 gap-4">
            <div>
              <span className="text-[#7CB82F] text-xs uppercase tracking-widest font-semibold">Featured Project</span>
              <h2 className="font-display text-3xl lg:text-4xl font-bold text-white mt-2">Anara Residences</h2>
            </div>
            <Link
              to="/anara-residences"
              className="inline-flex items-center px-6 py-3 border border-[#4A8C1C] text-[#7CB82F] font-semibold text-sm hover:bg-[#4A8C1C] hover:text-white transition-colors rounded-sm"
            >
              Explore Anara →
            </Link>
          </div>
          <div className="grid lg:grid-cols-5 gap-1 rounded-sm overflow-hidden">
            <div className="lg:col-span-3 relative group">
              <img
                src="https://images.unsplash.com/photo-1758526116315-361575027838?w=900&h=600&fit=crop&auto=format"
                alt="Anara Residences"
                className="w-full h-64 lg:h-[480px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-8 left-8">
                <p className="font-display italic text-2xl text-white font-semibold">Anara Residences</p>
                <p className="text-white/70 text-sm mt-1">Kularathna Mawatha, Colombo 10</p>
              </div>
            </div>
            <div className="lg:col-span-2 flex flex-col gap-1">
              {[
                { label: 'Tower Height', value: '16 Storeys', img: 'https://images.unsplash.com/photo-1740904258597-ac3105406453?w=500&h=240&fit=crop&auto=format' },
                { label: 'Total Area', value: '62,000 Sqft', img: 'https://images.unsplash.com/photo-1762758731316-419c3c283ed9?w=500&h=240&fit=crop&auto=format' },
                { label: 'Units', value: '33 · 3BR', img: 'https://images.unsplash.com/photo-1626705337675-c5b4c5756172?w=500&h=240&fit=crop&auto=format' },
              ].map((item) => (
                <div key={item.label} className="relative flex-1 group overflow-hidden">
                  <img
                    src={item.img}
                    alt={item.label}
                    className="w-full h-36 lg:h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/40" />
                  <div className="absolute bottom-4 left-4">
                    <div className="text-white/60 text-xs">{item.label}</div>
                    <div className="text-white font-semibold text-sm">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8">
            {[
              { icon: '🏙️', label: 'Prime Location', desc: 'Opposite Ananda College' },
              { icon: '🌿', label: 'Green Features', desc: 'Sustainable design & solar' },
              { icon: '🏊', label: 'Full Amenities', desc: 'Pool, gym, lounge & more' },
              { icon: '🔑', label: 'Ready to Own', desc: 'Financing assistance available' },
            ].map((f) => (
              <div key={f.label} className="flex items-start gap-3">
                <span className="text-2xl">{f.icon}</span>
                <div>
                  <div className="text-white text-sm font-semibold">{f.label}</div>
                  <div className="text-[#8C8680] text-xs mt-0.5">{f.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects section */}
      <section className="py-24 px-6 lg:px-10 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-[#4A8C1C] text-xs uppercase tracking-widest font-semibold">Our Portfolio</span>
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-[#1C1C1C] mt-2">Projects</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {Object.entries(filterLabels).map(([key, label]) => (
              <button
                key={key}
                onClick={() => setFilter(key)}
                className={`px-4 py-2 text-xs font-semibold uppercase tracking-wide rounded-sm border transition-colors ${
                  filter === key
                    ? 'bg-[#4A8C1C] text-white border-[#4A8C1C]'
                    : 'bg-white text-[#5C5650] border-[#D4CEC4] hover:border-[#4A8C1C] hover:text-[#4A8C1C]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((p) => (
            <div key={p.id} className="group bg-white rounded-sm overflow-hidden shadow-sm hover:shadow-lg transition-shadow border border-[#E8E3D9]">
              <div className="overflow-hidden relative">
                <img
                  src={p.img}
                  alt={p.name}
                  className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className={`absolute top-3 right-3 text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-sm ${
                  p.status === 'completed' ? 'bg-[#1C1C1C] text-white' :
                  p.status === 'ongoing' ? 'bg-[#4A8C1C] text-white' :
                  'bg-[#E8A020] text-white'
                }`}>
                  {p.status}
                </span>
              </div>
              <div className="p-5">
                <span className="text-[10px] font-semibold uppercase tracking-widest text-[#4A8C1C]">{p.type}</span>
                <h3 className="font-display text-lg font-semibold text-[#1C1C1C] mt-1 mb-1">{p.name}</h3>
                <p className="text-sm text-[#8C8680] mb-1">{p.location}</p>
                <p className="text-xs text-[#A0998F]">{p.area}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            to="/projects"
            className="inline-flex items-center px-8 py-3.5 bg-[#1C1C1C] text-white font-semibold text-sm hover:bg-[#4A8C1C] transition-colors rounded-sm"
          >
            View All Projects
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-24 relative overflow-hidden"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1743518186120-d39a33f64bd9?w=1600&h=600&fit=crop&auto=format)',
          backgroundSize: 'cover',
          backgroundPosition: 'center 30%',
        }}
      >
        <div className="absolute inset-0 bg-[#1C1C1C]/80" />
        <div className="relative max-w-4xl mx-auto px-6 lg:px-10 text-center">
          <span className="text-[#7CB82F] text-xs uppercase tracking-widest font-semibold">Get in Touch</span>
          <h2 className="font-display text-3xl lg:text-5xl font-bold text-white mt-4 mb-6">
            Ready to Find Your Perfect Space?
          </h2>
          <p className="text-white/70 text-base md:text-lg mb-10 max-w-2xl mx-auto">
            Whether you're looking for a luxury residence, commercial space, or investment opportunity — our team is here to guide you every step of the way.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center px-8 py-4 bg-[#4A8C1C] text-white font-semibold hover:bg-[#2E5A0F] transition-colors rounded-sm"
            >
              Contact Us Today
            </Link>
            <Link
              to="/anara-residences"
              className="inline-flex items-center px-8 py-4 bg-white/10 border border-white/30 text-white font-semibold hover:bg-white/20 transition-colors rounded-sm"
            >
              View Anara Residences
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
