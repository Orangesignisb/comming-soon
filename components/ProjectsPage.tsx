"use client"
import React from 'react';
import { Calendar, MapPin, Tag, Eye } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

const ProjectsPage = () => {
  const { theme } = useTheme();
  const [activeFilter, setActiveFilter] = React.useState('All');


  const categories = ['All', 'LED Signage', 'Panaflex', 'Large Format', 'Shop Signage', 'Vehicle Branding', 'Digital Print'];

  const projects = [
    {
      id: 1,
      title: 'Premium LED Storefront',
      category: 'LED Signage',
      location: 'Islamabad',
      date: 'October 2024',
      image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80',
      description: 'Stunning 3D LED channel letters with halo lighting effect for luxury retail brand.'
    },
    {
      id: 2,
      title: 'Corporate Headquarters Sign',
      category: 'Large Format',
      location: 'Rawalpindi',
      date: 'September 2024',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
      description: 'Massive illuminated pylon sign with digital display for corporate campus.'
    },
    {
      id: 3,
      title: 'Restaurant Complete Branding',
      category: 'Shop Signage',
      location: 'Islamabad',
      date: 'August 2024',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80',
      description: 'Full branding package including signage, menu boards, and interior graphics.'
    },
    {
      id: 4,
      title: 'Shopping Mall Campaign',
      category: 'Panaflex',
      location: 'Lahore',
      date: 'July 2024',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80',
      description: 'Large-scale panaflex banners for seasonal promotional campaign.'
    },
    {
      id: 5,
      title: 'Delivery Fleet Branding',
      category: 'Vehicle Branding',
      location: 'Karachi',
      date: 'June 2024',
      image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800&q=80',
      description: 'Professional vehicle wraps for 20+ delivery vehicles.'
    },
    {
      id: 6,
      title: 'Exhibition Booth Design',
      category: 'Digital Print',
      location: 'Islamabad',
      date: 'May 2024',
      image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&q=80',
      description: 'Trade show booth with backlit graphics and standees.'
    },
    {
      id: 7,
      title: 'Hotel LED Facade',
      category: 'LED Signage',
      location: 'Islamabad',
      date: 'April 2024',
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80',
      description: 'Elegant LED facade signage for 5-star hotel entrance.'
    },
    {
      id: 8,
      title: 'Mega Billboard Campaign',
      category: 'Large Format',
      location: 'Lahore',
      date: 'March 2024',
      image: 'https://images.unsplash.com/photo-1488998427799-e3362cec87c3?w=800&q=80',
      description: 'High-impact billboard installation on main highway.'
    },
    {
      id: 9,
      title: 'Cafe Interior Graphics',
      category: 'Digital Print',
      location: 'Islamabad',
      date: 'February 2024',
      image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80',
      description: 'Wall murals and menu boards for trendy coffee shop.'
    },
    {
      id: 10,
      title: 'Pharmacy Chain Signage',
      category: 'Shop Signage',
      location: 'Rawalpindi',
      date: 'January 2024',
      image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80',
      description: 'Illuminated fascia boards for 5 pharmacy locations.'
    },
    {
      id: 11,
      title: 'Real Estate Banners',
      category: 'Panaflex',
      location: 'Islamabad',
      date: 'December 2023',
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80',
      description: 'Weather-resistant panaflex banners for property marketing.'
    },
    {
      id: 12,
      title: 'Taxi Fleet Graphics',
      category: 'Vehicle Branding',
      location: 'Karachi',
      date: 'November 2023',
      image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800&q=80',
      description: 'Full vehicle wraps for ride-sharing service fleet.'
    }
  ];

  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter(project => project.category === activeFilter);

  return (
    <div className={`min-h-screen ${theme === 'light' ? 'bg-neutral-50' : 'bg-slate-900'}`}>
      {/* Hero Section */}
      <div className={`${theme === 'light' ? 'bg-white' : 'bg-slate-950'} border-b ${theme === 'light' ? 'border-neutral-200' : 'border-slate-800'}`}>
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold sm:text-5xl lg:text-6xl">
              <span className={theme === 'light' ? 'text-slate-900' : 'text-white'}>
                Our{' '}
              </span>
              <span className="text-[#f97316]">Projects</span>
            </h1>
            <p className={`mx-auto mt-4 max-w-2xl text-base sm:text-lg ${theme === 'light' ? 'text-slate-600' : 'text-slate-300'}`}>
              {"Explore our portfolio of successful projects across Pakistan. From LED signage to vehicle branding, we've transformed hundreds of brands."}
            </p>
            <div className="mt-6 flex items-center justify-center gap-8">
              <div className="text-center">
                <p className="text-3xl font-bold text-[#f97316]">{projects.length}+</p>
                <p className={`text-sm ${theme === 'light' ? 'text-slate-600' : 'text-slate-400'}`}>Projects Completed</p>
              </div>
              <div className={`h-12 w-px ${theme === 'light' ? 'bg-slate-300' : 'bg-slate-700'}`} />
              <div className="text-center">
                <p className="text-3xl font-bold text-[#f97316]">5K+</p>
                <p className={`text-sm ${theme === 'light' ? 'text-slate-600' : 'text-slate-400'}`}>Happy Clients</p>
              </div>
              <div className={`h-12 w-px ${theme === 'light' ? 'bg-slate-300' : 'bg-slate-700'}`} />
              <div className="text-center">
                <p className="text-3xl font-bold text-[#f97316]">30+</p>
                <p className={`text-sm ${theme === 'light' ? 'text-slate-600' : 'text-slate-400'}`}>Years Experience</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Section */}
      <div className={`sticky top-0 z-10 ${theme === 'light' ? 'bg-white shadow-md' : 'bg-slate-950 shadow-xl shadow-black/20'} border-b ${theme === 'light' ? 'border-neutral-200' : 'border-slate-800'}`}>
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium transition-all duration-300 cursor-pointer ${activeFilter === category
                  ? 'bg-[#f97316] text-white shadow-lg shadow-orange-500/30'
                  : theme === 'light'
                    ? 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className={`group relative overflow-hidden rounded-2xl ${theme === 'light'
                ? 'bg-white shadow-md hover:shadow-xl'
                : 'bg-slate-800 shadow-lg hover:shadow-2xl'
                } transition-all duration-300 hover:-translate-y-1 cursor-pointer`}
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* Category Badge */}
                <div className="absolute left-4 top-4">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#f97316] px-3 py-1 text-xs font-semibold text-white shadow-lg">
                    <Tag className="h-3 w-3" />
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className={`text-xl font-bold ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>
                  {project.title}
                </h3>
                <p className={`mt-2 text-sm ${theme === 'light' ? 'text-slate-600' : 'text-slate-400'}`}>
                  {project.description}
                </p>

                {/* Meta Info */}
                <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
                  <div className={`flex items-center gap-1 ${theme === 'light' ? 'text-slate-600' : 'text-slate-400'}`}>
                    <MapPin className="h-4 w-4 text-[#f97316]" />
                    {project.location}
                  </div>
                  <div className={`flex items-center gap-1 ${theme === 'light' ? 'text-slate-600' : 'text-slate-400'}`}>
                    <Calendar className="h-4 w-4 text-[#f97316]" />
                    {project.date}
                  </div>
                </div>
              </div>

              {/* Hover Border Effect */}
              <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-[#f97316] to-[#ea580c] transition-all duration-300 group-hover:w-full" />
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="py-20 text-center">
            <p className={`text-lg ${theme === 'light' ? 'text-slate-600' : 'text-slate-400'}`}>
              No projects found in this category.
            </p>
          </div>
        )}
      </div>

      {/* CTA Section */}
      <div className={`border-t ${theme === 'light' ? 'border-neutral-200 bg-white' : 'border-slate-800 bg-slate-950'}`}>
        <div className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 lg:px-8">
          <h2 className={`text-3xl font-bold sm:text-4xl ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>
            Ready to Start Your Project?
          </h2>
          <p className={`mx-auto mt-4 max-w-2xl text-base sm:text-lg ${theme === 'light' ? 'text-slate-600' : 'text-slate-300'}`}>
            {"Let's create something amazing together. Contact us today for a free consultation."}
          </p>
          <button className="mt-8 rounded-lg bg-[#f97316] px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-orange-500/30 transition-all duration-300 hover:bg-[#ea580c] hover:shadow-xl hover:shadow-orange-500/40 cursor-pointer">
            Contact Us
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectsPage;
