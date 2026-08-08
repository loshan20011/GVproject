export default function PrivacyPolicy() {
  return (
    <div className="bg-[#F8F6F1]">
      <section className="pt-32 pb-12 px-6 lg:px-10 bg-[#1C1C1C]">
        <div className="max-w-4xl mx-auto">
          <span className="text-[#7CB82F] text-xs uppercase tracking-widest font-semibold">Legal</span>
          <h1 className="font-display text-4xl font-bold text-white mt-3 mb-2">Privacy Policy</h1>
          <p className="text-white/50 text-sm">Last updated: August 2026</p>
        </div>
      </section>
      <section className="py-16 px-6 lg:px-10 max-w-4xl mx-auto">
        <div className="prose prose-sm max-w-none text-[#5C5650] space-y-8">
          <Section title="1. Introduction">
            <p>Green Valley Developments (Private) Limited ("GVD", "we", "us", or "our") is committed to protecting the privacy and security of your personal information. This Privacy Policy describes how we collect, use, disclose, and safeguard your information when you visit our website or engage with our services.</p>
          </Section>
          <Section title="2. Information We Collect">
            <p>We may collect the following types of personal information:</p>
            <ul>
              <li><strong>Identity Data:</strong> Full name, title, date of birth, nationality.</li>
              <li><strong>Contact Data:</strong> Email address, telephone number, postal address.</li>
              <li><strong>Financial Data:</strong> Payment card details, bank account information (for transactions only).</li>
              <li><strong>Transaction Data:</strong> Details of purchases, services you have obtained from us, and payments made.</li>
              <li><strong>Technical Data:</strong> IP address, browser type and version, time zone setting, browser plug-in types, operating system.</li>
              <li><strong>Usage Data:</strong> Information about how you use our website and services.</li>
              <li><strong>Marketing and Communications Data:</strong> Your preferences in receiving marketing from us and our partners.</li>
            </ul>
          </Section>
          <Section title="3. How We Use Your Information">
            <p>We use your personal information for the following purposes:</p>
            <ul>
              <li>To process and manage your property inquiries and purchases.</li>
              <li>To communicate with you about our projects, services, and promotions.</li>
              <li>To comply with legal and regulatory obligations.</li>
              <li>To improve our website, services, and customer experience.</li>
              <li>To send you marketing communications where you have consented.</li>
              <li>To manage our relationship with you and respond to your requests.</li>
            </ul>
          </Section>
          <Section title="4. Legal Basis for Processing">
            <p>We process your personal information on the following legal bases: (a) performance of a contract; (b) compliance with legal obligations; (c) our legitimate interests; and (d) where you have given consent.</p>
          </Section>
          <Section title="5. Data Sharing and Disclosure">
            <p>We may share your personal information with:</p>
            <ul>
              <li>Service providers and contractors assisting in our operations (architects, banks, legal advisors).</li>
              <li>Regulatory authorities, government bodies, and law enforcement where required by law.</li>
              <li>Professional advisors including lawyers, auditors, and insurers.</li>
            </ul>
            <p>We do not sell your personal data to third parties.</p>
          </Section>
          <Section title="6. Data Security">
            <p>We implement appropriate technical and organisational measures to protect your personal data against unauthorised access, alteration, disclosure, or destruction. Access to personal data is restricted to employees and contractors who need it to perform their duties.</p>
          </Section>
          <Section title="7. Data Retention">
            <p>We retain your personal information for as long as necessary to fulfil the purposes for which it was collected, including legal, accounting, and reporting requirements. When data is no longer required, we securely delete or anonymise it.</p>
          </Section>
          <Section title="8. Your Rights">
            <p>You have the right to: access your personal data; request correction of inaccurate data; request deletion of your data; object to or restrict processing; withdraw consent at any time; and lodge a complaint with the relevant supervisory authority.</p>
          </Section>
          <Section title="9. Cookies">
            <p>Our website uses cookies and similar tracking technologies to enhance your browsing experience, analyse site traffic, and personalise content. You can control cookie settings through your browser preferences.</p>
          </Section>
          <Section title="10. Changes to This Policy">
            <p>We may update this Privacy Policy from time to time. We will notify you of significant changes by posting the new policy on our website with an updated effective date.</p>
          </Section>
          <Section title="11. Contact Us">
            <p>For any questions or concerns regarding this Privacy Policy, please contact:</p>
            <p>
              <strong>Green Valley Developments (Private) Limited</strong><br />
              No. 97, Dr N M Perera Mawatha, Colombo 08, Sri Lanka<br />
              Phone: +94 11 267 8649
            </p>
          </Section>
        </div>
      </section>
    </div>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="font-display text-xl font-bold text-[#1C1C1C] mb-3 pb-2 border-b border-[#E8E3D9]">{title}</h2>
      <div className="space-y-3 text-sm leading-relaxed text-[#5C5650] [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2 [&_strong]:text-[#1C1C1C] [&_strong]:font-semibold">
        {children}
      </div>
    </div>
  )
}
