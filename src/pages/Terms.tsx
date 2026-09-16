export default function Terms() {
  const sections = [
    {
      id: 'acceptance',
      title: '1. Acceptance of Terms',
      content: (
        <p>
          By downloading, registering for, or using the ZeroSpend application and related services (the "Service")
          provided by ZeroMobile ("we", "us", "our"), you agree to be bound by these Terms and Conditions ("Terms").
          If you do not agree to these Terms, do not use the Service. These Terms constitute a legally binding
          agreement between you and ZeroMobile. Contact:{' '}
          <a href="mailto:support@zeromobile.site" className="underline underline-offset-2">
            support@zeromobile.site
          </a>
        </p>
      ),
    },
    {
      id: 'eligibility',
      title: '2. Eligibility',
      content: (
        <>
          <p className="mb-4">To use ZeroSpend you must:</p>
          <ul className="space-y-2 list-none">
            {[
              'Be at least 18 years of age',
              'Be a resident of an eligible country (currently: Nigeria)',
              'Provide accurate, current, and complete information during registration',
              'Complete identity verification (KYC) including NIN verification where required',
              'Not be prohibited from using financial services under applicable law',
              'Not have had a previous ZeroSpend account terminated for violations',
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="mt-1 w-1.5 h-1.5 rounded-full bg-current flex-shrink-0 opacity-40" />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-4">We reserve the right to refuse service, close accounts, or limit access at our sole discretion.</p>
        </>
      ),
    },
    {
      id: 'service',
      title: '3. The ZeroSpend Service',
      content: (
        <div className="space-y-5">
          {[
            {
              title: '3.1 Wallet & Balances',
              items: [
                'Holding a USDC balance accessible via the ZeroSpend app',
                'Viewing real-time NGN equivalent of your balance at the prevailing rate',
              ],
            },
            {
              title: '3.2 Transfers (Send & Receive)',
              items: [
                'Sending funds to other ZeroSpend users or registered recipients',
                'Receiving funds from other users',
                'A flat fee of ₦50 applies to transfers exceeding ₦10,000',
              ],
            },
            {
              title: '3.3 On-Ramp (Buy USDC)',
              items: [
                'Purchasing USDC using Nigerian Naira via our payment partners',
                'A fee of 0.5% (minimum ₦100) is charged on on-ramp transactions',
              ],
            },
            {
              title: '3.4 Off-Ramp (Sell USDC / Withdraw to Bank)',
              items: [
                'Converting USDC to NGN and withdrawing to a linked Nigerian bank account via a Flutterwave virtual account',
                'A fee of 1% (minimum ₦100) is charged on off-ramp transactions',
              ],
            },
            {
              title: '3.5 Virtual Bank Account',
              items: [
                'A dedicated Nigerian virtual bank account number is issued to your profile for receiving NGN deposits (powered by Flutterwave)',
              ],
            },
            {
              title: '3.6 Virtual / Physical Cards',
              items: [
                'Card issuance and management for online and in-store purchases',
                'Card transactions are subject to the card provider\'s terms and limits',
              ],
            },
          ].map((section, i) => (
            <div key={i}>
              <p className="font-semibold mb-2">{section.title}</p>
              <ul className="space-y-1.5">
                {section.items.map((item, j) => (
                  <li key={j} className="flex items-start gap-3 text-gray-500">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-current flex-shrink-0 opacity-60" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      ),
    },
    {
      id: 'account',
      title: '4. Account Registration & Security',
      content: (
        <div className="space-y-5">
          {[
            {
              title: '4.1 Account Creation',
              body: 'You must register with your real name, a valid email address, and a valid phone number. You must complete NIN (National Identification Number) verification to unlock full account functionality.',
            },
            {
              title: '4.2 Transaction PIN',
              body: 'You will set a 4- or 6-digit transaction PIN to authorize payments and transfers. You are solely responsible for keeping your PIN confidential.',
            },
            {
              title: '4.3 OTP Authentication',
              body: 'Certain actions require a One-Time Password (OTP) sent to your registered email or phone number. OTPs are single-use and expire within a short window.',
            },
            {
              title: '4.4 Account Security',
              body: 'You are responsible for all activity that occurs under your account and for keeping your login credentials and PIN confidential. Notify us immediately at support@zeromobile.site of any unauthorized access or suspected breach. We will never ask for your PIN or full password via email or phone.',
            },
            {
              title: '4.5 Account Suspension',
              body: 'We reserve the right to suspend or terminate your account if we detect suspicious or fraudulent activity, violation of these Terms, or regulatory and compliance concerns.',
            },
          ].map((item, i) => (
            <div key={i}>
              <p className="font-semibold mb-1">{item.title}</p>
              <p className="text-gray-500">{item.body}</p>
            </div>
          ))}
        </div>
      ),
    },
    {
      id: 'fees',
      title: '5. Fees & Charges',
      content: (
        <>
          <p className="mb-4 text-gray-500">All fees are deducted automatically at the time of transaction:</p>
          <div className="rounded-2xl border border-gray-100 overflow-hidden mb-4">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  <th className="text-left px-5 py-3.5 font-semibold text-gray-700">Transaction Type</th>
                  <th className="text-left px-5 py-3.5 font-semibold text-gray-700">Fee</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {[
                  ['Send (≤ ₦10,000)', 'Free'],
                  ['Send (> ₦10,000)', '₦50 flat fee'],
                  ['Buy USDC (On-Ramp)', '0.5% of amount (min ₦100)'],
                  ['Sell USDC (Off-Ramp)', '1% of amount (min ₦100)'],
                  ['Receive funds', 'Free'],
                  ['Card transactions', 'Subject to card provider'],
                ].map(([type, fee], i) => (
                  <tr key={i}>
                    <td className="px-5 py-3.5 text-gray-600">{type}</td>
                    <td className="px-5 py-3.5 font-medium">{fee}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-gray-500 text-sm">Fees are subject to change. We will notify users of material fee changes at least 7 days in advance via email or in-app notification.</p>
        </>
      ),
    },
    {
      id: 'transactions',
      title: '6. Transactions',
      content: (
        <div className="space-y-4 text-gray-500">
          {[
            { title: '6.1 Authorization', body: 'By initiating a transaction, you authorize ZeroMobile to debit your account for the specified amount plus applicable fees.' },
            { title: '6.2 Irreversibility', body: 'Most transactions (especially sends and off-ramp withdrawals) are final once confirmed. Please verify all details before confirming a transaction.' },
            { title: '6.3 Failed Transactions & Refunds', body: 'If a transfer fails after funds are debited, the amount (including fee) will be refunded to your ZeroSpend balance. Refunds for on-ramp and off-ramp transactions are subject to the terms of our payment partners (Flutterwave, Flipeet).' },
            { title: '6.4 Transaction Limits', body: 'Transaction limits may apply based on your account verification level. Limits may be updated from time to time and will be communicated in-app.' },
            { title: '6.5 Suspicious Transactions', body: 'We reserve the right to delay, hold, or reverse transactions we reasonably believe to be fraudulent, unauthorized, or in violation of applicable law.' },
          ].map((item, i) => (
            <div key={i}>
              <p className="font-semibold text-gray-900 mb-1">{item.title}</p>
              <p>{item.body}</p>
            </div>
          ))}
        </div>
      ),
    },
    {
      id: 'prohibited',
      title: '7. Prohibited Uses',
      content: (
        <>
          <p className="mb-4">You agree NOT to use ZeroSpend for:</p>
          <ul className="space-y-2">
            {[
              'Money laundering, terrorist financing, or any illegal financial activity',
              'Fraud, identity theft, or misrepresentation',
              'Purchasing illegal goods or services',
              'Circumventing financial sanctions or regulatory controls',
              'Unauthorized access to or interference with our systems',
              'Using automated bots or scripts to interact with the Service',
              'Impersonating another person or entity',
              'Any activity that violates applicable local, national, or international law',
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-gray-500">
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-current flex-shrink-0 opacity-60" />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-gray-500">Violation of this section may result in immediate account termination and reporting to relevant law enforcement authorities.</p>
        </>
      ),
    },
    {
      id: 'kyc',
      title: '8. KYC & Compliance',
      content: (
        <>
          <p className="mb-4 text-gray-500">ZeroMobile is committed to compliance with applicable Anti-Money Laundering (AML) and Know Your Customer (KYC) regulations.</p>
          <ul className="space-y-2">
            {[
              'You must provide accurate identity information as requested',
              'We may request additional verification documents at any time',
              'We may limit or freeze your account pending identity verification',
              'We may report suspicious activity to regulatory authorities as required by law',
              'Providing false information during KYC is grounds for immediate account termination and may constitute a criminal offense',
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
      id: 'third-party',
      title: '9. Third-Party Services',
      content: (
        <>
          <p className="mb-4 text-gray-500">ZeroSpend integrates with third-party providers to deliver its features:</p>
          <ul className="space-y-2 mb-4">
            {[
              'Flutterwave — payment processing, virtual accounts, card services',
              'Flipeet — USDC on-ramp and off-ramp',
              'SendGrid — email notifications',
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-gray-500">
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-current flex-shrink-0 opacity-60" />
                {item}
              </li>
            ))}
          </ul>
          <p className="text-gray-500">Your use of these integrations is also subject to the respective third-party terms of service. ZeroMobile is not responsible for the actions, errors, or outages of third-party providers, though we will make reasonable efforts to resolve issues on your behalf.</p>
        </>
      ),
    },
    {
      id: 'ip',
      title: '10. Intellectual Property',
      content: (
        <>
          <p className="mb-4 text-gray-500">All content, branding, logos, software, and materials in the ZeroSpend application are the exclusive property of ZeroMobile or its licensors. You are granted a limited, non-exclusive, non-transferable, revocable license to use the Service for personal, non-commercial purposes.</p>
          <p className="text-gray-500">You may not copy, modify, or distribute any part of the Service; reverse-engineer or decompile the application; or use our trademarks or branding without written permission.</p>
        </>
      ),
    },
    {
      id: 'disclaimer',
      title: '11. Disclaimer of Warranties',
      content: (
        <p className="text-gray-500">THE SERVICE IS PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, OR NON-INFRINGEMENT. WE DO NOT WARRANT THAT THE SERVICE WILL BE UNINTERRUPTED, ERROR-FREE, OR FREE OF HARMFUL COMPONENTS, OR THAT EXCHANGE RATES SHOWN ARE GUARANTEED.</p>
      ),
    },
    {
      id: 'liability',
      title: '12. Limitation of Liability',
      content: (
        <>
          <p className="mb-4 text-gray-500">TO THE MAXIMUM EXTENT PERMITTED BY LAW, ZEROMOBILE SHALL NOT BE LIABLE FOR INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES; LOSS OF PROFITS, DATA, OR GOODWILL; UNAUTHORIZED ACCESS TO YOUR DATA; LOSSES FROM THIRD-PARTY PROVIDER FAILURES; OR LOSSES RESULTING FROM YOUR FAILURE TO MAINTAIN ACCOUNT SECURITY.</p>
          <p className="text-gray-500">IN NO EVENT SHALL OUR TOTAL LIABILITY EXCEED THE GREATER OF: (a) FEES YOU PAID IN THE 3 MONTHS PRECEDING THE CLAIM, OR (b) ₦10,000 (TEN THOUSAND NAIRA).</p>
        </>
      ),
    },
    {
      id: 'indemnification',
      title: '13. Indemnification',
      content: (
        <p className="text-gray-500">You agree to indemnify and hold harmless ZeroMobile, its officers, employees, partners, and agents from any claims, damages, losses, liabilities, and expenses (including legal fees) arising out of your use of the Service, your violation of these Terms, your violation of any applicable law or third-party rights, or any fraudulent or unauthorized transactions initiated from your account.</p>
      ),
    },
    {
      id: 'termination',
      title: '14. Account Termination',
      content: (
        <div className="space-y-4 text-gray-500">
          <div>
            <p className="font-semibold text-gray-900 mb-1">14.1 By You</p>
            <p>You may close your account at any time by contacting support@zeromobile.site. Any remaining balance will be disbursed to your linked bank account after identity verification, subject to regulatory requirements.</p>
          </div>
          <div>
            <p className="font-semibold text-gray-900 mb-1">14.2 By Us</p>
            <p>We may suspend or terminate your account at any time, with or without notice, for violation of these Terms, regulatory compliance, or at our sole discretion.</p>
          </div>
          <div>
            <p className="font-semibold text-gray-900 mb-1">14.3 Effect of Termination</p>
            <p>Upon termination, your right to use the Service ceases immediately. Sections relating to fees owed, liability, indemnification, and dispute resolution survive termination.</p>
          </div>
        </div>
      ),
    },
    {
      id: 'disputes',
      title: '15. Dispute Resolution',
      content: (
        <div className="space-y-4 text-gray-500">
          <div>
            <p className="font-semibold text-gray-900 mb-1">15.1 Contact First</p>
            <p>Before initiating any formal dispute, please contact us at support@zeromobile.site to attempt informal resolution.</p>
          </div>
          <div>
            <p className="font-semibold text-gray-900 mb-1">15.2 Governing Law</p>
            <p>These Terms are governed by the laws of the Federal Republic of Nigeria.</p>
          </div>
          <div>
            <p className="font-semibold text-gray-900 mb-1">15.3 Jurisdiction</p>
            <p>Any disputes arising from these Terms or the Service shall be subject to the exclusive jurisdiction of the courts of Nigeria.</p>
          </div>
        </div>
      ),
    },
    {
      id: 'changes',
      title: '16. Changes to Terms',
      content: (
        <p className="text-gray-500">We may update these Terms at any time. If we make material changes, we will notify you via email or in-app notification at least 7 days before the changes take effect. Continued use of the Service after the effective date constitutes acceptance of the revised Terms.</p>
      ),
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <div className="max-w-3xl mx-auto px-6 pt-20 pb-12 md:pt-28 md:pb-16">
        <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-4">Legal</p>
        <h1 className="text-4xl md:text-5xl font-black tracking-tight text-gray-900 mb-4">
          Terms & Conditions
        </h1>
        <p className="text-gray-500 text-base leading-relaxed">
          Last updated: <span className="font-medium text-gray-700">September 2026</span>
        </p>
        <p className="text-gray-500 text-base leading-relaxed mt-2">
          Please read these terms carefully before using ZeroSpend. By using our Service, you agree to be bound by these Terms.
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
          <h2 className="text-xl font-bold text-gray-900 mb-4">17. Contact</h2>
          <div className="rounded-2xl bg-gray-50 px-7 py-6">
            <p className="font-semibold text-gray-900 mb-1">ZeroMobile</p>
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
            href="/privacy"
            className="text-xs text-gray-500 hover:text-black transition-colors underline underline-offset-2"
          >
            Privacy Policy →
          </a>
        </div>
      </div>
    </div>
  )
}
