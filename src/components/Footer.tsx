import { Link } from 'react-router-dom'
import logoImg from '@/imports/WhatsApp_Image_2026-08-06_at_10.38.56_PM.jpeg'

export default function Footer() {
  return (
    <footer className="bg-[#1C1C1C] text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <img src={logoImg} alt="Green Valley Developments" className="h-14 w-auto object-contain mb-5 brightness-0 invert" />
            <p className="text-sm text-[#A0998F] leading-relaxed">
              Leading developer of sustainable, high-quality commercial and residential properties across Colombo, Sri Lanka. Established 2002.
            </p>
            <div className="flex gap-4 mt-6">
              {['facebook', 'instagram', 'linkedin', 'twitter'].map((s) => (
                <a
                  key={s}
                  href="#"
                  aria-label={s}
                  className="w-9 h-9 rounded-full border border-[#3C3C3C] flex items-center justify-center hover:border-[#4A8C1C] hover:bg-[#4A8C1C] transition-colors"
                >
                  <SocialIcon name={s} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs uppercase tracking-widest text-[#7CB82F] font-semibold mb-5">Quick Links</h4>
            <ul className="space-y-3 text-sm text-[#A0998F]">
              {[
                { label: 'Home', to: '/' },
                { label: 'About Us', to: '/about' },
                { label: 'Projects', to: '/projects' },
                { label: 'Anara Residences', to: '/anara-residences' },
                { label: 'Contact', to: '/contact' },
                { label: 'Privacy Policy', to: '/privacy-policy' },
                { label: 'Terms & Conditions', to: '/terms' },
              ].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="hover:text-white transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs uppercase tracking-widest text-[#7CB82F] font-semibold mb-5">Contact Us</h4>
            <ul className="space-y-4 text-sm text-[#A0998F]">
              <li>
                <span className="block text-white text-xs font-semibold uppercase tracking-wide mb-1">Corporate Office</span>
                No. 97, Dr N M Perera Mw,<br />Colombo 08, Sri Lanka
              </li>
              <li>
                <span className="block text-white text-xs font-semibold uppercase tracking-wide mb-1">Secondary Office</span>
                No. 16, Shady Grove Avenue,<br />Dr N M Perera Mw, Colombo 08
              </li>
              <li>
                <span className="block text-white text-xs font-semibold uppercase tracking-wide mb-1">Phone</span>
                +94 11 267 8649<br />
                0777 276 575 · 0779 977 172
              </li>
            </ul>
          </div>

          {/* Newsletter / Featured */}
          <div>
            <h4 className="text-xs uppercase tracking-widest text-[#7CB82F] font-semibold mb-5">Featured Project</h4>
            <div className="rounded-sm overflow-hidden mb-4">
              <img
                src="https://images.unsplash.com/photo-1758526116315-361575027838?w=400&h=220&fit=crop&auto=format"
                alt="Anara Residences"
                className="w-full h-32 object-cover"
              />
            </div>
            <p className="text-sm font-display italic text-white mb-1">Anara Residences</p>
            <p className="text-xs text-[#A0998F] mb-3">16-storey luxury tower · Colombo 10 · 33 units</p>
            <Link
              to="/anara-residences"
              className="inline-block text-xs font-semibold text-[#7CB82F] hover:text-white border-b border-[#4A8C1C] pb-0.5 transition-colors"
            >
              Explore Project →
            </Link>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#2E2E2E] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6B6560]">
          <p>© 2026 Green Valley Developments (Private) Limited. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

function SocialIcon({ name }: { name: string }) {
  const cls = "w-4 h-4 fill-current"
  if (name === 'facebook') return (
    <svg className={cls} viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
  )
  if (name === 'instagram') return (
    <svg className={cls} viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" fill="none" stroke="currentColor" strokeWidth="2"/><path fill="none" stroke="currentColor" strokeWidth="2" d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line fill="none" stroke="currentColor" strokeWidth="2" x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
  )
  if (name === 'linkedin') return (
    <svg className={cls} viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
  )
  return (
    <svg className={cls} viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/></svg>
  )
}
