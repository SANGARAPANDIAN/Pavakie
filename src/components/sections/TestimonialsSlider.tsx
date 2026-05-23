'use client'

import { useState, useEffect } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'
import { motion } from 'framer-motion'
import { StarIcon } from '@heroicons/react/20/solid'
import { ChatBubbleLeftRightIcon } from '@heroicons/react/24/outline'

// Import Swiper styles
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import 'swiper/css/autoplay'

const testimonials = [
  {
    id: 1,
    name: 'Rahul Mehta',
    role: 'Chief Technical Officer',
    // company: 'TechStart Inc.',
    image: '/testimonials/sarah.jpg',
    content: 'Our operations improved drastically after implementing the ERP system. Inventory control, billing, and reporting turned highly efficient. Delivered on time with proper training and continuous post-implementation support provided.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Ananya Sharma',
    role: 'Head of Operations',
    // company: 'InnovateCorp',
    image: '/testimonials/michael.jpg',
    content: 'A beautifully designed website now drives higher engagement and better conversions. Navigation, responsiveness, and overall user experience are outstanding. Delivery was on time, paired with proactive communication and great support',
    rating: 5,
  },
  {
    id: 3,
    name: 'Karan Singh',
    role: 'Marketing Director',
    // company: 'RetailFlow',
    image: '/testimonials/emily.jpg',
    content: 'Launching the mobile application changed our customer interaction entirely. Fast performance, sleek design, and easy usability impressed us. Timely delivery along with excellent testing and strong technical assistance followed',
    rating: 5,
  },
  {
    id: 4,
    name: 'BalaKrishnan',
    role: 'Tech Consultant',
    // company: 'Full Stack Developer',
    image: '/testimonials/david.jpg',
    content: 'Integrating AI into our workflow enhanced decision-making remarkably. Predictive insights and automation improved efficiency. Everything was completed on schedule with precise outcomes and dependable expert support offered consistently.',
    rating: 5,
  },
  {
    id: 5,
    name: 'Priya Nair',
    role: 'Operations Manager',
    // company: 'GrowthCorp',
    image: '/testimonials/lisa.jpg',
    content: 'Adopting big data analytics gave us powerful insights for better strategies. Data handling, visualization, and reporting became seamless. Work was finished on time with detailed training and responsive support throughout',
    rating: 5,
  },
  {
    id: 6,
    name: 'Ravi Kumar',
    role: 'Startup Founder',
    // company: 'NextGen Solutions',
    image: '/testimonials/james.jpg',
    content: 'Our website interface now feels modern and user-friendly. Intuitive navigation and clean layouts boosted engagement significantly. Delivery was timely, and the team provided excellent collaboration throughout the process',
    rating: 5,
  },
]

export default function TestimonialsSlider() {
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  // Prevent hydration mismatch by rendering basic content first
  if (!isClient) {
    return (
      <section className="py-16 bg-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-4">
              <ChatBubbleLeftRightIcon className="w-12 h-12 text-primary-600" />
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              What Our Clients Say
            </h2>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
              Don't just take our word for it. Here's what our clients 
              have to say about their experience with Pavakie.
            </p>
          </div>
          
          {/* Static testimonial cards while loading */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.slice(0, 3).map((testimonial) => (
              <div key={testimonial.id} className="bg-gray-50 rounded-2xl p-8 h-80 flex flex-col">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <StarIcon key={i} className="h-5 w-5 text-yellow-400" />
                  ))}
                </div>
                <blockquote className="text-gray-700 italic leading-relaxed flex-grow">
                  "{testimonial.content}"
                </blockquote>
                <div className="flex items-center mt-6">
                  <div className="flex-shrink-0 mr-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary-100 to-primary-200 rounded-full flex items-center justify-center">
                      <span className="text-primary-600 font-semibold text-lg">
                        {testimonial.name.charAt(0)}
                      </span>
                    </div>
                  </div>
                  <div>
                    <div className="text-base font-semibold text-gray-900">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-gray-500">{testimonial.role}</div>
                    {/* <div className="text-sm text-primary-600">{testimonial.company}</div> */}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }
  return (
    <section className="py-16 bg-white sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center mb-4">
            <ChatBubbleLeftRightIcon className="w-12 h-12 text-primary-600" />
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            What Our Clients Say
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our clients
            say about their experience with Pavakie.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            loop={true}
            navigation={{
              nextEl: '.testimonials-button-next',
              prevEl: '.testimonials-button-prev',
            }}
            pagination={{
              clickable: true,
              bulletClass: 'testimonials-pagination-bullet',
              bulletActiveClass: 'testimonials-pagination-bullet-active',
              dynamicBullets: true,
            }}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            speed={800}
            breakpoints={{
              768: {
                slidesPerView: 2,
                spaceBetween: 30,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 30,
              },
            }}
            className="testimonials-slider"
          >
            {testimonials.map((testimonial) => (
              <SwiperSlide key={testimonial.id}>
                <motion.div
                  whileHover={{ scale: 1.02, y: -5 }}
                  transition={{ duration: 0.2 }}
                  className="bg-gray-50 rounded-2xl p-8 h-80 flex flex-col"
                >
                  {/* Rating */}
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <StarIcon
                        key={i}
                        className="h-5 w-5 text-yellow-400"
                        aria-hidden="true"
                      />
                    ))}
                  </div>

                  {/* Testimonial content - flex-grow to take available space */}
                  <blockquote className="text-gray-700 italic leading-relaxed flex-grow">
                    "{testimonial.content}"
                  </blockquote>

                  {/* Author - always at bottom */}
                  <div className="flex items-center mt-6">
                    <div className="flex-shrink-0 mr-4">
                      {/* Placeholder for profile image */}
                      <div className="w-12 h-12 bg-gradient-to-br from-primary-100 to-primary-200 rounded-full flex items-center justify-center">
                        <span className="text-primary-600 font-semibold text-lg">
                          {testimonial.name.charAt(0)}
                        </span>
                      </div>
                      {/* Uncomment when you have actual images */}
                      {/* 
                      <Image
                        className="w-12 h-12 rounded-full object-cover"
                        src={testimonial.image}
                        alt={testimonial.name}
                        width={48}
                        height={48}
                      />
                      */}
                    </div>
                    <div>
                      <div className="text-base font-semibold text-gray-900">
                        {testimonial.name}
                      </div>
                      <div className="text-sm text-gray-500">
                        {testimonial.role}
                      </div>
                      {/* <div className="text-sm text-primary-600">
                        {testimonial.company}
                      </div> */}
                    </div>
                  </div>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Navigation */}
          <div className="flex justify-center items-center mt-12 space-x-4">
            <button
              className="testimonials-button-prev w-12 h-12 rounded-full bg-primary-600 text-white flex items-center justify-center hover:bg-primary-700 transition-colors duration-200"
              aria-label="Previous testimonial"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>

            <div className="testimonials-pagination flex space-x-2"></div>

            <button
              className="testimonials-button-next w-12 h-12 rounded-full bg-primary-600 text-white flex items-center justify-center hover:bg-primary-700 transition-colors duration-200"
              aria-label="Next testimonial"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
        </motion.div>

        {/* Trust indicators */}
        {/* <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            <div className="flex flex-col items-center">
              <div className="text-3xl font-bold text-primary-600">100+</div>
              <div className="text-sm text-gray-500">Happy Clients</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="text-3xl font-bold text-primary-600">4.9/5</div>
              <div className="text-sm text-gray-500">Average Rating</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="text-3xl font-bold text-primary-600">50+</div>
              <div className="text-sm text-gray-500">Projects Delivered</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="text-3xl font-bold text-primary-600">5+</div>
              <div className="text-sm text-gray-500">Years Experience</div>
            </div>
          </div>
        </motion.div> */}
      </div>

      <style jsx global>{`
        .testimonials-slider .swiper-pagination {
          position: relative;
          margin-top: 2rem;
        }
        
        .testimonials-pagination-bullet {
          width: 12px;
          height: 12px;
          background: #d1d5db;
          border-radius: 50%;
          opacity: 1;
          cursor: pointer;
          transition: background-color 0.2s ease;
        }
        
        .testimonials-pagination-bullet-active {
          background: #2563eb;
        }
      `}</style>
    </section>
  )
}
