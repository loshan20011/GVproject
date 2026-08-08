export default function Terms() {
  return (
    <div className="bg-[#F8F6F1]">
      <section className="pt-32 pb-12 px-6 lg:px-10 bg-[#1C1C1C]">
        <div className="max-w-4xl mx-auto">
          <span className="text-[#7CB82F] text-xs uppercase tracking-widest font-semibold">Legal</span>
          <h1 className="font-display text-4xl font-bold text-white mt-3 mb-2">Terms & Conditions</h1>
          <p className="text-white/50 text-sm">Last updated: August 2026</p>
        </div>
      </section>
      <section className="py-16 px-6 lg:px-10 max-w-4xl mx-auto">
        <div className="space-y-8">
          <TC title="1. Acceptance of Terms">
            <p>By accessing and using this website or engaging with Green Valley Developments (Private) Limited ("GVD"), you accept and agree to be bound by these Terms and Conditions. If you do not agree, please refrain from using this website or our services.</p>
          </TC>
          <TC title="2. About GVD">
            <p>Green Valley Developments (Private) Limited is a company incorporated under the laws of Sri Lanka, engaged in commercial and residential real estate development, property management, and related services, headquartered at No. 97, Dr N M Perera Mawatha, Colombo 08.</p>
          </TC>
          <TC title="3. Website Use">
            <ul>
              <li>This website is provided for general information purposes only. Content may change without notice.</li>
              <li>You may not use this website for any unlawful purpose or in any way that could damage, disable, or impair the website.</li>
              <li>All intellectual property on this website, including text, images, logos, and design, belongs to GVD or its licensors.</li>
              <li>Unauthorised reproduction or redistribution of any content is prohibited.</li>
            </ul>
          </TC>
          <TC title="4. Property Information & Accuracy">
            <p>All project details, floor plans, images, renderings, and specifications on this website are indicative and subject to change without notice. They do not constitute an offer, representation, or warranty. Actual built specifications may differ from those illustrated. Prospective purchasers should rely solely on officially executed sale and purchase agreements.</p>
          </TC>
          <TC title="5. Inquiries and Reservations">
            <p>Submitting an inquiry form on this website does not constitute a binding reservation or agreement to purchase. A binding agreement is only formed upon execution of a formal Sale and Purchase Agreement signed by authorised representatives of GVD and the purchaser, and receipt of the required reservation deposit.</p>
          </TC>
          <TC title="6. Pricing">
            <p>Prices are indicative and subject to change without notice. All prices are quoted in Sri Lankan Rupees (LKR) unless otherwise stated. Taxes, levies, and applicable government charges are payable in addition to the stated price unless explicitly included.</p>
          </TC>
          <TC title="7. Intellectual Property">
            <p>The GVD name, logo, and all associated trademarks, service marks, and trade dress are the property of Green Valley Developments (Private) Limited. You may not use any GVD branding without prior written consent.</p>
          </TC>
          <TC title="8. Limitation of Liability">
            <p>To the fullest extent permitted by law, GVD shall not be liable for any indirect, incidental, special, or consequential damages arising out of or in connection with your use of this website or reliance on information contained herein. Our total liability to you shall not exceed LKR 10,000.</p>
          </TC>
          <TC title="9. Third-Party Links">
            <p>This website may contain links to third-party websites. These links are provided for convenience only. GVD does not endorse or accept responsibility for the content, privacy practices, or services of any third-party website.</p>
          </TC>
          <TC title="10. Privacy">
            <p>Your use of this website is also governed by our Privacy Policy, which is incorporated into these Terms by reference. Please review our Privacy Policy for information on how we collect, use, and protect your data.</p>
          </TC>
          <TC title="11. Governing Law">
            <p>These Terms and Conditions shall be governed by and construed in accordance with the laws of Sri Lanka. Any disputes shall be subject to the exclusive jurisdiction of the courts of Sri Lanka.</p>
          </TC>
          <TC title="12. Changes to Terms">
            <p>GVD reserves the right to amend these Terms and Conditions at any time. Updated terms will be posted on this page with a revised effective date. Continued use of the website after changes constitutes acceptance of the revised terms.</p>
          </TC>
          <TC title="13. Contact">
            <p>
              For any queries regarding these Terms and Conditions, contact:<br />
              <strong>Green Valley Developments (Private) Limited</strong><br />
              No. 97, Dr N M Perera Mawatha, Colombo 08, Sri Lanka<br />
              Phone: +94 11 267 8649
            </p>
          </TC>
        </div>
      </section>
    </div>
  )
}

function TC({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="font-display text-xl font-bold text-[#1C1C1C] mb-3 pb-2 border-b border-[#E8E3D9]">{title}</h2>
      <div className="space-y-3 text-sm leading-relaxed text-[#5C5650] [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2 [&_strong]:text-[#1C1C1C] [&_strong]:font-semibold">
        {children}
      </div>
    </div>
  )
}
