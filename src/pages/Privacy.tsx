export default function Privacy() {
  const sections = [
    {
      id: 'introduction',
      title: '1. Introduction',
      content: (
        <p>
          ZeroMobile ("we", "us", "our") operates the ZeroSpend mobile application and related services (collectively, the "Service"). We are committed to protecting your personal information and your right to privacy.
          <br /><br />
          This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our Service. Please read it carefully. If you disagree with the terms of this Privacy Policy, please discontinue use of our Service.
          <br /><br />
          Contact:{' '}
          <a href="mailto:support@zeromobile.site" className="underline underline-offset-2">
            support@zeromobile.site
          </a>
        </p>
      ),
    },
    {
      id: 'information-we-collect',
      title: '2. Information We Collect',
      content: (
        <div className="space-y-5">
          <div>
            <p className="font-semibold text-gray-900 mb-2">2.1 Information You Provide Directly</p>
            <ul className="space-y-1.5 list-none">
              {[
                'Full name, email address, and phone number at registration',
                'National Identification Number (NIN) for identity verification',
                'Bank account details and virtual account information',
                'Transaction PIN and security credentials (stored in encrypted form)',
                'Recipient/beneficiary details you save within the app',
                'Waitlist registration details (name, email)'
              ].map((item, j) => (
                <li key={j} className="flex items-start gap-3 text-gray-500">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-current flex-shrink-0 opacity-60" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-semibold text-gray-900 mb-2">2.2 Information Collected Automatically</p>
            <ul className="space-y-1.5 list-none">
              {[
                'Device information (device type, operating system, unique device identifiers)',
                'IP address and approximate location data',
                'App usage data, session duration, and feature interaction logs',
                'Transaction history (amounts, timestamps, counterparties, status)',
                'Push notification tokens for in-app alerts'
              ].map((item, j) => (
                <li key={j} className="flex items-start gap-3 text-gray-500">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-current flex-shrink-0 opacity-60" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-semibold text-gray-900 mb-2">2.3 Information from Third Parties</p>
            <ul className="space-y-1.5 list-none">
              {[
                'Identity verification data from NIN verification providers',
                'Payment and transaction data from Flutterwave (our payment processor)',
                'On-ramp and off-ramp transaction data from Flipeet',
                'Bank account verification responses from financial partners',
                'Card issuance and transaction data from card providers'
              ].map((item, j) => (
                <li key={j} className="flex items-start gap-3 text-gray-500">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-current flex-shrink-0 opacity-60" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )
    },
    {
      id: 'how-we-use',
      title: '3. How We Use Your Information',
      content: (
        <>
          <p className="mb-4 text-gray-500">We use the information we collect to:</p>
          <ul className="space-y-2">
            {[
              'Create and manage your ZeroSpend account',
              'Verify your identity (KYC) as required by financial regulations',
              'Process transactions — sending, receiving, buying, and selling USDC/NGN',
              'Issue and manage virtual bank accounts on your behalf',
              'Issue and manage virtual/physical payment cards',
              'Calculate and apply transaction fees (transfers, on-ramp, off-ramp)',
              'Send transaction confirmations, OTPs, and security alerts via email',
              'Send push notifications for account activity',
              'Detect and prevent fraud, money laundering, and unauthorized activity',
              'Comply with applicable laws and regulatory obligations',
              'Improve and personalize the Service',
              'Respond to support requests and communications',
              'Manage our waitlist and communicate product updates'
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-gray-500">
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-current flex-shrink-0 opacity-60" />
                {item}
              </li>
            ))}
          </ul>
        </>
      ),
    },
    {
      id: 'sharing',
      title: '4. How We Share Your Information',
      content: (
        <div className="space-y-5">
          <p className="text-gray-500 mb-4">We do not sell your personal information. We may share your data with:</p>
          <div>
            <p className="font-semibold text-gray-900 mb-2">4.1 Service Providers</p>
            <ul className="space-y-1.5 list-none mb-2">
              {[
                'Flutterwave: payment processing, virtual account management, card services',
                'Flipeet: USDC on-ramp and off-ramp services',
                'SendGrid: transactional email delivery (OTPs, receipts, notifications)',
                'MongoDB Atlas: encrypted database storage',
                'Amazon Web Services (AWS): cloud infrastructure and hosting'
              ].map((item, j) => (
                <li key={j} className="flex items-start gap-3 text-gray-500">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-current flex-shrink-0 opacity-60" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-semibold text-gray-900 mb-1">4.2 Regulatory & Legal Authorities</p>
            <p className="text-gray-500">We may disclose your information if required by law, court order, or government authority, including for AML (Anti-Money Laundering) and KYC (Know Your Customer) compliance.</p>
          </div>
          <div>
            <p className="font-semibold text-gray-900 mb-1">4.3 Business Transfers</p>
            <p className="text-gray-500">In the event of a merger, acquisition, or sale of assets, your information may be transferred as part of that transaction.</p>
          </div>
          <div>
            <p className="font-semibold text-gray-900 mb-1">4.4 With Your Consent</p>
            <p className="text-gray-500">We may share information for any other purpose with your explicit consent.</p>
          </div>
        </div>
      )
    },
    {
      id: 'security',
      title: '5. Data Security',
      content: (
        <>
          <p className="mb-4 text-gray-500">We implement industry-standard security measures to protect your data:</p>
          <ul className="space-y-2 mb-4">
            {[
              'All data is transmitted over HTTPS/TLS encrypted connections',
              'Transaction PINs and passwords are hashed and never stored in plaintext',
              'One-Time Passwords (OTPs) are randomly generated and time-limited',
              'JWT tokens are used for session authentication with expiry controls',
              'Rate limiting is applied to sensitive endpoints to prevent brute-force attacks and unauthorized access',
              'Our servers are hosted on AWS with restricted access controls'
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-gray-500">
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-current flex-shrink-0 opacity-60" />
                {item}
              </li>
            ))}
          </ul>
          <p className="text-gray-500">Despite these measures, no method of transmission over the Internet or electronic storage is 100% secure. We cannot guarantee absolute security.</p>
        </>
      ),
    },
    {
      id: 'financial-data',
      title: '6. Financial Data & Transactions',
      content: (
        <>
          <p className="mb-4 text-gray-500">Because ZeroSpend is a financial application:</p>
          <ul className="space-y-2">
            {[
              'All transaction records are retained for a minimum of 5 years in compliance with applicable financial regulations',
              'Transaction logs include amounts, parties, timestamps, and status',
              'Fee records are maintained for audit and reconciliation purposes',
              'Virtual account details are linked to your verified identity',
              'We may flag, pause, or reverse transactions that appear fraudulent or violate our policies'
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-gray-500">
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-current flex-shrink-0 opacity-60" />
                {item}
              </li>
            ))}
          </ul>
        </>
      ),
    },
    {
      id: 'data-retention',
      title: '7. Data Retention',
      content: (
        <>
          <p className="mb-4 text-gray-500">We retain your personal information for as long as:</p>
          <ul className="space-y-2 mb-4">
            {[
              'Your account is active',
              'Required to provide the Service',
              'Required by applicable law or regulation (financial records: minimum 5 years)'
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-gray-500">
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-current flex-shrink-0 opacity-60" />
                {item}
              </li>
            ))}
          </ul>
          <p className="text-gray-500">Upon account deletion, we will delete or anonymize personal data that is not required to be retained by law within a reasonable period.</p>
        </>
      ),
    },
    {
      id: 'your-rights',
      title: '8. Your Rights',
      content: (
        <>
          <p className="mb-4 text-gray-500">Depending on your jurisdiction, you may have the right to:</p>
          <ul className="space-y-2 mb-4">
            {[
              'Access the personal data we hold about you',
              'Correct inaccurate or incomplete data',
              'Request deletion of your personal data (subject to legal retention obligations)',
              'Restrict or object to certain processing',
              'Request a copy of your data in a portable format',
              'Withdraw consent where processing is based on consent'
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-gray-500">
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-current flex-shrink-0 opacity-60" />
                {item}
              </li>
            ))}
          </ul>
          <p className="text-gray-500">To exercise any of these rights, contact us at: <a href="mailto:support@zeromobile.site" className="underline underline-offset-2 hover:text-black transition-colors">support@zeromobile.site</a>. We will respond to your request within 30 days.</p>
        </>
      ),
    },
    {
      id: 'childrens-privacy',
      title: '9. Children\'s Privacy',
      content: (
        <p className="text-gray-500">ZeroSpend is not intended for individuals under the age of 18. We do not knowingly collect personal information from minors. If you believe a minor has provided us with personal information, please contact us and we will take steps to delete such information.</p>
      ),
    },
    {
      id: 'cookies',
      title: '10. Cookies & Tracking',
      content: (
        <p className="text-gray-500">Our mobile application does not use browser cookies. We may use analytics tools to collect aggregated, anonymized usage data to improve the Service.</p>
      ),
    },
    {
      id: 'third-party-links',
      title: '11. Third-Party Links & Services',
      content: (
        <p className="text-gray-500">Our Service may contain links to or integrate with third-party services (e.g., Flutterwave, Flipeet). We are not responsible for the privacy practices of those third parties. We encourage you to read their privacy policies.</p>
      ),
    },
    {
      id: 'changes',
      title: '12. Changes to This Policy',
      content: (
        <p className="text-gray-500">We may update this Privacy Policy from time to time. We will notify you of material changes via email or an in-app notification. The "Last Updated" date at the top of this document will reflect the latest revision. Continued use of the Service after changes constitutes acceptance of the revised policy.</p>
      ),
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <div className="max-w-3xl mx-auto px-6 pt-20 pb-12 md:pt-28 md:pb-16">
        <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-4">Legal</p>
        <h1 className="text-4xl md:text-5xl font-black tracking-tight text-gray-900 mb-4">
          Privacy Policy
        </h1>
        <p className="text-gray-500 text-base leading-relaxed">
          Last updated: <span className="font-medium text-gray-700">September 2026</span>
        </p>
        <p className="text-gray-500 text-base leading-relaxed mt-2">
          Your privacy is important to us. This policy explains how we collect, use, and protect your information.
        </p>
      </div>

      {/* Divider */}
      <div className="max-w-3xl mx-auto px-6">
        <div className="h-px bg-gray-100" />
      </div>

      {/* Table of Contents */}
      <div className="max-w-3xl mx-auto px-6 py-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-4">Contents</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="text-sm text-gray-500 hover:text-black py-1.5 transition-colors"
            >
              {s.title}
            </a>
          ))}
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6">
        <div className="h-px bg-gray-100" />
      </div>

      {/* Sections */}
      <div className="max-w-3xl mx-auto px-6 py-12 space-y-14">
        {sections.map((s) => (
          <section key={s.id} id={s.id} className="scroll-mt-24">
            <h2 className="text-xl font-bold text-gray-900 mb-4">{s.title}</h2>
            <div className="text-[15px] leading-relaxed">{s.content}</div>
          </section>
        ))}

        {/* Contact */}
        <section id="contact" className="scroll-mt-24">
          <h2 className="text-xl font-bold text-gray-900 mb-4">13. Contact Us</h2>
          <div className="rounded-2xl bg-gray-50 px-7 py-6">
            <p className="font-semibold text-gray-900 mb-1">ZeroMobile</p>
            <p className="text-gray-500 mb-1 text-sm">If you have questions, concerns, or requests regarding this Privacy Policy, please contact us:</p>
            <a href="mailto:support@zeromobile.site" className="text-gray-500 hover:text-black transition-colors text-sm underline underline-offset-2">
              support@zeromobile.site
            </a>
          </div>
        </section>
      </div>

      {/* Bottom bar */}
      <div className="max-w-3xl mx-auto px-6 pb-20">
        <div className="h-px bg-gray-100 mb-8" />
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-xs text-gray-400">© 2026 ZeroMobile. All rights reserved.</p>
          <a
            href="/terms"
            className="text-xs text-gray-500 hover:text-black transition-colors underline underline-offset-2"
          >
            Terms & Conditions →
          </a>
        </div>
      </div>
    </div>
  )
}
