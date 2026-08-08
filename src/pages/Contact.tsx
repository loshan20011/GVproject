import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', subject: '', message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="bg-[#F8F6F1]">
      {/* Hero */}
      <section className="relative pt-32 pb-20 px-6 lg:px-10 bg-[#1C1C1C]">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-[#7CB82F] text-xs uppercase tracking-widest font-semibold">We'd Love to Hear From You</span>
          <h1 className="font-display text-4xl lg:text-5xl font-bold text-white mt-4 mb-4">Contact Us</h1>
          <p className="text-white/65 text-base max-w-xl mx-auto">
            Reach our team for sales inquiries, general questions, or to schedule a site visit.
          </p>
        </div>
      </section>

      {/* Quick contact cards */}
      <section className="py-12 px-6 lg:px-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { icon: '📞', label: 'Phone', lines: ['+94 11 267 8649', '0777 276 575', '0779 977 172'] },
            { icon: '📱', label: 'Mobile', lines: ['0772 213 322', '0766 662 364'] },
            { icon: '🏢', label: 'Corporate Office', lines: ['No. 97, Dr N M Perera Mw,', 'Colombo 08, Sri Lanka'] },
            { icon: '📍', label: 'Secondary Office', lines: ['No. 16, Shady Grove Avenue,', 'Dr N M Perera Mw, Colombo 08'] },
          ].map((c) => (
            <div key={c.label} className="bg-white border border-[#E8E3D9] rounded-sm p-6 hover:shadow-md transition-shadow">
              <div className="text-3xl mb-3">{c.icon}</div>
              <div className="text-xs uppercase tracking-widest font-semibold text-[#4A8C1C] mb-2">{c.label}</div>
              {c.lines.map((l) => (
                <p key={l} className="text-sm text-[#5C5650]">{l}</p>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* Form + Offices */}
      <section className="py-16 px-6 lg:px-10 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Inquiry Form */}
          <div>
            <span className="text-[#4A8C1C] text-xs uppercase tracking-widest font-semibold">Send a Message</span>
            <h2 className="font-display text-3xl font-bold text-[#1C1C1C] mt-3 mb-8">Inquiry Form</h2>

            {submitted ? (
              <div className="bg-[#F0F7E8] border border-[#4A8C1C] rounded-sm p-12 text-center">
                <div className="text-5xl mb-4">✅</div>
                <h3 className="font-display text-2xl font-bold text-[#1C1C1C] mb-2">Message Received</h3>
                <p className="text-[#5C5650]">We'll respond to your inquiry within 1 business day.</p>
                <button
                  onClick={() => { setSubmitted(false); setFormData({ name: '', email: '', phone: '', subject: '', message: '' }) }}
                  className="mt-6 px-6 py-2.5 bg-[#4A8C1C] text-white text-sm font-semibold rounded-sm hover:bg-[#2E5A0F] transition-colors"
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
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
                    <label className="block text-xs uppercase tracking-widest font-semibold text-[#5C5650] mb-2">Phone</label>
                    <input
                      type="tel"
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
                  <label className="block text-xs uppercase tracking-widest font-semibold text-[#5C5650] mb-2">Subject</label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full border border-[#D4CEC4] rounded-sm px-4 py-2.5 text-sm focus:border-[#4A8C1C] focus:outline-none transition-colors bg-white"
                  >
                    <option value="">Select a subject</option>
                    <option>Anara Residences – Sales Inquiry</option>
                    <option>Urban8 Residences – Sales Inquiry</option>
                    <option>Commercial Property Inquiry</option>
                    <option>General Inquiry</option>
                    <option>Investment Opportunity</option>
                    <option>Media / Press</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest font-semibold text-[#5C5650] mb-2">Message *</label>
                  <textarea
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full border border-[#D4CEC4] rounded-sm px-4 py-2.5 text-sm focus:border-[#4A8C1C] focus:outline-none transition-colors resize-none"
                    placeholder="Tell us how we can help you..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#4A8C1C] text-white font-semibold text-sm hover:bg-[#2E5A0F] transition-colors rounded-sm"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>

          {/* Office Details + Maps */}
          <div className="space-y-8">
            <div>
              <span className="text-[#4A8C1C] text-xs uppercase tracking-widest font-semibold">Our Offices</span>
              <h2 className="font-display text-3xl font-bold text-[#1C1C1C] mt-3 mb-6">Find Us</h2>
            </div>

            {/* Corporate Office */}
            <div className="border border-[#E8E3D9] rounded-sm overflow-hidden bg-white">
              <div className="p-6 border-b border-[#E8E3D9]">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#4A8C1C] rounded-sm flex items-center justify-center shrink-0">
                    <span className="text-white text-lg">🏢</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#1C1C1C] mb-0.5">Corporate Office</h3>
                    <p className="text-sm text-[#5C5650]">No. 97, Dr N M Perera Mw, Colombo 08, Sri Lanka</p>
                    <p className="text-xs text-[#4A8C1C] font-semibold mt-1">Mon – Fri: 9:00 AM – 5:30 PM</p>
                  </div>
                </div>
              </div>
              <div className="relative h-44 bg-[#E8E3D9]">
                <img
                  src="https://images.unsplash.com/photo-1743518186120-d39a33f64bd9?w=800&h=300&fit=crop&auto=format"
                  alt="Colombo 08 map view"
                  className="w-full h-full object-cover opacity-60"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-white/90 rounded-sm px-4 py-2 text-center shadow">
                    <div className="text-sm font-semibold text-[#1C1C1C]">📍 Dr N M Perera Mawatha</div>
                    <div className="text-xs text-[#5C5650]">Colombo 08 – Corporate Office</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Secondary Office */}
            <div className="border border-[#E8E3D9] rounded-sm overflow-hidden bg-white">
              <div className="p-6 border-b border-[#E8E3D9]">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#1C1C1C] rounded-sm flex items-center justify-center shrink-0">
                    <span className="text-white text-lg">📍</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#1C1C1C] mb-0.5">Secondary Office</h3>
                    <p className="text-sm text-[#5C5650]">No. 16, Shady Grove Avenue, Dr N M Perera Mw, Colombo 08</p>
                    <p className="text-xs text-[#4A8C1C] font-semibold mt-1">Mon – Sat: 9:00 AM – 5:00 PM</p>
                  </div>
                </div>
              </div>
              <div className="relative h-44 bg-[#E8E3D9]">
                <img
                  src="https://images.unsplash.com/photo-1742276996765-a29276857f21?w=800&h=300&fit=crop&auto=format"
                  alt="Shady Grove Avenue map view"
                  className="w-full h-full object-cover opacity-60"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-white/90 rounded-sm px-4 py-2 text-center shadow">
                    <div className="text-sm font-semibold text-[#1C1C1C]">📍 Shady Grove Avenue</div>
                    <div className="text-xs text-[#5C5650]">Colombo 08 – Secondary Office</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
