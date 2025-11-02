"use client";

import { createProject, deleteProject, getAllProjects, updateProject } from '@/app/actions';
import { useTheme } from '@/context/ThemeContext';
import {
  BarChart3,
  Edit,
  FolderOpen,
  Loader2,
  Plus,
  Trash2,
  Upload,
  Users,
  X
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import React, { useCallback, useEffect, useState } from 'react';

// === Types ===
interface Project {
  id: string; // MongoDB _id is string
  name: string;
  description: string;
  image: string;
  fileId?: string;
  createdAt: string;
}

interface ProjectFormData {
  title: string;
  description: string;
  imageFile: File | null;
}

interface Stat {
  icon: React.ElementType;
  label: string;
  value: string | number;
  color: string;
}

type ModalMode = 'create' | 'edit' | null;

const getCookie = (name: string): string | null => {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop()?.split(';').shift() || null;
  return null;
};

// === Skeleton Loader Component ===
const ProjectSkeleton = () => (
  <div className="animate-pulse rounded-2xl border border-neutral-200 bg-white dark:border-slate-800 dark:bg-slate-900 shadow-md overflow-hidden">
    <div className="aspect-[4/3] bg-gray-300 dark:bg-slate-700" />
    <div className="p-4 space-y-3">
      <div className="h-5 bg-gray-300 dark:bg-slate-700 rounded w-3/4" />
      <div className="h-4 bg-gray-300 dark:bg-slate-700 rounded w-full" />
      <div className="h-4 bg-gray-300 dark:bg-slate-700 rounded w-5/6" />
      <div className="flex gap-2 mt-4">
        <div className="h-9 bg-gray-300 dark:bg-slate-700 rounded-lg flex-1" />
        <div className="h-9 bg-red-300 dark:bg-red-900 rounded-lg flex-1" />
      </div>
    </div>
  </div>
);

const StatsSkeleton = () => (
  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
    {[1, 2, 3].map((i) => (
      <div
        key={i}
        className="animate-pulse rounded-2xl border p-6 bg-white dark:bg-slate-900 border-neutral-200 dark:border-slate-800"
      >
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 bg-gray-300 dark:bg-slate-700 rounded-xl" />
          <div>
            <div className="h-4 bg-gray-300 dark:bg-slate-700 rounded w-20 mb-2" />
            <div className="h-7 bg-gray-300 dark:bg-slate-700 rounded w-16" />
          </div>
        </div>
      </div>
    ))}
  </div>
);

const AdminDashboard: React.FC = () => {
  const { theme } = useTheme();
  const [projects, setProjects] = useState<Project[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [modalMode, setModalMode] = useState<ModalMode>(null);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const router = useRouter()

  // Form state
  const [formData, setFormData] = useState<ProjectFormData>({
    title: '',
    description: '',
    imageFile: null,
  });
  const [imagePreview, setImagePreview] = useState<string>('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const isLoggedIn = getCookie('admin_logged_in') === 'true';

    if (!isLoggedIn) {
      router.replace('/admin-login');
      return;
    }

    // Optional: Check expiration manually (since `expires` is set, browser handles it)
    // But we can add extra safety
    const cookieStr = document.cookie;
    const match = cookieStr.match(/admin_logged_in=true; expires=([^;]+)/);
    if (match) {
      const expiry = new Date(match[1]);
      if (expiry < new Date()) {
        document.cookie = 'admin_logged_in=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
        router.replace('/admin-login');
        return;
      }
    }

    // Proceed to load data
    fetchProjects();
  }, [router]);

  // Fetch projects
  const fetchProjects = async () => {
    setLoading(true);
    try {
      const res = await getAllProjects();
      setProjects(res?.data || []);
    } catch (error) {
      console.error("Failed to fetch projects:", error);
      alert("Failed to load projects");
    } finally {
      setLoading(false);
    }
  };

  // Reset form when modal opens
  const openModal = useCallback((mode: ModalMode, project?: Project) => {
    setModalMode(mode);
    if (mode === 'edit' && project) {
      setEditingProject(project);
      setFormData({
        title: project.name,
        description: project.description,
        imageFile: null,
      });
      setImagePreview(project.image);
    } else {
      setEditingProject(null);
      setFormData({ title: '', description: '', imageFile: null });
      setImagePreview('');
    }
  }, []);

  const closeModal = () => {
    setModalMode(null);
    setEditingProject(null);
    setFormData({ title: '', description: '', imageFile: null });
    setImagePreview('');
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData((prev) => ({ ...prev, imageFile: file }));
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const toBase64 = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title || !formData.description) {
      alert('Title and description are required');
      return;
    }

    if (!formData.imageFile && !imagePreview) {
      alert('Please upload an image');
      return;
    }

    setSubmitting(true);

    try {
      let imageBase64 = imagePreview;
      if (formData.imageFile) {
        imageBase64 = await toBase64(formData.imageFile);
      }

      const payload = {
        title: formData.title,
        description: formData.description,
        imageFile: imageBase64,
      };

      let res;
      if (modalMode === 'create') {
        res = await createProject(payload);
      } else if (modalMode === 'edit' && editingProject) {
        res = await updateProject(editingProject.id, payload);
      }

      if (!res?.success) throw new Error(res?.message || 'Operation failed');

      // Optimistically update UI
      if (modalMode === 'create' && res.data) {
        setProjects((prev) => [res.data, ...(prev || [])]);
      } else if (modalMode === 'edit' && res.data) {
        setProjects((prev) =>
          (prev || []).map((p) => (p.id === res.data.id ? res.data : p))
        );
      }

      closeModal();
      alert(modalMode === 'create' ? 'Project created!' : 'Project updated!');
    } catch (error: any) {
      console.error(error);
      alert(error.message || 'Something went wrong');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this project?')) return;

    try {
      const res = await deleteProject(id);
      if (!res.success) throw new Error(res.message);

      setProjects((prev) => (prev || []).filter((p) => p.id !== id));
      alert('Project deleted!');
    } catch (error: any) {
      alert(error.message || 'Failed to delete');
    }
  };

  const stats: Stat[] = [
    {
      icon: FolderOpen,
      label: 'Total Projects',
      value: projects?.length ?? 0,
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Users,
      label: 'Total Clients',
      value: '5000+',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: BarChart3,
      label: 'Success Rate',
      value: '100%',
      color: 'from-green-500 to-emerald-500',
    },
  ];

  return (
    <div className={`min-h-screen ${theme === 'light' ? 'bg-neutral-50' : 'bg-slate-900'}`}>
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Stats Section */}
        {loading ? (
          <StatsSkeleton />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className={`rounded-2xl border p-6 ${theme === 'light'
                    ? 'border-neutral-200 bg-white shadow-md'
                    : 'border-slate-800 bg-slate-900 shadow-lg'
                    }`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${stat.color}`}
                    >
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p
                        className={`text-sm font-medium ${theme === 'light' ? 'text-slate-600' : 'text-slate-400'
                          }`}
                      >
                        {stat.label}
                      </p>
                      <p
                        className={`text-2xl font-bold ${theme === 'light' ? 'text-slate-900' : 'text-white'
                          }`}
                      >
                        {stat.value}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Create Project Button */}
        <div className="mt-8">
          <button
            onClick={() => openModal('create')}
            className="flex items-center gap-2 rounded-lg bg-[#f97316] px-6 py-3 text-base font-semibold text-white shadow-lg shadow-orange-500/30 transition-all duration-300 hover:bg-[#ea580c] cursor-pointer"
          >
            <Plus className="h-5 w-5" />
            Create New Project
          </button>
        </div>

        {/* Projects List */}
        <div className="mt-8">
          <h2
            className={`mb-6 text-2xl font-bold ${theme === 'light' ? 'text-slate-900' : 'text-white'
              }`}
          >
            All Projects ({projects?.length ?? 0})
          </h2>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {loading ? (
              <>
                <ProjectSkeleton />
                <ProjectSkeleton />
                <ProjectSkeleton />
              </>
            ) : projects && projects.length > 0 ? (
              projects.map((project) => (
                <div
                  key={project.id}
                  className={`rounded-2xl border overflow-hidden ${theme === 'light'
                    ? 'border-neutral-200 bg-white shadow-md'
                    : 'border-slate-800 bg-slate-900 shadow-lg'
                    }`}
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <h3
                      className={`text-lg font-bold ${theme === 'light' ? 'text-slate-900' : 'text-white'
                        }`}
                    >
                      {project.name}
                    </h3>
                    <p
                      className={`mt-2 text-sm ${theme === 'light' ? 'text-slate-600' : 'text-slate-400'
                        }`}
                    >
                      {project.description}
                    </p>
                    <p
                      className={`mt-2 text-xs ${theme === 'light' ? 'text-slate-500' : 'text-slate-500'
                        }`}
                    >
                      Created: {new Date(project.createdAt).toLocaleDateString()}
                    </p>
                    <div className="mt-4 flex gap-2">
                      <button
                        onClick={() => openModal('edit', project)}
                        className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer"
                      >
                        <Edit className="h-4 w-4" />
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(project.id)}
                        className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-red-500 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-red-600 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full py-20 text-center">
                <FolderOpen
                  className={`mx-auto h-16 w-16 ${theme === 'light' ? 'text-slate-300' : 'text-slate-700'
                    }`}
                />
                <p
                  className={`mt-4 text-lg ${theme === 'light' ? 'text-slate-600' : 'text-slate-400'
                    }`}
                >
                  No projects yet. Create your first project!
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modal (Create & Edit) */}
      {modalMode && (
        <>
          <div
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
            onClick={closeModal}
          />
          <div className="fixed left-1/2 top-1/2 z-50 w-full max-w-2xl -translate-x-1/2 -translate-y-1/2 px-4">
            <div
              className={`rounded-2xl border p-6 shadow-2xl ${theme === 'light'
                ? 'border-neutral-200 bg-white'
                : 'border-slate-800 bg-slate-900'
                }`}
            >
              <div className="flex items-center justify-between mb-6">
                <h3
                  className={`text-2xl font-bold ${theme === 'light' ? 'text-slate-900' : 'text-white'
                    }`}
                >
                  {modalMode === 'create' ? 'Create New Project' : 'Edit Project'}
                </h3>
                <button
                  onClick={closeModal}
                  className={`cursor-pointer flex h-10 w-10 items-center justify-center rounded-lg transition-colors ${theme === 'light'
                    ? 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    }`}
                  aria-label="Close modal"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label
                    className={`mb-2 block text-sm font-medium ${theme === 'light' ? 'text-slate-700' : 'text-slate-300'
                      }`}
                  >
                    Project Title *
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    placeholder="Enter project title"
                    required
                    className={`w-full rounded-lg border px-4 py-3 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#f97316] ${theme === 'light'
                      ? 'border-neutral-300 bg-white text-slate-900'
                      : 'border-slate-700 bg-slate-800 text-white'
                      }`}
                  />
                </div>

                <div>
                  <label
                    className={`mb-2 block text-sm font-medium ${theme === 'light' ? 'text-slate-700' : 'text-slate-300'
                      }`}
                  >
                    Description *
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    rows={4}
                    placeholder="Enter project description"
                    required
                    className={`w-full resize-none rounded-lg border px-4 py-3 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#f97316] ${theme === 'light'
                      ? 'border-neutral-300 bg-white text-slate-900'
                      : 'border-slate-700 bg-slate-800 text-white'
                      }`}
                  />
                </div>

                <div>
                  <label
                    className={`mb-2 block text-sm font-medium ${theme === 'light' ? 'text-slate-700' : 'text-slate-300'
                      }`}
                  >
                    Project Image *
                  </label>
                  <div
                    className={`rounded-lg border-2 border-dashed p-6 text-center ${theme === 'light' ? 'border-neutral-300' : 'border-slate-700'
                      }`}
                  >
                    {imagePreview ? (
                      <div className="relative">
                        <img
                          src={imagePreview}
                          alt="Preview"
                          className="mx-auto max-h-48 rounded-lg object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            setImagePreview('');
                            setFormData((prev) => ({ ...prev, imageFile: null }));
                          }}
                          className="mt-4 text-sm text-red-500 hover:text-red-600 cursor-pointer"
                        >
                          Remove Image
                        </button>
                      </div>
                    ) : (
                      <>
                        <Upload
                          className={`mx-auto h-12 w-12 ${theme === 'light' ? 'text-slate-400' : 'text-slate-600'
                            }`}
                        />
                        <p
                          className={`mt-2 text-sm ${theme === 'light' ? 'text-slate-600' : 'text-slate-400'
                            }`}
                        >
                          Click to upload or drag and drop
                        </p>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageChange}
                          required={modalMode === 'create'}
                          className="mt-4 block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[#f97316] file:text-white hover:file:bg-[#ea580c]"
                        />
                      </>
                    )}
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={closeModal}
                    disabled={submitting}
                    className={`cursor-pointer flex-1 rounded-lg border px-6 py-3 text-base font-semibold transition-colors disabled:opacity-50 ${theme === 'light'
                      ? 'border-slate-300 text-slate-700 hover:bg-slate-100'
                      : 'border-slate-700 text-slate-300 hover:bg-slate-800'
                      }`}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex-1 rounded-lg bg-[#f97316] px-6 py-3 text-base font-semibold text-white shadow-lg shadow-orange-500/30 transition-all hover:bg-[#ea580c] disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        {modalMode === 'create' ? 'Creating...' : 'Updating...'}
                      </>
                    ) : (
                      <>{modalMode === 'create' ? 'Create Project' : 'Update Project'}</>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default AdminDashboard;
