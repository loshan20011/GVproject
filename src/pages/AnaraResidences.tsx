import { useState } from 'react'

const galleryImages = [
  'https://images.unsplash.com/photo-1758526116315-361575027838?w=800&h=600&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1762758731316-419c3c283ed9?w=800&h=600&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1740904258597-ac3105406453?w=800&h=600&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1626705337675-c5b4c5756172?w=800&h=600&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1740904259901-2063800012ab?w=800&h=600&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1743518186120-d39a33f64bd9?w=800&h=600&fit=crop&auto=format',
]

const amenities = [
  { icon: '🏊', label: 'Swimming Pool' },
  { icon: '🏋️', label: 'Fitness Centre' },
  { icon: '🛋️', label: 'Residents\' Lounge' },
  { icon: '🚗', label: 'Basement Parking' },
  { icon: '🌿', label: 'Rooftop Garden' },
  { icon: '🔒', label: '24/7 Security' },
  { icon: '⚡', label: 'Backup Generator' },
  { icon: '🌐', label: 'High-Speed Fibre' },
]

const buildingFeatures = [
  'Energy-efficient glazing and LED lighting throughout',
  'Rooftop solar PV panels for common area power',
  'Rainwater harvesting and water-recycling systems',
  'Building automation with remote management',
  'Three high-speed lifts with emergency backup',
  'Fire detection, suppression, and evacuation systems',
  'Seismically designed reinforced concrete structure',
  'Designated waste sorting and recycling facilities',
]

const unitFeatures = [
  '3-bedroom units with open-plan living and dining',
  'Floor-to-ceiling windows with city and green views',
  'Premium kitchen with built-in European appliances',
  'Large private balconies on every unit',
  'Two bathrooms with imported fixtures',
  'Built-in wardrobes in all bedrooms',
  'Air-conditioning provision in all rooms',
  'Smart home automation ready',
]

const floorPlans = [
  { type: 'Type A', beds: '3 Bed', baths: '2 Bath', area: '1,800 – 2,000 sqft', floor: 'Floors 2–8', img: 'https://images.unsplash.com/photo-1626705337675-c5b4c5756172?w=500&h=350&fit=crop&auto=format' },
  { type: 'Type B', beds: '3 Bed', baths: '2 Bath', area: '2,000 – 2,200 sqft', floor: 'Floors 9–14', img: 'https://images.unsplash.com/photo-1762758731316-419c3c283ed9?w=500&h=350&fit=crop&auto=format' },
  { type: 'Type C (Penthouse)', beds: '3 Bed', baths: '3 Bath', area: '2,400+ sqft', floor: 'Floors 15–16', img: 'https://images.unsplash.com/photo-1740904258597-ac3105406453?w=500&h=350&fit=crop&auto=format' },
]

export default function AnaraResidences() {
  const [lightbox, setLightbox] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', unit: '', message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="bg-[#F8F6F1]">
      {/* Hero */}
      <section
        className="relative min-h-screen flex items-end pb-24 overflow-hidden"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1758526116315-361575027838?w=1600&h=1000&fit=crop&auto=format)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-20 w-full">
          <div className="max-w-2xl">
            <span className="inline-block px-3 py-1 bg-[#4A8C1C]/80 text-white text-xs font-bold uppercase tracking-widest mb-5 rounded-sm">
              Upcoming · Colombo 10
            </span>
            <h1 className="font-display text-5xl lg:text-7xl font-bold text-white mb-4 leading-tight">
              Anara<br />Residences
            </h1>
            <p className="text-white/80 text-base lg:text-lg mb-8 leading-relaxed max-w-xl">
              A 16-storey luxury residential tower with 33 thoughtfully designed 3-bedroom units, all modern amenities, opposite Ananda College.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => alert('Brochure download would be available here.')}
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#4A8C1C] text-white font-semibold text-sm hover:bg-[#2E5A0F] transition-colors rounded-sm"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Download Brochure
              </button>
              <a
                href="#inquiry"
                className="inline-flex items-center px-7 py-3.5 bg-white/15 border border-white/40 text-white font-semibold text-sm hover:bg-white/25 transition-colors rounded-sm"
              >
                Register Interest
              </a>
            </div>
          </div>
          {/* Key stats */}
          <div className="flex flex-wrap gap-8 mt-12 pt-8 border-t border-white/20">
            {[
              { label: 'Storeys', value: '16' },
              { label: 'Total Units', value: '33' },
              { label: 'Unit Type', value: '3BR' },
              { label: 'Total Area', value: '62,000 Sqft' },
            ].map((s) => (
              <div key={s.label}>
                <div className="font-display text-2xl font-bold text-[#7CB82F]">{s.value}</div>
                <div className="text-white/60 text-xs uppercase tracking-wider">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-24 px-6 lg:px-10 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-[#4A8C1C] text-xs uppercase tracking-widest font-semibold">Introduction</span>
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-[#1C1C1C] mt-4 mb-6">
              Why Choose Anara Residences?
            </h2>
            <p className="text-[#5C5650] leading-relaxed mb-5">
              Located on Kularathna Mawatha, Colombo 10, directly opposite Ananda College, Anara Residences is positioned in one of Colombo's most prestigious and well-connected neighbourhoods. With 62,000 square feet of thoughtfully designed living space across 16 floors, this development redefines luxury residential living in Sri Lanka.
            </p>
            <p className="text-[#5C5650] leading-relaxed mb-5">
              Every one of the 33 three-bedroom units has been designed with an open-plan layout, floor-to-ceiling windows, large private balconies, and premium finishes that reflect Green Valley's commitment to quality and livability.
            </p>
            <p className="text-[#5C5650] leading-relaxed">
              From its rooftop garden and solar panels to smart home automation readiness, Anara embodies the future of sustainable urban living in Colombo.
            </p>
            <div className="grid grid-cols-2 gap-5 mt-8">
              {[
                { label: 'Location', value: 'Colombo 10, near Ananda College' },
                { label: 'Developer', value: 'Green Valley Developments (PVT) LTD' },
                { label: 'Unit Size', value: '1,800 – 2,400+ sqft' },
                { label: 'Handover', value: 'Contact for timeline' },
              ].map((d) => (
                <div key={d.label} className="border-l-2 border-[#4A8C1C] pl-4">
                  <div className="text-[10px] uppercase tracking-widest text-[#4A8C1C] font-semibold">{d.label}</div>
                  <div className="text-sm text-[#1C1C1C] font-medium mt-0.5">{d.value}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              'https://images.unsplash.com/photo-1758526116315-361575027838?w=500&h=380&fit=crop&auto=format',
              'https://images.unsplash.com/photo-1762758731316-419c3c283ed9?w=500&h=380&fit=crop&auto=format',
              'https://images.unsplash.com/photo-1740904258597-ac3105406453?w=500&h=380&fit=crop&auto=format',
              'https://images.unsplash.com/photo-1626705337675-c5b4c5756172?w=500&h=380&fit=crop&auto=format',
            ].map((img, i) => (
              <img
                key={i}
                src={img}
                alt={`Anara Residences highlight ${i + 1}`}
                className="w-full h-44 object-cover rounded-sm hover:opacity-90 transition-opacity cursor-pointer"
                onClick={() => setLightbox(img)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Floor Plans */}
      <section id="floor-plans" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-12">
            <span className="text-[#4A8C1C] text-xs uppercase tracking-widest font-semibold">Unit Types</span>
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-[#1C1C1C] mt-3">Floor Plans & Units</h2>
            <p className="text-[#5C5650] text-sm mt-3 max-w-xl mx-auto">
              All units are 3-bedroom configurations. Floor level determines view quality and unit size.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {floorPlans.map((fp) => (
              <div key={fp.type} className="group border border-[#E8E3D9] rounded-sm overflow-hidden hover:shadow-lg transition-shadow bg-white">
                <div className="relative overflow-hidden">
                  <img
                    src={fp.img}
                    alt={fp.type}
                    className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1C]/70 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <span className="font-display text-lg font-bold text-white">{fp.type}</span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="grid grid-cols-2 gap-4 text-sm mb-5">
                    <div>
                      <div className="text-[10px] uppercase tracking-widest text-[#4A8C1C] font-semibold">Bedrooms</div>
                      <div className="font-semibold text-[#1C1C1C] mt-0.5">{fp.beds}</div>
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-widest text-[#4A8C1C] font-semibold">Bathrooms</div>
                      <div className="font-semibold text-[#1C1C1C] mt-0.5">{fp.baths}</div>
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-widest text-[#4A8C1C] font-semibold">Area</div>
                      <div className="font-semibold text-[#1C1C1C] mt-0.5">{fp.area}</div>
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-widest text-[#4A8C1C] font-semibold">Available On</div>
                      <div className="font-semibold text-[#1C1C1C] mt-0.5">{fp.floor}</div>
                    </div>
                  </div>
                  <a
                    href="#inquiry"
                    className="block w-full text-center py-2.5 border border-[#4A8C1C] text-[#4A8C1C] text-xs font-semibold uppercase tracking-wider hover:bg-[#4A8C1C] hover:text-white transition-colors rounded-sm"
                  >
                    Enquire About This Unit
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20 px-6 lg:px-10 max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <span className="text-[#4A8C1C] text-xs uppercase tracking-widest font-semibold">Photography</span>
          <h2 className="font-display text-3xl font-bold text-[#1C1C1C] mt-3">Gallery</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {galleryImages.map((img, i) => (
            <div
              key={i}
              className={`overflow-hidden rounded-sm cursor-pointer group ${i === 0 ? 'col-span-2 row-span-2' : ''}`}
              onClick={() => setLightbox(img)}
            >
              <img
                src={img}
                alt={`Gallery image ${i + 1}`}
                className={`w-full object-cover group-hover:scale-105 transition-transform duration-500 ${i === 0 ? 'h-80' : 'h-48'}`}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Amenities & Features */}
      <section className="py-20 bg-[#1C1C1C]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-14">
            <span className="text-[#7CB82F] text-xs uppercase tracking-widest font-semibold">Living at Anara</span>
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-white mt-3">Amenities & Features</h2>
          </div>
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Amenities */}
            <div>
              <h3 className="text-[#7CB82F] text-xs uppercase tracking-widest font-semibold mb-6">Amenities</h3>
              <div className="grid grid-cols-2 gap-4">
                {amenities.map((a) => (
                  <div key={a.label} className="flex items-center gap-3 py-3 border-b border-[#2E2E2E]">
                    <span className="text-xl">{a.icon}</span>
                    <span className="text-white/80 text-sm">{a.label}</span>
                  </div>
                ))}
              </div>
            </div>
            {/* Building Features */}
            <div>
              <h3 className="text-[#7CB82F] text-xs uppercase tracking-widest font-semibold mb-6">Building Features</h3>
              <ul className="space-y-3">
                {buildingFeatures.map((f) => (
                  <li key={f} className="flex gap-3 items-start">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#7CB82F] mt-2 shrink-0" />
                    <span className="text-white/75 text-sm leading-relaxed">{f}</span>
                  </li>
                ))}
              </ul>
            </div>
            {/* Unit Features */}
            <div>
              <h3 className="text-[#7CB82F] text-xs uppercase tracking-widest font-semibold mb-6">Unit Features</h3>
              <ul className="space-y-3">
                {unitFeatures.map((f) => (
                  <li key={f} className="flex gap-3 items-start">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#7CB82F] mt-2 shrink-0" />
                    <span className="text-white/75 text-sm leading-relaxed">{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Inquiry Form */}
      <section id="inquiry" className="py-24 px-6 lg:px-10 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <span className="text-[#4A8C1C] text-xs uppercase tracking-widest font-semibold">Register Your Interest</span>
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-[#1C1C1C] mt-4 mb-5">
              Inquiry Form
            </h2>
            <p className="text-[#5C5650] leading-relaxed mb-8">
              Fill in your details and our sales team will get back to you within 24 hours to discuss availability, pricing, and financing options.
            </p>
            <div className="space-y-5 text-sm">
              <div className="flex gap-3 items-start">
                <div className="w-8 h-8 rounded-full bg-[#F0F7E8] flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4 text-[#4A8C1C]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <div className="font-semibold text-[#1C1C1C]">Call Us</div>
                  <div className="text-[#5C5650]">+94 11 267 8649 · 0777 276 575</div>
                </div>
              </div>
              <div className="flex gap-3 items-start">
                <div className="w-8 h-8 rounded-full bg-[#F0F7E8] flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4 text-[#4A8C1C]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <div className="font-semibold text-[#1C1C1C]">Sales Office</div>
                  <div className="text-[#5C5650]">No. 97, Dr N M Perera Mw, Colombo 08</div>
                </div>
              </div>
            </div>
          </div>

          {submitted ? (
            <div className="bg-[#F0F7E8] border border-[#4A8C1C] rounded-sm p-12 text-center">
              <div className="text-5xl mb-4">✅</div>
              <h3 className="font-display text-2xl font-bold text-[#1C1C1C] mb-2">Thank You!</h3>
              <p className="text-[#5C5650]">We've received your inquiry and will contact you within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-sm border border-[#E8E3D9] shadow-sm space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-widest font-semibold text-[#5C5650] mb-2">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full border border-[#D4CEC4] rounded-sm px-4 py-2.5 text-sm focus:border-[#4A8C1C] focus:outline-none transition-colors"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest font-semibold text-[#5C5650] mb-2">Phone *</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full border border-[#D4CEC4] rounded-sm px-4 py-2.5 text-sm focus:border-[#4A8C1C] focus:outline-none transition-colors"
                    placeholder="+94 77 000 0000"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest font-semibold text-[#5C5650] mb-2">Email Address *</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full border border-[#D4CEC4] rounded-sm px-4 py-2.5 text-sm focus:border-[#4A8C1C] focus:outline-none transition-colors"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest font-semibold text-[#5C5650] mb-2">Unit Type Interest</label>
                <select
                  value={formData.unit}
                  onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                  className="w-full border border-[#D4CEC4] rounded-sm px-4 py-2.5 text-sm focus:border-[#4A8C1C] focus:outline-none transition-colors bg-white"
                >
                  <option value="">Select unit type</option>
                  <option>Type A – Floors 2-8 (1,800–2,000 sqft)</option>
                  <option>Type B – Floors 9-14 (2,000–2,200 sqft)</option>
                  <option>Type C Penthouse – Floors 15-16 (2,400+ sqft)</option>
                  <option>General Enquiry</option>
                </select>
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest font-semibold text-[#5C5650] mb-2">Message</label>
                <textarea
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full border border-[#D4CEC4] rounded-sm px-4 py-2.5 text-sm focus:border-[#4A8C1C] focus:outline-none transition-colors resize-none"
                  placeholder="Any specific questions or requirements..."
                />
              </div>
              <button
                type="submit"
                className="w-full py-3.5 bg-[#4A8C1C] text-white font-semibold text-sm hover:bg-[#2E5A0F] transition-colors rounded-sm"
              >
                Submit Inquiry
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Location */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <span className="text-[#4A8C1C] text-xs uppercase tracking-widest font-semibold">Where We Are</span>
              <h2 className="font-display text-3xl font-bold text-[#1C1C1C] mt-3 mb-6">Location</h2>
              <div className="space-y-5 text-sm text-[#5C5650]">
                <div className="flex gap-4 items-start p-5 bg-[#F8F6F1] rounded-sm">
                  <span className="text-2xl">📍</span>
                  <div>
                    <div className="font-semibold text-[#1C1C1C] mb-1">Anara Residences</div>
                    <p>Kularathna Mawatha, Colombo 10, Sri Lanka</p>
                    <p className="text-[#4A8C1C] mt-1 text-xs font-semibold">Directly opposite Ananda College</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { icon: '🏥', label: 'Nearest Hospital', val: 'Nawaloka Hospital – 5 min' },
                    { icon: '🏫', label: 'Nearest School', val: 'Ananda College – Opposite' },
                    { icon: '🛒', label: 'Shopping', val: 'Liberty Plaza – 3 min' },
                    { icon: '🚌', label: 'Public Transport', val: 'Maradana Station – 8 min' },
                  ].map((d) => (
                    <div key={d.label} className="p-4 border border-[#E8E3D9] rounded-sm">
                      <span className="text-xl block mb-2">{d.icon}</span>
                      <div className="text-[10px] uppercase tracking-widest text-[#4A8C1C] font-semibold">{d.label}</div>
                      <div className="font-medium text-[#1C1C1C] text-xs mt-0.5">{d.val}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div>
              <div className="bg-[#E8E3D9] rounded-sm h-80 flex items-center justify-center overflow-hidden relative">
                <img
                  src="https://images.unsplash.com/photo-1743518186120-d39a33f64bd9?w=800&h=500&fit=crop&auto=format"
                  alt="Colombo 10 area map view"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-[#1C1C1C]/30" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-white/90 rounded-sm p-4 text-center shadow-lg">
                    <div className="text-2xl mb-1">📌</div>
                    <div className="font-display font-bold text-[#1C1C1C] text-sm">Anara Residences</div>
                    <div className="text-xs text-[#5C5650]">Kularathna Mawatha, Colombo 10</div>
                    <div className="text-xs text-[#4A8C1C] font-semibold mt-1">Opp. Ananda College</div>
                  </div>
                </div>
              </div>
              <p className="text-xs text-[#8C8680] mt-3 text-center">
                Interactive map available on request — contact our sales team for a site visit.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-6"
          onClick={() => setLightbox(null)}
        >
          <img
            src={lightbox}
            alt="Gallery enlarged"
            className="max-w-4xl max-h-[85vh] object-contain rounded-sm"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            onClick={() => setLightbox(null)}
            className="absolute top-6 right-6 text-white/60 hover:text-white text-3xl leading-none"
          >
            ×
          </button>
        </div>
      )}
    </div>
  )
}
