"use client"
import { Star, Quote, ArrowRight } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import Link from 'next/link';

const Testimonials = () => {
  const { theme } = useTheme();

  const testimonials = [
    {
      name: 'Ayesha Khan',
      role: 'Marketing Manager',
      company: 'BrightVision Advertising',
      avatar: 'A',
      rating: 5,
      text: 'Outstanding quality! Their LED signage transformed our storefront. The team was professional, timely, and the results exceeded our expectations.',
      color: 'from-orange-500 to-red-500'
    },
    {
      name: 'Ahmed Raza',
      role: 'CEO',
      company: 'TechHub Solutions',
      avatar: 'AR',
      rating: 5,
      text: 'Exceptional panaflex printing with vibrant, long-lasting colors. Orange Sign has been our go-to partner for all signage needs for over 5 years.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      name: 'Fatima Ali',
      role: 'Brand Director',
      company: 'StyleCraft Boutique',
      avatar: 'F',
      rating: 5,
      text: 'The vehicle branding they did for our delivery fleet is absolutely stunning. We receive compliments daily and have seen a noticeable increase in brand awareness.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      name: 'Hassan Malik',
      role: 'Operations Manager',
      company: 'Green Valley Restaurant',
      avatar: 'HM',
      rating: 5,
      text: 'From design to installation, everything was seamless. Their attention to detail and commitment to quality is unmatched in Islamabad.',
      color: 'from-green-500 to-emerald-500'
    },
    {
      name: 'Sara Ibrahim',
      role: 'Marketing Head',
      company: 'Elite Fashion Mall',
      avatar: 'SI',
      rating: 5,
      text: 'We entrusted them with our entire mall campaign - banners, standees, and digital prints. The quality and turnaround time were both exceptional!',
      color: 'from-yellow-500 to-orange-500'
    },
    {
      name: 'Bilal Ahmed',
      role: 'Founder',
      company: 'Urban Fitness Studio',
      avatar: 'B',
      rating: 5,
      text: 'Professional service from start to finish. Their LED signs have made our gym stand out in a crowded market. Highly recommend Orange Sign!',
      color: 'from-indigo-500 to-blue-500'
    }
  ];

  return (
    <section className={`py-16 sm:py-20 lg:py-24 ${theme === 'light' ? 'bg-white' : 'bg-slate-950'}`} id="testimonials">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center">
          <h2 className="text-3xl font-bold sm:text-4xl lg:text-5xl">
            <span className={theme === 'light' ? 'text-slate-900' : 'text-white'}>
              What Our{' '}
            </span>
            <span className="text-[#f97316]">Clients Say</span>
          </h2>
          <p className={`mx-auto mt-4 max-w-2xl text-base sm:text-lg ${theme === 'light' ? 'text-slate-600' : 'text-slate-300'}`}>
            Trusted by thousands of businesses across Pakistan
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:mt-16">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`group relative overflow-hidden rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-8 ${theme === 'light'
                ? 'border-neutral-200 bg-white hover:border-[#f97316]/30 hover:shadow-orange-500/10'
                : 'border-slate-800 bg-slate-900 hover:border-[#f97316]/30 hover:shadow-orange-500/20'
                }`}
            >
              {/* Quote Icon Background */}
              <div className="absolute -right-4 -top-4 opacity-5">
                <Quote className="h-32 w-32 text-[#f97316]" />
              </div>

              {/* Stars Rating */}
              <div className="relative flex items-center gap-1">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-5 w-5 fill-[#f97316] text-[#f97316]"
                  />
                ))}
              </div>

              {/* Testimonial Text */}
              <p className={`relative mt-6 text-base leading-relaxed ${theme === 'light' ? 'text-slate-700' : 'text-slate-300'}`}>
                {`"${testimonial.text}"`}
              </p>

              {/* Author Info */}
              <div className="relative mt-6 flex items-center gap-4">
                {/* Avatar with Gradient */}
                <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${testimonial.color} text-white shadow-lg`}>
                  <span className="text-lg font-bold">{testimonial.avatar}</span>
                </div>

                {/* Author Details */}
                <div className="flex-1">
                  <h4 className={`font-semibold ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>
                    {testimonial.name}
                  </h4>
                  <p className={`text-sm ${theme === 'light' ? 'text-slate-600' : 'text-slate-400'}`}>
                    {testimonial.role}
                  </p>
                  <p className={`text-xs ${theme === 'light' ? 'text-slate-500' : 'text-slate-500'}`}>
                    {testimonial.company}
                  </p>
                </div>
              </div>

              {/* Hover Border Effect */}
              <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-[#f97316] to-[#ea580c] transition-all duration-300 group-hover:w-full" />
            </div>
          ))}
        </div>

        {/* View More Button */}
        <div className="mt-12 text-center lg:mt-16">
          <Link href="https://maps.app.goo.gl/4TeR7YqLBsXFtbCE6"
            target="_blank"
            className={`group inline-flex items-center gap-2 rounded-lg border-2 px-8 py-3.5 text-base font-semibold transition-all duration-300 cursor-pointer ${theme === 'light'
              ? 'border-slate-300 text-slate-900 hover:border-[#f97316] hover:bg-[#f97316] hover:text-white'
              : 'border-slate-700 text-white hover:border-[#f97316] hover:bg-[#f97316]'
              }`}
          >
            View More Reviews
            <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Trust Badges */}
        <div className="mt-12 lg:mt-16">
          <div className={`mx-auto max-w-4xl rounded-2xl border p-6 sm:p-8 ${theme === 'light' ? 'border-neutral-200 bg-neutral-50' : 'border-slate-800 bg-slate-900/50'}`}>
            <div className="grid grid-cols-2 gap-6 text-center sm:grid-cols-4">
              <div>
                <p className="text-3xl font-bold text-[#f97316] sm:text-4xl">5.0</p>
                <p className={`mt-1 text-sm ${theme === 'light' ? 'text-slate-600' : 'text-slate-400'}`}>
                  Average Rating
                </p>
              </div>
              <div>
                <p className="text-3xl font-bold text-[#f97316] sm:text-4xl">500+</p>
                <p className={`mt-1 text-sm ${theme === 'light' ? 'text-slate-600' : 'text-slate-400'}`}>
                  Happy Clients
                </p>
              </div>
              <div>
                <p className="text-3xl font-bold text-[#f97316] sm:text-4xl">100%</p>
                <p className={`mt-1 text-sm ${theme === 'light' ? 'text-slate-600' : 'text-slate-400'}`}>
                  Satisfaction
                </p>
              </div>
              <div>
                <p className="text-3xl font-bold text-[#f97316] sm:text-4xl">30+</p>
                <p className={`mt-1 text-sm ${theme === 'light' ? 'text-slate-600' : 'text-slate-400'}`}>
                  Years Experience
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
