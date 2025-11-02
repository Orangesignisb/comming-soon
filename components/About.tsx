"use client"
import { useTheme } from '@/context/ThemeContext';
import { Award, Clock, MapPin, Target, Users } from 'lucide-react';

const About = () => {
  const { theme } = useTheme()

  const stats = [
    {
      icon: Award,
      number: '30+',
      label: 'Years of Excellence',
      description: 'Decades of industry leadership'
    },
    {
      icon: Target,
      number: '500+',
      label: 'Projects Delivered',
      description: 'Successfully completed'
    },
    {
      icon: Users,
      number: '5K+',
      label: 'Happy Clients',
      description: 'Trusted partnerships'
    }
  ];

  return (
    <section className={`${theme === 'light' ? 'bg-neutral-50' : 'bg-slate-900'} py-16 sm:py-20 lg:py-24`} id="about">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center">
          <h2 className="text-3xl font-bold sm:text-4xl lg:text-5xl">
            <span className={theme === 'light' ? 'text-slate-900' : 'text-white'}>
              About{' '}
            </span>
            <span className="text-[#f97316]">Orange Sign</span>
          </h2>
          <p className={`mx-auto mt-4 max-w-2xl text-base sm:text-lg ${theme === 'light' ? 'text-slate-600' : 'text-slate-300'}`}>
            A premium printing and signage studio delivering excellence since 1998
          </p>
        </div>

        {/* Stats Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:mt-16">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className={`group rounded-2xl border p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-8 ${theme === 'light'
                  ? 'border-neutral-200 bg-white hover:border-[#f97316]/50 hover:shadow-orange-500/10'
                  : 'border-slate-700 bg-slate-800 hover:border-[#f97316]/50 hover:shadow-orange-500/20'
                  }`}
              >
                {/* Icon */}
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#f97316]/10 transition-transform duration-300 group-hover:scale-110">
                  <Icon className="h-8 w-8 text-[#f97316]" />
                </div>

                {/* Number */}
                <h3 className={`mt-6 text-4xl font-bold sm:text-5xl ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>
                  {stat.number}
                </h3>

                {/* Label */}
                <p className={`mt-2 text-base font-semibold sm:text-lg ${theme === 'light' ? 'text-slate-700' : 'text-slate-200'}`}>
                  {stat.label}
                </p>

                {/* Description */}
                <p className={`mt-1 text-sm ${theme === 'light' ? 'text-slate-500' : 'text-slate-400'}`}>
                  {stat.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Story Section */}
        <div
          className={`mt-12 overflow-hidden rounded-2xl border transition-all duration-300 lg:mt-16 ${theme === 'light'
            ? 'border-neutral-200 bg-white shadow-lg'
            : 'border-slate-700 bg-slate-800 shadow-xl shadow-black/20'
            }`}
        >
          <div className="p-8 sm:p-10 lg:p-12">
            {/* Story Header */}
            <div className="text-center">
              <h3 className={`text-2xl font-bold sm:text-3xl ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>
                Our Story
              </h3>
              <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-[#f97316] to-[#ea580c]" />
            </div>

            {/* Story Content */}
            <div className="mt-8 space-y-4 text-center">
              <p className={`mx-auto max-w-4xl text-base leading-relaxed sm:text-lg ${theme === 'light' ? 'text-slate-600' : 'text-slate-300'}`}>
                Orange Sign has been at the forefront of the printing and signage industry for over three decades. We specialize in premium panaflex printing, LED signage, and large-format advertising solutions that help businesses stand out and make lasting impressions.
              </p>
              <p className={`mx-auto max-w-4xl text-base leading-relaxed sm:text-lg ${theme === 'light' ? 'text-slate-600' : 'text-slate-300'}`}>
                Our commitment to quality and innovation has made us the trusted partner for thousands of businesses across Islamabad and Rawalpindi. From small startups to large enterprises, we deliver visual solutions that transform brands into unforgettable experiences.
              </p>
            </div>

            {/* Info Cards */}
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:mt-12">
              {/* Coverage Card */}
              <div
                className={`group rounded-xl border p-6 transition-all duration-300 hover:shadow-lg ${theme === 'light'
                  ? 'border-neutral-200 bg-neutral-50 hover:border-[#f97316]/30'
                  : 'border-slate-700 bg-slate-900/50 hover:border-[#f97316]/30'
                  }`}
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#f97316]/10">
                    <MapPin className="h-6 w-6 text-[#f97316]" />
                  </div>
                  <div className="flex-1">
                    <h4 className={`text-lg font-semibold sm:text-xl ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>
                      Coverage Area
                    </h4>
                    <p className={`mt-2 text-sm sm:text-base ${theme === 'light' ? 'text-slate-600' : 'text-slate-300'}`}>
                      Nationwide printing solutions across Islamabad and Rawalpindi
                    </p>
                  </div>
                </div>
              </div>

              {/* Working Hours Card */}
              <div
                className={`group rounded-xl border p-6 transition-all duration-300 hover:shadow-lg ${theme === 'light'
                  ? 'border-neutral-200 bg-neutral-50 hover:border-[#f97316]/30'
                  : 'border-slate-700 bg-slate-900/50 hover:border-[#f97316]/30'
                  }`}
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#f97316]/10">
                    <Clock className="h-6 w-6 text-[#f97316]" />
                  </div>
                  <div className="flex-1">
                    <h4 className={`text-lg font-semibold sm:text-xl ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>
                      Working Hours
                    </h4>
                    <p className={`mt-2 text-sm sm:text-base ${theme === 'light' ? 'text-slate-600' : 'text-slate-300'}`}>
                      Monday - Saturday, 9:00 AM - 8:00 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
