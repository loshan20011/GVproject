import { useState } from 'react'
import { Link } from 'react-router-dom'

const projects = [
  {
    id: 1,
    img: 'https://images.unsplash.com/photo-1740904259901-2063800012ab?w=700&h=500&fit=crop&auto=format',
    name: 'Commercial B-Grade Building',
    location: 'Colombo 09, Sri Lanka',
    area: '12,000 Sqft',
    storeys: '4 Storeys',
    status: 'completed',
    category: 'Commercial',
    desc: 'Commercial B-Grade building designed, constructed and successfully leased to the government.',
    outcome: 'Leased',
  },
  {
    id: 2,
    img: 'https://images.unsplash.com/photo-1626705337675-c5b4c5756172?w=700&h=500&fit=crop&auto=format',
    name: 'Commercial B-Grade Building',
    location: 'Colombo 09, Sri Lanka',
    area: '15,000 Sqft',
    storeys: '5 Storeys',
    status: 'completed',
    category: 'Commercial',
    desc: 'Commercial B-Grade building designed, constructed and successfully sold.',
    outcome: 'Sold',
  },
  {
    id: 3,
    img: 'https://images.unsplash.com/photo-1740904258597-ac3105406453?w=700&h=500&fit=crop&auto=format',
    name: 'Commercial A-Grade Building',
    location: 'Colombo 08, Sri Lanka',
    area: '27,000 Sqft',
    storeys: '9 Storeys',
    status: 'completed',
    category: 'Commercial',
    desc: 'Commercial A-Grade office building on rent to the government. Designed, constructed and successfully leased.',
    outcome: 'Leased',
  },
  {
    id: 4,
    img: 'https://images.unsplash.com/photo-1762758731316-419c3c283ed9?w=700&h=500&fit=crop&auto=format',
    name: 'Commercial A-Grade Building',
    location: 'Cotta Terrace, Colombo 08',
    area: '40,000 Sqft',
    storeys: '8 Storeys',
    status: 'completed',
    category: 'Commercial',
    desc: 'Commercial A-Grade building on rent to the government. Designed, constructed and successfully leased.',
    outcome: 'Leased',
  },
  {
    id: 5,
    img: 'https://images.unsplash.com/photo-1742276996765-a29276857f21?w=700&h=500&fit=crop&auto=format',
    name: 'Commercial A-Grade Building',
    location: 'Kotte Road, Rajagiriya',
    area: '24,000 Sqft',
    storeys: '9 Storeys',
    status: 'completed',
    category: 'Commercial',
    desc: 'Commercial A-Grade building on rent to local and multinational tenants.',
    outcome: 'Leased',
  },
  {
    id: 6,
    img: 'https://images.unsplash.com/photo-1695748218745-cea1e47cbbf1?w=700&h=500&fit=crop&auto=format',
    name: 'Luxury Apartment Building',
    location: 'Rajasinghe Road, Colombo 06',
    area: '35,000 Sqft',
    storeys: '35 Units · 2 & 3BR',
    status: 'completed',
    category: 'Residential',
    desc: 'Luxury apartment building consisting of thoughtfully designed 2 and 3 bedroom units.',
    outcome: 'Sold',
  },
  {
    id: 7,
    img: 'https://images.unsplash.com/photo-1621131491441-f43835a00e41?w=700&h=500&fit=crop&auto=format',
    name: 'Affordable Apartment Building',
    location: '40th Lane, Colombo 06',
    area: '38,000 Sqft',
    storeys: '35 Units · 2 & 3BR',
    status: 'completed',
    category: 'Residential',
    desc: 'Apartment building comprising 2 and 3 bedroom affordable units, successfully sold.',
    outcome: 'Sold',
  },
  {
    id: 8,
    img: 'https://images.unsplash.com/photo-1758526116315-361575027838?w=700&h=500&fit=crop&auto=format',
    name: 'Commercial A-Grade Office',
    location: 'Colombo 08, Sri Lanka',
    area: '40,000 Sqft',
    storeys: '10 Storeys',
    status: 'ongoing',
    category: 'Commercial',
    desc: 'Commercial A-Grade office spaces near transportation hubs, for local and international tenants.',
    outcome: 'Under Construction',
  },
  {
    id: 9,
    img: 'https://images.unsplash.com/photo-1762758731316-419c3c283ed9?w=700&h=500&fit=crop&auto=format',
    name: 'Urban8 Residences',
    location: 'Danister De Silva Road, Colombo 08',
    area: '38,000 Sqft',
    storeys: '32 Units · 2 & 3BR',
    status: 'upcoming',
    category: 'Residential',
    desc: 'A luxury residential tower conveniently located near major hospitals and schools.',
    outcome: 'Pre-Launch',
  },
  {
    id: 10,
    img: 'https://images.unsplash.com/photo-1740904258597-ac3105406453?w=700&h=500&fit=crop&auto=format',
    name: 'Boutique Luxury Apartments',
    location: 'Ananda Mawatha, Colombo 10',
    area: '11,000 Sqft',
    storeys: '4 Exclusive Units · 3BR',
    status: 'upcoming',
    category: 'Residential',
    desc: 'A luxury boutique apartment complex with only 4 exclusive 3-bedroom units at 2,000 sqft each.',
    outcome: 'Pre-Launch',
  },
  {
    id: 11,
    img: 'https://images.unsplash.com/photo-1758526116315-361575027838?w=700&h=500&fit=crop&auto=format',
    name: 'Anara Residences',
    location: 'Kularathna Mawatha, Colombo 10',
    area: '62,000 Sqft',
    storeys: '16 Storeys · 33 Units',
    status: 'upcoming',
    category: 'Residential',
    desc: 'A luxury 16-storey apartment building with 33 well-designed 3-bedroom units with all modern amenities.',
    outcome: 'Featured',
    featured: true,
  },
]

const tabs = [
  { key: 'all', label: 'All Projects' },
  { key: 'completed', label: 'Completed' },
  { key: 'ongoing', label: 'Ongoing' },
  { key: 'upcoming', label: 'Upcoming' },
]

const statusColors: Record<string, string> = {
  completed: 'bg-[#1C1C1C] text-white',
  ongoing: 'bg-[#4A8C1C] text-white',
  upcoming: 'bg-[#E8A020] text-white',
}

export default function Projects() {
  const [filter, setFilter] = useState('all')

  const filtered = filter === 'all' ? projects : projects.filter((p) => p.status === filter)

  return (
    <div className="bg-[#F8F6F1]">
      {/* Hero */}
      <section
        className="relative pt-32 pb-20 px-6 lg:px-10 overflow-hidden"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1742276996765-a29276857f21?w=1600&h=600&fit=crop&auto=format)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-[#1C1C1C]/75" />
        <div className="relative max-w-4xl mx-auto text-center">
          <span className="text-[#7CB82F] text-xs uppercase tracking-widest font-semibold">Our Portfolio</span>
          <h1 className="font-display text-4xl lg:text-6xl font-bold text-white mt-4 mb-4">Projects</h1>
          <p className="text-white/75 text-base max-w-xl mx-auto">
            Completed, ongoing, and upcoming developments across Colombo, Sri Lanka.
          </p>
        </div>
      </section>

      {/* Filter + Grid */}
      <section className="py-16 px-6 lg:px-10 max-w-7xl mx-auto">
        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2 mb-10">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setFilter(t.key)}
              className={`px-5 py-2.5 text-xs font-semibold uppercase tracking-widest rounded-sm border transition-colors ${
                filter === t.key
                  ? 'bg-[#4A8C1C] text-white border-[#4A8C1C]'
                  : 'bg-white text-[#5C5650] border-[#D4CEC4] hover:border-[#4A8C1C] hover:text-[#4A8C1C]'
              }`}
            >
              {t.label}
              <span className={`ml-2 px-1.5 py-0.5 rounded-full text-[10px] ${
                filter === t.key ? 'bg-white/20' : 'bg-[#E8E3D9]'
              }`}>
                {t.key === 'all' ? projects.length : projects.filter((p) => p.status === t.key).length}
              </span>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((p) => (
            <div
              key={p.id}
              className={`group bg-white rounded-sm overflow-hidden shadow-sm hover:shadow-xl transition-all border ${
                p.featured ? 'border-[#4A8C1C] ring-1 ring-[#4A8C1C]/20' : 'border-[#E8E3D9]'
              }`}
            >
              <div className="relative overflow-hidden">
                <img
                  src={p.img}
                  alt={p.name}
                  className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-600"
                />
                <div className="absolute top-3 left-3 flex gap-2">
                  <span className={`text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-sm ${statusColors[p.status]}`}>
                    {p.status}
                  </span>
                  {p.featured && (
                    <span className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-sm bg-[#7CB82F] text-white">
                      Featured
                    </span>
                  )}
                </div>
                <span className="absolute top-3 right-3 text-[10px] font-semibold px-2 py-1 bg-white/90 text-[#4A8C1C] rounded-sm">
                  {p.category}
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-display text-lg font-semibold text-[#1C1C1C] mb-1">{p.name}</h3>
                <p className="text-xs text-[#4A8C1C] font-semibold mb-2">{p.location}</p>
                <p className="text-sm text-[#5C5650] leading-relaxed mb-4">{p.desc}</p>
                <div className="flex items-center justify-between border-t border-[#E8E3D9] pt-4">
                  <div>
                    <div className="text-xs text-[#8C8680]">{p.area} · {p.storeys}</div>
                  </div>
                  <span className="text-xs font-semibold text-[#4A8C1C]">{p.outcome}</span>
                </div>
                {p.featured && (
                  <Link
                    to="/anara-residences"
                    className="mt-4 block w-full text-center py-2.5 bg-[#4A8C1C] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#2E5A0F] transition-colors rounded-sm"
                  >
                    View Project Details →
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-6 lg:px-10 bg-[#1C1C1C] text-center">
        <h2 className="font-display text-2xl lg:text-3xl font-bold text-white mb-4">
          Interested in One of Our Projects?
        </h2>
        <p className="text-white/60 text-sm mb-8 max-w-xl mx-auto">
          Our sales team is available to guide you through the purchase process, financing options, and unit selection.
        </p>
        <Link to="/contact" className="inline-flex items-center px-8 py-3.5 bg-[#4A8C1C] text-white font-semibold text-sm hover:bg-[#2E5A0F] transition-colors rounded-sm">
          Contact Our Sales Team
        </Link>
      </section>
    </div>
  )
}
