import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Cookie Policy - Pavakie | How We Use Cookies',
  description: 'Learn about how Pavakie uses cookies to enhance your browsing experience and improve our services. Understand your cookie preferences and controls.',
  keywords: ['cookie policy', 'cookies', 'tracking', 'web analytics', 'user preferences', 'browser settings'],
}

export default function CookiePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Cookie Hero */}
      <section className="py-24 bg-gradient-to-br from-primary-900 via-blue-900 to-gray-900">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Cookie Policy
            </h1>
            <p className="mt-6 text-xl text-primary-200">
              Learn how we use cookies to enhance your experience and improve our services.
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

      {/* Cookie Content */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            
            {/* Introduction */}
            <div className="mb-12">
              <p className="text-lg text-gray-700 leading-relaxed">
                This Cookie Policy explains how Pavakie Technologies ("we," "our," or "us") uses cookies and similar tracking technologies when you visit our website. We use cookies to enhance your browsing experience, analyze website performance, and provide personalized content.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mt-4">
                By continuing to use our website, you consent to our use of cookies as described in this policy. You can control and manage cookies through your browser settings at any time.
              </p>
            </div>

            {/* Section 1 */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">1. What Are Cookies?</h2>
              
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
                <h3 className="text-lg font-semibold text-blue-900 mb-3">Cookie Definition</h3>
                <p className="text-blue-800">
                  Cookies are small text files that are stored on your device (computer, tablet, or mobile) when you visit a website. They contain information about your browsing activity and preferences, helping websites remember you and improve your experience.
                </p>
              </div>

              <h3 className="text-xl font-semibold text-gray-900 mb-4">How Cookies Work</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-primary-600 font-bold">1</span>
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Storage</h4>
                  <p className="text-sm text-gray-700">Website saves cookie file on your device</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-primary-600 font-bold">2</span>
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Recognition</h4>
                  <p className="text-sm text-gray-700">Cookie identifies you on return visits</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-primary-600 font-bold">3</span>
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Enhancement</h4>
                  <p className="text-sm text-gray-700">Website provides personalized experience</p>
                </div>
              </div>
            </div>

            {/* Section 2 */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">2. Types of Cookies We Use</h2>
              
              <div className="space-y-6">
                <div className="border border-gray-200 rounded-lg p-6">
                  <div className="flex items-start">
                    <div className="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                      <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">Essential Cookies</h3>
                      <p className="text-gray-700 mb-3">
                        These cookies are necessary for our website to function properly and cannot be disabled. They enable basic functionality such as page navigation, form submissions, and security features.
                      </p>
                      <div className="bg-gray-50 p-3 rounded">
                        <p className="text-sm text-gray-600"><strong>Examples:</strong> Session management, security tokens, form data retention</p>
                        <p className="text-sm text-gray-600"><strong>Duration:</strong> Session or up to 24 hours</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border border-gray-200 rounded-lg p-6">
                  <div className="flex items-start">
                    <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                      <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">Analytics & Performance Cookies</h3>
                      <p className="text-gray-700 mb-3">
                        These cookies help us understand how visitors interact with our website by collecting and reporting information anonymously. This helps us improve our website performance and user experience.
                      </p>
                      <div className="bg-gray-50 p-3 rounded">
                        <p className="text-sm text-gray-600"><strong>Examples:</strong> Google Analytics, page views, click tracking</p>
                        <p className="text-sm text-gray-600"><strong>Duration:</strong> Up to 2 years</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border border-gray-200 rounded-lg p-6">
                  <div className="flex items-start">
                    <div className="w-16 h-16 bg-purple-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                      <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">Functionality Cookies</h3>
                      <p className="text-gray-700 mb-3">
                        These cookies remember your preferences and settings to provide a more personalized experience. They help us remember your language preferences, form data, and other customization options.
                      </p>
                      <div className="bg-gray-50 p-3 rounded">
                        <p className="text-sm text-gray-600"><strong>Examples:</strong> Language settings, theme preferences, remembered forms</p>
                        <p className="text-sm text-gray-600"><strong>Duration:</strong> Up to 1 year</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border border-gray-200 rounded-lg p-6">
                  <div className="flex items-start">
                    <div className="w-16 h-16 bg-orange-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                      <svg className="w-8 h-8 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4V2a1 1 0 011-1h8a1 1 0 011 1v2m-9 3v10a2 2 0 002 2h6a2 2 0 002-2V7M7 7h10M9 11v4m4-4v4" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">Marketing & Targeting Cookies</h3>
                      <p className="text-gray-700 mb-3">
                        These cookies track your browsing activity to provide relevant advertisements and marketing communications. They help us understand your interests and deliver personalized content.
                      </p>
                      <div className="bg-gray-50 p-3 rounded">
                        <p className="text-sm text-gray-600"><strong>Examples:</strong> Ad targeting, social media integration, remarketing</p>
                        <p className="text-sm text-gray-600"><strong>Duration:</strong> Up to 1 year</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Section 3 */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">3. Third-Party Cookies</h2>
              
              <p className="text-gray-700 mb-6">
                Some cookies on our website are set by third-party services that we use to enhance functionality and analyze performance. These services may have their own privacy policies and cookie practices.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Analytics Services</h3>
                  <ul className="text-gray-700 space-y-2">
                    <li>• <strong>Google Analytics:</strong> Website traffic analysis</li>
                    <li>• <strong>Hotjar:</strong> User behavior insights</li>
                    <li>• <strong>Microsoft Clarity:</strong> Session recordings</li>
                  </ul>
                </div>
                
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Communication Services</h3>
                  <ul className="text-gray-700 space-y-2">
                    <li>• <strong>EmailJS:</strong> Contact form functionality</li>
                    <li>• <strong>Calendly:</strong> Meeting scheduling</li>
                    <li>• <strong>Intercom:</strong> Customer support chat</li>
                  </ul>
                </div>
                
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Social Media</h3>
                  <ul className="text-gray-700 space-y-2">
                    <li>• <strong>LinkedIn:</strong> Professional networking</li>
                    <li>• <strong>Facebook:</strong> Social sharing</li>
                    <li>• <strong>Twitter:</strong> Content sharing</li>
                  </ul>
                </div>
                
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Content Delivery</h3>
                  <ul className="text-gray-700 space-y-2">
                    <li>• <strong>Cloudflare:</strong> Performance optimization</li>
                    <li>• <strong>YouTube:</strong> Embedded videos</li>
                    <li>• <strong>Google Fonts:</strong> Typography</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Section 4 */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">4. Why We Use Cookies</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-gray-900">Essential Functions</h3>
                  <ul className="text-gray-700 space-y-2">
                    <li>• Ensure website security and prevent fraud</li>
                    <li>• Remember your login status and preferences</li>
                    <li>• Enable form submissions and data processing</li>
                    <li>• Provide consistent navigation experience</li>
                  </ul>
                </div>
                
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-gray-900">Performance Optimization</h3>
                  <ul className="text-gray-700 space-y-2">
                    <li>• Analyze website traffic and user behavior</li>
                    <li>• Identify and fix technical issues</li>
                    <li>• Improve page loading speeds</li>
                    <li>• Optimize content and user interface</li>
                  </ul>
                </div>
                
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-gray-900">User Experience</h3>
                  <ul className="text-gray-700 space-y-2">
                    <li>• Remember your language and region settings</li>
                    <li>• Personalize content recommendations</li>
                    <li>• Save your application progress</li>
                    <li>• Provide relevant job opportunities</li>
                  </ul>
                </div>
                
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-gray-900">Communication</h3>
                  <ul className="text-gray-700 space-y-2">
                    <li>• Enable contact form functionality</li>
                    <li>• Provide customer support features</li>
                    <li>• Deliver relevant newsletters and updates</li>
                    <li>• Facilitate social media integration</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Section 5 */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">5. How to Control Cookies</h2>
              
              <div className="bg-primary-50 border border-primary-200 rounded-lg p-6 mb-6">
                <h3 className="text-lg font-semibold text-primary-900 mb-3">Your Control Options</h3>
                <p className="text-primary-800">
                  You have several options to control how cookies are used on your device. You can accept all cookies, reject non-essential cookies, or manage them individually through your browser settings.
                </p>
              </div>

              <h3 className="text-xl font-semibold text-gray-900 mb-4">Browser Settings</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-2">Chrome</h4>
                  <p className="text-sm text-gray-700">Settings → Privacy → Cookies</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-2">Firefox</h4>
                  <p className="text-sm text-gray-700">Options → Privacy → Cookies</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-2">Safari</h4>
                  <p className="text-sm text-gray-700">Preferences → Privacy</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-2">Edge</h4>
                  <p className="text-sm text-gray-700">Settings → Cookies</p>
                </div>
              </div>

              <h3 className="text-xl font-semibold text-gray-900 mb-4">Cookie Preference Management</h3>
              <div className="space-y-4">
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <h4 className="font-semibold text-green-900 mb-2">Accept All Cookies</h4>
                  <p className="text-green-800">Get the full website experience with all features enabled and personalized content.</p>
                </div>
                
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <h4 className="font-semibold text-yellow-900 mb-2">Essential Cookies Only</h4>
                  <p className="text-yellow-800">Use only necessary cookies for basic functionality. Some features may be limited.</p>
                </div>
                
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h4 className="font-semibold text-blue-900 mb-2">Custom Settings</h4>
                  <p className="text-blue-800">Choose which types of cookies to allow based on your preferences.</p>
                </div>
              </div>
            </div>

            {/* Section 6 */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">6. Impact of Disabling Cookies</h2>
              
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 mb-6">
                <h3 className="text-lg font-semibold text-yellow-900 mb-3">Important Notice</h3>
                <p className="text-yellow-800">
                  While you can disable cookies, doing so may affect your browsing experience and limit access to certain website features.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Potential Issues</h3>
                  <ul className="text-gray-700 space-y-2">
                    <li>• Forms may not submit properly</li>
                    <li>• Login sessions may not persist</li>
                    <li>• Preferences won't be remembered</li>
                    <li>• Some interactive features may not work</li>
                    <li>• Analytics and optimization affected</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Still Available</h3>
                  <ul className="text-gray-700 space-y-2">
                    <li>• Basic website browsing</li>
                    <li>• Reading content and information</li>
                    <li>• Viewing our services and portfolio</li>
                    <li>• Direct contact via email or phone</li>
                    <li>• Accessing public resources</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Section 7 */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">7. Updates to This Policy</h2>
              
              <p className="text-gray-700 mb-4">
                We may update this Cookie Policy from time to time to reflect changes in our practices, technology, or legal requirements. When we make changes, we will:
              </p>
              
              <ul className="text-gray-700 space-y-2 mb-6">
                <li>• Post the updated policy on our website</li>
                <li>• Update the "Last updated" date at the top</li>
                <li>• Notify users of significant changes via email</li>
                <li>• Provide clear information about what has changed</li>
              </ul>
              
              <p className="text-gray-700">
                We encourage you to review this Cookie Policy periodically to stay informed about how we use cookies and protect your privacy.
              </p>
            </div>

            {/* Contact Section */}
            <div className="bg-gradient-to-r from-primary-50 to-blue-50 rounded-lg p-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Questions About Cookies?</h2>
              <p className="text-gray-700 mb-4">
                If you have any questions about our use of cookies or this Cookie Policy, please don't hesitate to contact us:
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Privacy Inquiries</h3>
                  <p className="text-primary-600">support@pavakie.com</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Phone Support</h3>
                  <p className="text-primary-600">+91 8870307764</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Business Address</h3>
                  <p className="text-gray-700">
                    Pavakie Technologies<br />
                    Right Grand City<br />
                    Kondampatty, Tamil Nadu 641202
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Response Time</h3>
                  <p className="text-gray-700">
                    We typically respond to cookie-related inquiries within 3 business days.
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
