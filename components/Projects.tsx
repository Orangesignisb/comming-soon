"use client"
import { ArrowRight, ExternalLink } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import Link from 'next/link';

const Projects = () => {
  const { theme } = useTheme();

  const projects = [
    {
      title: 'Premium LED Storefront',
      category: 'LED Signage',
      description: 'Stunning 3D LED channel letters with halo lighting effect for a luxury retail brand.',
      image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80',
      tags: ['LED', 'Storefront', '3D Letters']
    },
    {
      title: 'Corporate Building Signage',
      category: 'Large Format',
      description: 'Massive illuminated pylon sign with digital display for corporate headquarters.',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
      tags: ['Pylon', 'Digital', 'Corporate']
    },
    {
      title: 'Restaurant Branding',
      category: 'Complete Solution',
      description: 'Full branding package including signage, menu boards, and interior graphics.',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80',
      tags: ['Branding', 'Interior', 'Menu Boards']
    },
    {
      title: 'Shopping Mall Campaign',
      category: 'Panaflex Printing',
      description: 'Large-scale panaflex banners and promotional materials for seasonal campaign.',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80',
      tags: ['Panaflex', 'Campaign', 'Promotional']
    },
    {
      title: 'Fleet Vehicle Wraps',
      category: 'Vehicle Branding',
      description: 'Professional vehicle wraps transforming delivery fleet into mobile advertisements.',
      image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800&q=80',
      tags: ['Vehicle Wrap', 'Fleet', 'Mobile Ads']
    },
    {
      title: 'Exhibition Booth Design',
      category: 'Trade Show',
      description: 'Eye-catching exhibition booth with backlit graphics and interactive displays.',
      image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&q=80',
      tags: ['Exhibition', 'Backlit', 'Interactive']
    }
  ];

  return (
    <section className={`py-16 sm:py-20 lg:py-24 ${theme === 'light' ? 'bg-neutral-50' : 'bg-slate-900'}`} id="projects">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center">
          <h2 className="text-3xl font-bold sm:text-4xl lg:text-5xl">
            <span className={theme === 'light' ? 'text-slate-900' : 'text-white'}>
              Our{' '}
            </span>
            <span className="text-[#f97316]">Projects</span>
          </h2>
          <p className={`mx-auto mt-4 max-w-2xl text-base sm:text-lg ${theme === 'light' ? 'text-slate-600' : 'text-slate-300'}`}>
            Showcasing excellence in every project we deliver
          </p>
        </div>

        {/* Projects Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:mt-16">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl shadow-lg transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
            >
              {/* Image Container */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-90" />
              </div>

              {/* Content Overlay */}
              <div className="absolute inset-0 flex flex-col justify-end p-6">
                {/* Category Badge */}
                <div className="mb-3 w-fit">
                  <span className="inline-flex items-center rounded-full bg-[#f97316] px-3 py-1 text-xs font-semibold text-white">
                    {project.category}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-white transition-transform duration-300 group-hover:translate-y-0 sm:text-2xl">
                  {project.title}
                </h3>

                {/* Description - Hidden by default, shows on hover */}
                <p className="mt-2 max-h-0 overflow-hidden text-sm text-white/90 opacity-0 transition-all duration-500 group-hover:max-h-20 group-hover:opacity-100 sm:text-base">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="mt-3 flex flex-wrap gap-2 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="rounded-md bg-white/20 px-2 py-1 text-xs text-white backdrop-blur-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* View Project Link */}
                <button className="mt-4 flex w-fit items-center gap-2 text-sm font-semibold text-white opacity-0 transition-all duration-500 hover:gap-3 group-hover:opacity-100">
                  View Project
                  <ExternalLink className="h-4 w-4" />
                </button>
              </div>

              {/* Top Right Indicator */}
              <div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/20 opacity-0 backdrop-blur-sm transition-all duration-500 group-hover:opacity-100">
                <ArrowRight className="h-5 w-5 text-white" />
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="mt-12 text-center lg:mt-16">
          <Link href="/projects" className="group inline-flex items-center gap-2 rounded-lg bg-[#f97316] px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-orange-500/30 transition-all duration-300 hover:bg-[#ea580c] hover:shadow-xl hover:shadow-orange-500/40 cursor-pointer">
            View All Projects
            <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Projects;
