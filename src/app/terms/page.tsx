import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Service - Pavakie | Legal Terms & Conditions',
  description: 'Read the terms and conditions for using Pavakie\'s services, including user responsibilities, intellectual property rights, and service limitations.',
  keywords: ['terms of service', 'terms and conditions', 'user agreement', 'legal terms', 'service conditions'],
}

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Terms Hero */}
      <section className="py-24 bg-gradient-to-br from-primary-900 via-blue-900 to-gray-900">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Terms of Service
            </h1>
            <p className="mt-6 text-xl text-primary-200">
              Please read these terms and conditions carefully before using our services.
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

      {/* Terms Content */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            
            {/* Introduction */}
            <div className="mb-12">
              <p className="text-lg text-gray-700 leading-relaxed">
                Welcome to Pavakie Technologies ("we," "our," or "us"). These Terms of Service ("Terms") govern your use of our website, services, and any related applications or platforms (collectively, the "Service").
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mt-4">
                By accessing or using our Service, you agree to be bound by these Terms. If you disagree with any part of these Terms, you may not access or use our Service.
              </p>
            </div>

            {/* Section 1 */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">1. Acceptance of Terms</h2>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
                <p className="text-blue-800">
                  <strong>By using our Service, you confirm that:</strong> You have read, understood, and agree to be bound by these Terms and our Privacy Policy. You are legally capable of entering into binding contracts.
                </p>
              </div>
              <p className="text-gray-700">
                These Terms constitute a legally binding agreement between you and Pavakie Technologies. Your continued use of the Service constitutes acceptance of any modifications to these Terms.
              </p>
            </div>

            {/* Section 2 */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">2. Eligibility & Account Requirements</h2>
              
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Age Requirements</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-2">Users 18 and Above</h4>
                  <p className="text-sm text-gray-700">Full access to all services and features with complete legal capacity to enter agreements.</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-2">Users 16-18</h4>
                  <p className="text-sm text-gray-700">May use our services with parental or guardian consent and supervision.</p>
                </div>
              </div>

              <h3 className="text-xl font-semibold text-gray-900 mb-4">Account Information</h3>
              <p className="text-gray-700 mb-4">When creating an account or submitting information, you must:</p>
              <ul className="text-gray-700 space-y-2">
                <li>• Provide accurate, current, and complete information</li>
                <li>• Maintain and promptly update your information</li>
                <li>• Be responsible for maintaining the confidentiality of your account</li>
                <li>• Be fully responsible for all activities under your account</li>
                <li>• Immediately notify us of any unauthorized use</li>
              </ul>
            </div>

            {/* Section 3 */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">3. User Responsibilities & Conduct</h2>
              
              <div className="space-y-6">
                <div className="border-l-4 border-green-500 pl-4">
                  <h3 className="text-lg font-semibold text-gray-900">Permitted Uses</h3>
                  <ul className="text-gray-700 space-y-1 mt-2">
                    <li>• Submit applications for legitimate employment opportunities</li>
                    <li>• Use our services for professional networking and career development</li>
                    <li>• Engage with our content and educational resources</li>
                    <li>• Communicate professionally with our team and partners</li>
                  </ul>
                </div>

                <div className="border-l-4 border-red-500 pl-4">
                  <h3 className="text-lg font-semibold text-gray-900">Prohibited Activities</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                    <ul className="text-gray-700 space-y-1">
                      <li>• Submit false or misleading information</li>
                      <li>• Use another person's identity or credentials</li>
                      <li>• Engage in fraudulent or illegal activities</li>
                      <li>• Attempt to gain unauthorized access</li>
                    </ul>
                    <ul className="text-gray-700 space-y-1">
                      <li>• Distribute malware or harmful code</li>
                      <li>• Spam, harass, or abuse other users</li>
                      <li>• Violate intellectual property rights</li>
                      <li>• Interfere with Service operations</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Section 4 */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">4. Data Collection & Processing Consent</h2>
              <div className="bg-primary-50 border border-primary-200 rounded-lg p-6 mb-6">
                <h3 className="text-lg font-semibold text-primary-900 mb-3">Your Consent</h3>
                <p className="text-primary-800">
                  By submitting your resume, portfolio, or any personal information through our Service, you explicitly consent to our collection, processing, storage, and sharing of this information as described in our Privacy Policy.
                </p>
              </div>
              
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Scope of Consent</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-gray-900">Data Processing Purposes</h4>
                  <ul className="text-gray-700 space-y-1 mt-2">
                    <li>• Recruitment and internship selection processes</li>
                    <li>• Sharing profiles with potential employers and partners</li>
                    <li>• Communication regarding opportunities and updates</li>
                    <li>• Service improvement and analytics</li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-900">Consent Withdrawal</h4>
                  <p className="text-gray-700 mt-2">
                    You may withdraw your consent at any time by contacting us at <a href="mailto:support@pavakie.com" className="text-primary-600 hover:text-primary-700 underline">support@pavakie.com</a>. Withdrawal may affect our ability to provide certain services.
                  </p>
                </div>
              </div>
            </div>

            {/* Section 5 */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">5. Intellectual Property Rights</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Our Content</h3>
                  <p className="text-gray-700 mb-3">
                    All website content, including text, graphics, logos, designs, and software, is owned by Pavakie Technologies and protected by intellectual property laws.
                  </p>
                  <p className="text-sm text-gray-600">
                    Unauthorized use, reproduction, or distribution is strictly prohibited.
                  </p>
                </div>
                
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Your Content</h3>
                  <p className="text-gray-700 mb-3">
                    You retain ownership of your resume, portfolio, and personal information. However, you grant us a license to use, display, and share this content for recruitment purposes.
                  </p>
                  <p className="text-sm text-gray-600">
                    This license continues until you request removal of your information.
                  </p>
                </div>
              </div>

              <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <p className="text-yellow-800">
                  <strong>Important:</strong> By submitting content, you warrant that you have the right to grant these licenses and that your content does not infringe third-party rights.
                </p>
              </div>
            </div>

            {/* Section 6 */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">6. Service Availability & Modifications</h2>
              
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Service Availability</h3>
              <p className="text-gray-700 mb-4">
                We strive to maintain continuous service availability but do not guarantee uninterrupted access. The Service may be temporarily unavailable due to maintenance, updates, or technical issues.
              </p>

              <h3 className="text-xl font-semibold text-gray-900 mb-4">Modifications to Service</h3>
              <p className="text-gray-700 mb-4">
                We reserve the right to modify, suspend, or discontinue any part of our Service at any time with or without notice. We may also impose limits on certain features or restrict access to parts of the Service.
              </p>
            </div>

            {/* Section 7 */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">7. Limitation of Liability & Disclaimers</h2>
              
              <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-6">
                <h3 className="text-lg font-semibold text-red-900 mb-3">Important Disclaimers</h3>
                <p className="text-red-800">
                  Our Service is provided "as is" and "as available" without warranties of any kind, either express or implied. We do not guarantee specific outcomes from using our services.
                </p>
              </div>

              <h3 className="text-xl font-semibold text-gray-900 mb-4">Limitation of Liability</h3>
              <div className="space-y-4">
                <p className="text-gray-700">
                  <strong>We are not liable for:</strong>
                </p>
                <ul className="text-gray-700 space-y-2">
                  <li>• Decisions, actions, or outcomes from recruiters or employers</li>
                  <li>• Employment decisions made by third parties</li>
                  <li>• Accuracy or completeness of third-party information</li>
                  <li>• Indirect, incidental, or consequential damages</li>
                  <li>• Loss of profits, data, or business opportunities</li>
                </ul>
                
                <div className="mt-4 p-4 bg-gray-100 rounded-lg">
                  <p className="text-gray-700 text-sm">
                    <strong>Maximum Liability:</strong> In no event shall our total liability exceed the amount paid by you for our services in the 12 months preceding the claim, or $100, whichever is less.
                  </p>
                </div>
              </div>
            </div>

            {/* Section 8 */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">8. Indemnification</h2>
              <p className="text-gray-700 mb-4">
                You agree to indemnify, defend, and hold harmless Pavakie Technologies, its officers, directors, employees, and agents from any claims, damages, losses, or expenses arising from:
              </p>
              <ul className="text-gray-700 space-y-2">
                <li>• Your use or misuse of the Service</li>
                <li>• Your violation of these Terms</li>
                <li>• Your violation of any third-party rights</li>
                <li>• Any false or misleading information you provide</li>
              </ul>
            </div>

            {/* Section 9 */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">9. Termination</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Your Rights</h3>
                  <p className="text-gray-700">
                    You may terminate your account or stop using our services at any time by contacting us or ceasing to use the Service.
                  </p>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Our Rights</h3>
                  <p className="text-gray-700">
                    We may suspend or terminate your access immediately if you violate these Terms or engage in prohibited activities.
                  </p>
                </div>
              </div>

              <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-blue-800">
                  <strong>Effect of Termination:</strong> Upon termination, your right to use the Service ceases immediately. Provisions regarding intellectual property, liability, and dispute resolution survive termination.
                </p>
              </div>
            </div>

            {/* Section 10 */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">10. Updates to Terms</h2>
              <p className="text-gray-700 mb-4">
                We reserve the right to modify these Terms at any time. When we make material changes, we will:
              </p>
              <ul className="text-gray-700 space-y-2 mb-6">
                <li>• Post the updated Terms on our website</li>
                <li>• Update the "Last updated" date</li>
                <li>• Notify users via email for significant changes</li>
                <li>• Provide reasonable notice before changes take effect</li>
              </ul>
              <p className="text-gray-700">
                Your continued use of the Service after changes become effective constitutes acceptance of the updated Terms.
              </p>
            </div>

            {/* Section 11 */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">11. Dispute Resolution</h2>
              
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Informal Resolution</h3>
              <p className="text-gray-700 mb-4">
                Before initiating formal proceedings, we encourage you to contact us to seek resolution of any disputes.
              </p>

              <h3 className="text-xl font-semibold text-gray-900 mb-4">Governing Law & Jurisdiction</h3>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-gray-700">
                  These Terms are governed by the laws of Tamil Nadu, India. Any disputes will be resolved in the courts of Coimbatore, Tamil Nadu, India.
                </p>
              </div>
            </div>

            {/* Section 12 */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">12. Miscellaneous</h2>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Severability</h3>
                  <p className="text-gray-700">If any provision is found unenforceable, the remaining provisions remain in full force.</p>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Entire Agreement</h3>
                  <p className="text-gray-700">These Terms, together with our Privacy Policy, constitute the entire agreement between us.</p>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">No Waiver</h3>
                  <p className="text-gray-700">Our failure to enforce any provision does not constitute a waiver of that provision.</p>
                </div>
              </div>
            </div>

            {/* Contact Section */}
            <div className="bg-gradient-to-r from-primary-50 to-blue-50 rounded-lg p-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Contact Us</h2>
              <p className="text-gray-700 mb-4">
                If you have any questions about these Terms of Service, please contact us:
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Legal Inquiries</h3>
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
                  <h3 className="font-semibold text-gray-900 mb-2">Business Hours</h3>
                  <p className="text-gray-700">
                    Monday - Saturday<br />
                    9:00 AM - 7:00 PM IST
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
