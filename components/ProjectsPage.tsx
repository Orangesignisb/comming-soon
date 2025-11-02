"use client";

import { getAllProjects } from "@/app/actions";
import { useTheme } from "@/context/ThemeContext";
import Link from "next/link";
import { useEffect, useState } from "react";

interface Project {
  id: number;
  name: string;
  createdAt: string;
  image: string;
  description: string;
}

const ProjectsPage = () => {
  const { theme } = useTheme();

  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // -----------------------------------------------------------------
  //  FETCH ALL PROJECTS (no limit)
  // -----------------------------------------------------------------
  useEffect(() => {
    const fetchAll = async () => {
      setIsLoading(true);
      setError(null);
      try {
        // Pass **no argument** → backend returns every record
        const res = await getAllProjects();
        if (res.success !== false && Array.isArray(res.data)) {
          setProjects(res.data);
        } else {
          setProjects([]);
        }
      } catch (err) {
        console.error("Failed to load projects:", err);
        setError("Something went wrong while loading the projects.");
        setProjects([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchAll();
  }, []);

  // -----------------------------------------------------------------
  //  SKELETON CARD (re-used while loading)
  // -----------------------------------------------------------------
  const SkeletonCard = () => {
    const imgBg = theme === "light" ? "bg-slate-200" : "bg-slate-800";
    const txtBg = theme === "light" ? "bg-slate-300" : "bg-slate-600";

    return (
      <div
        className={`group relative overflow-hidden rounded-2xl ${theme === "light"
          ? "bg-white shadow-md"
          : "bg-slate-800 shadow-lg"
          } animate-pulse`}
      >
        {/* Image placeholder */}
        <div className="aspect-[4/3] overflow-hidden">
          <div className={`h-full w-full ${imgBg}`} />
        </div>

        {/* Content placeholder */}
        <div className="p-6">
          <div className={`h-7 w-3/4 rounded ${txtBg} mb-2`} />
          <div className={`h-5 w-full rounded ${txtBg} mb-4`} />
          <div className="flex gap-4">
            <div className={`h-5 w-24 rounded ${txtBg}`} />
            <div className={`h-5 w-20 rounded ${txtBg}`} />
          </div>
        </div>
      </div>
    );
  };

  // -----------------------------------------------------------------
  //  RENDER
  // -----------------------------------------------------------------
  return (
    <div
      className={`min-h-screen ${theme === "light" ? "bg-neutral-50" : "bg-slate-900"
        }`}
    >
      {/* ==================== HERO ==================== */}
      <div
        className={`${theme === "light" ? "bg-white" : "bg-slate-950"
          } border-b ${theme === "light" ? "border-neutral-200" : "border-slate-800"
          }`}
      >
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold sm:text-5xl lg:text-6xl">
              <span className={theme === "light" ? "text-slate-900" : "text-white"}>
                Our{" "}
              </span>
              <span className="text-[#f97316]">Projects</span>
            </h1>
            <p
              className={`mx-auto mt-4 max-w-2xl text-base sm:text-lg ${theme === "light" ? "text-slate-600" : "text-slate-300"
                }`}
            >
              {"Explore every project we've delivered across Pakistan."}
            </p>

            <div className="mt-6 flex items-center justify-center gap-8">
              <div className="text-center">
                <p className="text-3xl font-bold text-[#f97316]">
                  {isLoading ? "…" : projects.length}+
                </p>
                <p
                  className={`text-sm ${theme === "light" ? "text-slate-600" : "text-slate-400"
                    }`}
                >
                  Projects Completed
                </p>
              </div>
              <div
                className={`h-12 w-px ${theme === "light" ? "bg-slate-300" : "bg-slate-700"
                  }`}
              />
              <div className="text-center">
                <p className="text-3xl font-bold text-[#f97316]">5K+</p>
                <p
                  className={`text-sm ${theme === "light" ? "text-slate-600" : "text-slate-400"
                    }`}
                >
                  Happy Clients
                </p>
              </div>
              <div
                className={`h-12 w-px ${theme === "light" ? "bg-slate-300" : "bg-slate-700"
                  }`}
              />
              <div className="text-center">
                <p className="text-3xl font-bold text-[#f97316]">30+</p>
                <p
                  className={`text-sm ${theme === "light" ? "text-slate-600" : "text-slate-400"
                    }`}
                >
                  Years Experience
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ==================== PROJECTS GRID ==================== */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {error && (
          <div className="py-20 text-center">
            <p className="text-lg text-red-600">{error}</p>
          </div>
        )}

        {isLoading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : projects.length === 0 ? (
          <div className="py-20 text-center">
            <p
              className={`text-lg ${theme === "light" ? "text-slate-600" : "text-slate-400"
                }`}
            >
              No projects found at the moment.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <div
                key={project.id}
                className={`group relative overflow-hidden rounded-2xl ${theme === "light"
                  ? "bg-white shadow-md hover:shadow-xl"
                  : "bg-slate-800 shadow-lg hover:shadow-2xl"
                  } transition-all duration-300 hover:-translate-y-1 cursor-pointer`}
              >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                </div>

                {/* Content */}
                <div className="p-6">
                  <h3
                    className={`text-xl font-bold ${theme === "light" ? "text-slate-900" : "text-white"
                      }`}
                  >
                    {project.name}
                  </h3>
                  <p
                    className={`mt-2 text-sm ${theme === "light" ? "text-slate-600" : "text-slate-400"
                      }`}
                  >
                    {project.description}
                  </p>
                </div>

                {/* Hover bottom bar */}
                <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-[#f97316] to-[#ea580c] transition-all duration-300 group-hover:w-full" />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ==================== CTA ==================== */}
      <div
        className={`border-t ${theme === "light"
          ? "border-neutral-200 bg-white"
          : "border-slate-800 bg-slate-950"
          }`}
      >
        <div className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 lg:px-8">
          <h2
            className={`text-3xl font-bold sm:text-4xl ${theme === "light" ? "text-slate-900" : "text-white"
              }`}
          >
            Ready to Start Your Project?
          </h2>
          <p
            className={`mx-auto mt-4 max-w-2xl text-base sm:text-lg ${theme === "light" ? "text-slate-600" : "text-slate-300"
              }`}
          >
            Let’s create something amazing together. Contact us today for a
            free consultation.
          </p>
          <div className="mt-8">
            <Link href="/#contact" className="rounded-lg bg-[#f97316] px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-orange-500/30 transition-all duration-300 hover:bg-[#ea580c] hover:shadow-xl hover:shadow-orange-500/40 cursor-pointer">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectsPage;
