import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const Hero = () => {
  return (
    <section className="relative h-[90vh] min-h-[600px] w-full overflow-hidden" id="#">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <Image
          width={1920}
          height={1080}
          src="/hero-bg.png"
          alt="Hero Background"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/70" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 flex h-full items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          {/* Main Heading */}
          <div className="space-y-3 sm:space-y-4">
            <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
              We Transform Brands Into
            </h1>
            <h2 className="text-4xl font-bold leading-tight text-[#f97316] sm:text-5xl md:text-6xl lg:text-7xl">
              Visual Experiences
            </h2>
          </div>

          {/* Subtitle */}
          <p className="mx-auto mt-6 max-w-2xl text-base text-gray-200 sm:text-lg md:text-xl lg:mt-8">
            Premium panaflex printing, LED signage, and large-format advertising
            solutions that elevate your brand presence
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row lg:mt-10">
            <Link href="#contact" className="group flex w-full items-center justify-center gap-2 rounded-lg bg-[#f97316] px-8 py-3.5 text-base font-semibold text-white transition-all duration-300 hover:bg-[#ea580c] hover:shadow-lg hover:shadow-orange-500/30 sm:w-auto cursor-pointer">
              Get Started
              <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link href="https://wa.me/923022360007" target='_blank' className="group flex w-full items-center justify-center gap-2 rounded-lg border-2 border-white bg-white/10 px-8 py-3.5 text-base font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:bg-white hover:text-slate-900 sm:w-auto cursor-pointer">
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WhatsApp Us
            </Link>
          </div>

          {/* Stats Section */}
          <div className="mt-12 flex flex-col items-center justify-center gap-6 sm:flex-row sm:gap-8 lg:mt-16 lg:gap-12">
            <div className="flex items-center gap-6 sm:gap-8 lg:gap-12">
              <div className="text-center">
                <h3 className="text-3xl font-bold text-[#f97316] sm:text-4xl lg:text-5xl">
                  15+
                </h3>
                <p className="mt-1 text-sm font-medium text-gray-300 sm:text-base">
                  Years Experience
                </p>
              </div>

              <div className="h-12 w-px bg-white/30 sm:h-16" />

              <div className="text-center">
                <h3 className="text-3xl font-bold text-[#f97316] sm:text-4xl lg:text-5xl">
                  500+
                </h3>
                <p className="mt-1 text-sm font-medium text-gray-300 sm:text-base">
                  Projects Done
                </p>
              </div>

              <div className="h-12 w-px bg-white/30 sm:h-16" />

              <div className="text-center">
                <h3 className="text-3xl font-bold text-[#f97316] sm:text-4xl lg:text-5xl">
                  5K+
                </h3>
                <p className="mt-1 text-sm font-medium text-gray-300 sm:text-base">
                  Happy Clients
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 animate-bounce md:block">
        <div className="flex h-8 w-5 items-start justify-center rounded-full border-2 border-white/50 p-1">
          <div className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
