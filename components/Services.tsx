"use client";
import { useTheme } from '@/context/ThemeContext';
import { ArrowRight, Printer, Shirt, Stamp, Pen, Key, ClipboardList, Package, Lightbulb } from 'lucide-react';
import Link from 'next/link';

const Services = () => {
  const { theme } = useTheme();

  const services = [
    {
      icon: Printer,
      title: 'Offset Printing',
      description: 'High-quality bulk printing for brochures, flyers, business cards, and marketing materials.',
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: Shirt,
      title: 'T-shirt & Cup Printing',
      description: 'Custom screen printing, DTG, and sublimation on apparel, mugs, and promotional items.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Stamp,
      title: 'Stamps',
      description: 'Custom rubber stamps, self-inking stamps, and pre-inked stamps for office and personal use.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Pen,
      title: 'Pens',
      description: 'Branded promotional pens with logo printing — ballpoint, gel, metal, and eco-friendly options.',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: Key,
      title: 'Keychains',
      description: 'Custom acrylic, metal, and PVC keychains with logo engraving and full-color printing.',
      color: 'from-yellow-500 to-orange-500'
    },
    {
      icon: ClipboardList,
      title: 'Office Stationery',
      description: 'Complete office branding: letterheads, envelopes, notepads, folders, and desk accessories.',
      color: 'from-indigo-500 to-blue-500'
    },
    {
      icon: Lightbulb,
      title: '3D Sign Board & Wall Logo',
      description: 'Premium 3D acrylic letters, stainless steel signage, and illuminated wall logos for branding.',
      color: 'from-pink-500 to-rose-500'
    },
    {
      icon: Package,
      title: 'All Gift Items',
      description: 'Personalized corporate gifts, trophies, plaques, diaries, and premium gift sets.',
      color: 'from-teal-500 to-emerald-500'
    }
  ];

  return (
    <section className={`py-16 sm:py-20 lg:py-24 ${theme === 'light' ? 'bg-white' : 'bg-slate-950'}`} id="services">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center">
          <h2 className="text-3xl font-bold sm:text-4xl lg:text-5xl">
            <span className={theme === 'light' ? 'text-slate-900' : 'text-white'}>
              Our{' '}
            </span>
            <span className="text-[#f97316]">Services</span>
          </h2>
          <p className={`mx-auto mt-4 max-w-2xl text-base sm:text-lg ${theme === 'light' ? 'text-slate-600' : 'text-slate-300'}`}>
            Comprehensive printing and branding solutions for businesses and individuals
          </p>
        </div>

        {/* Services Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:mt-16">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className={`group relative overflow-hidden rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl sm:p-8 ${theme === 'light'
                  ? 'border-neutral-200 bg-white hover:border-[#f97316]/30 hover:shadow-orange-500/10'
                  : 'border-slate-800 bg-slate-900 hover:border-[#f97316]/30 hover:shadow-orange-500/20'
                  }`}
              >
                {/* Gradient Background Effect */}
                <div
                  className={`absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-to-br ${service.color} opacity-0 blur-3xl transition-opacity duration-300 group-hover:opacity-20`}
                />

                {/* Icon Container */}
                <div className="relative mb-6">
                  <div className="inline-flex h-16 w-16 items-center justify-center rounded-xl bg-[#f97316]/10 transition-all duration-300 group-hover:scale-110 group-hover:bg-[#f97316]/20">
                    <Icon className="h-8 w-8 text-[#f97316]" />
                  </div>
                </div>

                {/* Content */}
                <div className="relative">
                  <h3 className={`text-xl font-bold sm:text-2xl ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>
                    {service.title}
                  </h3>
                  <p className={`mt-3 text-sm leading-relaxed sm:text-base ${theme === 'light' ? 'text-slate-600' : 'text-slate-400'}`}>
                    {service.description}
                  </p>

                  {/* Learn More Link */}
                  <Link href="#contact" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#f97316] transition-all duration-300 hover:gap-3 sm:text-base cursor-pointer">
                    Learn More
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>

                {/* Hover Border Effect */}
                <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-[#f97316] to-[#ea580c] transition-all duration-300 group-hover:w-full" />
              </div>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="mt-12 text-center lg:mt-16">
          <p className={`text-base sm:text-lg ${theme === 'light' ? 'text-slate-600' : 'text-slate-300'}`}>
            Need a custom solution?{' '}
            <Link href="#contact" className="font-semibold text-[#f97316] underline decoration-2 underline-offset-4 transition-colors hover:text-[#ea580c] cursor-pointer">
              Contact us today
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Services;
