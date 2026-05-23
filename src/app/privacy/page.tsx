import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy - Pavakie | Data Protection & Privacy',
  description: 'Learn how Pavakie collects, uses, and protects your personal information. Our comprehensive privacy policy ensures transparency and data security.',
  keywords: ['privacy policy', 'data protection', 'personal information', 'GDPR compliance', 'data security'],
}

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Privacy Hero */}
      <section className="py-24 bg-gradient-to-br from-primary-900 via-blue-900 to-gray-900">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Privacy Policy
            </h1>
            <p className="mt-6 text-xl text-primary-200">
              Your privacy matters to us. Learn how we collect, use, and protect your personal information.
            </p>
            <div className="mt-8 flex justify-center">
              <div className="bg-primary-800 px-4 py-2 rounded-full">
                <p className="text-primary-200 text-sm">
                  Last updated: August 12, 2025
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Privacy Content */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            
            {/* Introduction */}
            <div className="mb-12">
              <p className="text-lg text-gray-700 leading-relaxed">
                At Pavakie Technologies ("we," "our," or "us"), we respect your privacy and are committed to protecting the personal information you share with us. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website, use our services, or interact with us.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mt-4">
                By using our services, you agree to the collection and use of information in accordance with this policy. If you do not agree with our policies and practices, please do not use our services.
              </p>
            </div>

            {/* Section 1 */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">1. Information We Collect</h2>
              
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Personal Information</h3>
              <p className="text-gray-700 mb-4">
                We may collect personally identifiable information that you voluntarily provide to us when you:
              </p>
              <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2">
                <li>Submit applications for internships or employment opportunities</li>
                <li>Fill out contact forms or request information about our services</li>
                <li>Subscribe to our newsletter or marketing communications</li>
                <li>Participate in surveys, contests, or promotional activities</li>
                <li>Create an account or profile on our platform</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-900 mb-4">Types of Personal Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-2">Contact Information</h4>
                  <ul className="text-sm text-gray-700 space-y-1">
                    <li>• Full name</li>
                    <li>• Email address</li>
                    <li>• Phone number</li>
                    <li>• Mailing address</li>
                  </ul>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-2">Professional Information</h4>
                  <ul className="text-sm text-gray-700 space-y-1">
                    <li>• Educational background</li>
                    <li>• Work experience</li>
                    <li>• Skills and expertise</li>
                    <li>• Portfolio and project details</li>
                  </ul>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-2">Online Profiles</h4>
                  <ul className="text-sm text-gray-700 space-y-1">
                    <li>• LinkedIn profile</li>
                    <li>• GitHub profile</li>
                    <li>• Portfolio websites</li>
                    <li>• Social media links</li>
                  </ul>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-2">Technical Information</h4>
                  <ul className="text-sm text-gray-700 space-y-1">
                    <li>• IP address</li>
                    <li>• Browser information</li>
                    <li>• Device information</li>
                    <li>• Usage analytics</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Section 2 */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">2. How We Collect Information</h2>
              <div className="space-y-4">
                <div className="border-l-4 border-primary-500 pl-4">
                  <h3 className="text-lg font-semibold text-gray-900">Direct Collection</h3>
                  <p className="text-gray-700">Information you provide directly through forms, applications, and communications with us.</p>
                </div>
                <div className="border-l-4 border-primary-500 pl-4">
                  <h3 className="text-lg font-semibold text-gray-900">Automated Collection</h3>
                  <p className="text-gray-700">Technical information collected automatically through cookies, analytics tools, and website interactions.</p>
                </div>
                <div className="border-l-4 border-primary-500 pl-4">
                  <h3 className="text-lg font-semibold text-gray-900">Third-Party Sources</h3>
                  <p className="text-gray-700">Information from publicly available sources, professional networks, and referrals with appropriate consent.</p>
                </div>
              </div>
            </div>

            {/* Section 3 */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">3. How We Use Your Information</h2>
              <p className="text-gray-700 mb-4">
                We use the information we collect for legitimate business purposes, including:
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Service Delivery</h3>
                  <ul className="text-gray-700 space-y-2">
                    <li>• Process applications and recruitment</li>
                    <li>• Provide requested services and support</li>
                    <li>• Communicate about opportunities</li>
                    <li>• Manage client relationships</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Business Operations</h3>
                  <ul className="text-gray-700 space-y-2">
                    <li>• Improve our services and website</li>
                    <li>• Conduct research and analytics</li>
                    <li>• Ensure security and prevent fraud</li>
                    <li>• Comply with legal obligations</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Section 4 */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">4. Data Security & Storage</h2>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
                <h3 className="text-lg font-semibold text-blue-900 mb-3">Our Commitment to Security</h3>
                <p className="text-blue-800">
                  We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.
                </p>
              </div>
              
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-gray-900">Security Measures</h3>
                <ul className="text-gray-700 space-y-2">
                  <li>• Encrypted data transmission (SSL/TLS)</li>
                  <li>• Secure email systems with access controls</li>
                  <li>• Regular security audits and updates</li>
                  <li>• Employee training on data protection</li>
                  <li>• Limited access on a need-to-know basis</li>
                </ul>
                
                <h3 className="text-xl font-semibold text-gray-900 mt-6">Data Retention</h3>
                <p className="text-gray-700">
                  We retain your personal information only for as long as necessary to fulfill the purposes outlined in this policy, comply with legal obligations, resolve disputes, and enforce our agreements.
                </p>
              </div>
            </div>

            {/* Section 5 */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">5. Information Sharing & Disclosure</h2>
              <p className="text-gray-700 mb-4">
                We may share your personal information in the following circumstances:
              </p>
              
              <div className="space-y-6">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">With Your Consent</h3>
                  <p className="text-gray-700">We may share your information with potential employers, recruiters, or partners when you explicitly consent to such sharing.</p>
                </div>
                
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Service Providers</h3>
                  <p className="text-gray-700">We may share information with trusted third-party service providers who assist us in operating our website and conducting business.</p>
                </div>
                
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Legal Requirements</h3>
                  <p className="text-gray-700">We may disclose information when required by law, court order, or government request, or to protect our rights and safety.</p>
                </div>
              </div>
              
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 mt-6">
                <p className="text-red-800">
                  <strong>We do not sell, rent, or trade your personal information to third parties for marketing purposes.</strong>
                </p>
              </div>
            </div>

            {/* Section 6 */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">6. Your Rights & Choices</h2>
              <p className="text-gray-700 mb-4">
                You have certain rights regarding your personal information. Depending on your location, these may include:
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border border-gray-200 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">Access Rights</h3>
                  <p className="text-gray-700 text-sm">Request a copy of the personal information we hold about you</p>
                </div>
                <div className="border border-gray-200 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">Correction Rights</h3>
                  <p className="text-gray-700 text-sm">Request corrections to inaccurate or incomplete data</p>
                </div>
                <div className="border border-gray-200 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">Deletion Rights</h3>
                  <p className="text-gray-700 text-sm">Request deletion of your personal information</p>
                </div>
                <div className="border border-gray-200 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">Portability Rights</h3>
                  <p className="text-gray-700 text-sm">Request transfer of your data in a structured format</p>
                </div>
                <div className="border border-gray-200 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">Objection Rights</h3>
                  <p className="text-gray-700 text-sm">Object to certain processing of your personal information</p>
                </div>
                <div className="border border-gray-200 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">Consent Withdrawal</h3>
                  <p className="text-gray-700 text-sm">Withdraw consent for processing based on consent</p>
                </div>
              </div>
              
              <div className="bg-primary-50 border border-primary-200 rounded-lg p-4 mt-6">
                <p className="text-primary-800">
                  <strong>To exercise your rights, contact us at:</strong> <a href="mailto:support@pavakie.com" className="text-primary-600 hover:text-primary-700 underline">support@pavakie.com</a>
                </p>
              </div>
            </div>

            {/* Section 7 */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">7. Cookies & Tracking Technologies</h2>
              <p className="text-gray-700 mb-4">
                We use cookies and similar tracking technologies to enhance your experience on our website, analyze usage patterns, and improve our services.
              </p>
              
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-gray-900">Types of Cookies We Use</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-2">Essential Cookies</h4>
                    <p className="text-sm text-gray-700">Required for website functionality</p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-2">Analytics Cookies</h4>
                    <p className="text-sm text-gray-700">Help us understand website usage</p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-2">Preference Cookies</h4>
                    <p className="text-sm text-gray-700">Remember your choices and settings</p>
                  </div>
                </div>
                
                <p className="text-gray-700">
                  You can control cookies through your browser settings. However, disabling certain cookies may affect website functionality.
                </p>
              </div>
            </div>

            {/* Section 8 */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">8. Third-Party Services</h2>
              <p className="text-gray-700 mb-4">
                Our website may contain links to third-party websites or integrate with third-party services. This Privacy Policy does not apply to such external sites or services. We encourage you to review their privacy policies.
              </p>
              
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <p className="text-yellow-800">
                  <strong>Note:</strong> We are not responsible for the privacy practices of third-party websites or services.
                </p>
              </div>
            </div>

            {/* Section 9 */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">9. International Data Transfers</h2>
              <p className="text-gray-700 mb-4">
                Your information may be transferred to and processed in countries other than your country of residence. We ensure appropriate safeguards are in place to protect your personal information in accordance with applicable data protection laws.
              </p>
            </div>

            {/* Section 10 */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">10. Children's Privacy</h2>
              <p className="text-gray-700 mb-4">
                Our services are not intended for individuals under the age of 16. We do not knowingly collect personal information from children under 16. If you become aware that a child has provided us with personal information, please contact us immediately.
              </p>
            </div>

            {/* Section 11 */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">11. Updates to This Policy</h2>
              <p className="text-gray-700 mb-4">
                We may update this Privacy Policy from time to time to reflect changes in our practices, technology, legal requirements, or other factors. We will notify you of any material changes by:
              </p>
              <ul className="text-gray-700 space-y-2 mb-4">
                <li>• Posting the updated policy on our website</li>
                <li>• Updating the "Last updated" date</li>
                <li>• Sending email notifications for significant changes</li>
                <li>• Displaying prominent notices on our website</li>
              </ul>
              <p className="text-gray-700">
                Your continued use of our services after any changes indicates your acceptance of the updated Privacy Policy.
              </p>
            </div>

            {/* Contact Section */}
            <div className="bg-gradient-to-r from-primary-50 to-blue-50 rounded-lg p-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Contact Us</h2>
              <p className="text-gray-700 mb-4">
                If you have any questions, concerns, or requests regarding this Privacy Policy or our privacy practices, please contact us:
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Email</h3>
                  <p className="text-primary-600">support@pavakie.com</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Phone</h3>
                  <p className="text-primary-600">+91 8870307764</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Address</h3>
                  <p className="text-gray-700">
                    Pavakie Technologies<br />
                    Right Grand City<br />
                    Kondampatty, Tamil Nadu 641202<br />
                    India
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Response Time</h3>
                  <p className="text-gray-700">
                    We aim to respond to all privacy-related inquiries within 30 days of receipt.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
