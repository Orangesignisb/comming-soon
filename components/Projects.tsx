"use client"
import { ArrowRight, ExternalLink } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { getAllProjects } from '@/app/actions';

interface ProjectData {
  name: string;
  description: string;
  image: string;
}

const Projects = () => {
  const { theme } = useTheme();
  const [projects, setProjects] = useState<ProjectData[]>([]);
  console.log("Projects:", projects);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      setIsLoading(true);
      try {
        const res = await getAllProjects(3);
        if (res.success !== false) {
          setProjects(res.data || []);
        } else {
          setProjects([]);
        }
      } catch (error) {
        console.error('Failed to fetch projects:', error);
        setProjects([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const skeletonImageBg = theme === 'light' ? 'bg-slate-200' : 'bg-slate-800';
  const skeletonTextBg = theme === 'light' ? 'bg-slate-300' : 'bg-slate-600';

  const Skeleton = () => (
    <div className="relative overflow-hidden rounded-2xl shadow-lg">
      {/* Image */}
      <div className="aspect-[4/3] overflow-hidden">
        <div className={`h-full w-full animate-pulse ${skeletonImageBg}`} />
      </div>
      {/* Overlay content */}
      <div className="absolute inset-0 flex flex-col justify-end p-6">
        <div className={`h-9 w-80 rounded-xl animate-pulse ${skeletonTextBg}`} />
        <div className={`mt-3 h-5 w-60 rounded-md animate-pulse ${skeletonTextBg}`} />
      </div>
      {/* Top right indicator skeleton */}
      <div className="absolute right-4 top-4 h-10 w-10 rounded-full bg-white/20 backdrop-blur-sm animate-pulse" />
    </div>
  );

  const loadingSkeletons = Array.from({ length: 6 }).map((_, index) => (
    <Skeleton key={index} />
  ));

  const content = isLoading ? (
    loadingSkeletons
  ) : projects.length === 0 ? (
    <div className="col-span-full flex flex-col items-center justify-center py-12">
      <div className={`text-7xl mb-8 ${theme === 'light' ? 'text-slate-400' : 'text-slate-500'}`}>
        📂
      </div>
      <h3 className={`text-xl sm:text-2xl lg:text-3xl font-bold mb-4 ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>
        No Projects Yet
      </h3>
      <p className={`max-w-md text-sm text-center leading-relaxed ${theme === 'light' ? 'text-slate-600' : 'text-slate-400'}`}>
        {"There are no projects available at the moment. We're working on some exciting ones—check back soon!"}
      </p>
    </div>
  ) : (
    projects.map((project, index) => (
      <div
        key={index}
        className="group relative overflow-hidden rounded-2xl shadow-lg transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl cursor-pointer"
      >
        {/* Image Container */}
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={project.image}
            alt={project.name}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-90" />
        </div>

        {/* Content Overlay */}
        <div className="absolute inset-0 flex flex-col justify-end p-6">
          {/* Title */}
          <h3 className="text-xl font-bold text-white transition-transform duration-300 group-hover:translate-y-0 sm:text-2xl">
            {project.name}
          </h3>

          {/* Description - Hidden by default, shows on hover */}
          <p className="mt-2 max-h-0 overflow-hidden text-sm text-white/90 opacity-0 transition-all duration-500 group-hover:max-h-20 group-hover:opacity-100 sm:text-base">
            {project.description}
          </p>
        </div>

      </div>
    ))
  );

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
          {content}
        </div>

        {/* View All Button - Shown only if not loading and has projects */}
        {!isLoading && projects.length > 0 && (
          <div className="mt-12 text-center lg:mt-16">
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 rounded-lg bg-[#f97316] px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-orange-500/30 transition-all duration-300 hover:bg-[#ea580c] hover:shadow-xl hover:shadow-orange-500/40"
            >
              View All Projects
              <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
