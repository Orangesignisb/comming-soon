"use client";

import React from 'react';
import {
  Plus,
  Trash2,
  Edit,
  BarChart3,
  FolderOpen,
  Users,
  LogOut,
  Upload,
  X
} from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

// Define Project type
interface Project {
  id: number;
  name: string;
  description: string;
  image: string;
  createdAt: string;
}

// Define Stats type
interface Stat {
  icon: React.ElementType;
  label: string;
  value: string | number;
  color: string;
}

const AdminDashboard: React.FC = () => {
  const { theme } = useTheme();
  const [showModal, setShowModal] = React.useState(false);
  const [projects, setProjects] = React.useState<Project[]>([
    {
      id: 1,
      name: 'Premium LED Storefront',
      description: 'Stunning 3D LED channel letters with halo lighting effect for luxury retail brand.',
      image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80',
      createdAt: '2024-10-15'
    },
    {
      id: 2,
      name: 'Corporate Building Signage',
      description: 'Massive illuminated pylon sign with digital display for corporate headquarters.',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
      createdAt: '2024-10-10'
    },
    {
      id: 3,
      name: 'Restaurant Branding',
      description: 'Full branding package including signage, menu boards, and interior graphics.',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80',
      createdAt: '2024-10-05'
    }
  ]);

  // Form state
  const [formData, setFormData] = React.useState({
    name: '',
    description: '',
    image: ''
  });
  const [imagePreview, setImagePreview] = React.useState<string>('');

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setImagePreview(result);
        setFormData(prev => ({ ...prev, image: result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formData.name || !formData.description || !formData.image) {
      alert('Please fill all fields');
      return;
    }

    const newProject: Project = {
      id: Date.now(),
      name: formData.name,
      description: formData.description,
      image: formData.image,
      createdAt: new Date().toISOString().split('T')[0]
    };

    setProjects(prev => [newProject, ...prev]);
    setFormData({ name: '', description: '', image: '' });
    setImagePreview('');
    setShowModal(false);
    alert('Project created successfully!');
  };

  const handleDelete = (id: number) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      setProjects(prev => prev.filter(p => p.id !== id));
      alert('Project deleted successfully!');
    }
  };

  const stats: Stat[] = [
    {
      icon: FolderOpen,
      label: 'Total Projects',
      value: projects.length,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Users,
      label: 'Total Clients',
      value: '5000+',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: BarChart3,
      label: 'Success Rate',
      value: '100%',
      color: 'from-green-500 to-emerald-500'
    }
  ];

  return (
    <div className={`min-h-screen ${theme === 'light' ? 'bg-neutral-50' : 'bg-slate-900'}`}>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Stats Section */}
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
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${stat.color}`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className={`text-sm font-medium ${theme === 'light' ? 'text-slate-600' : 'text-slate-400'}`}>
                      {stat.label}
                    </p>
                    <p className={`text-2xl font-bold ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>
                      {stat.value}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Create Project Section */}
        <div className="mt-8">
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 rounded-lg bg-[#f97316] px-6 py-3 text-base font-semibold text-white shadow-lg shadow-orange-500/30 transition-all duration-300 hover:bg-[#ea580c] cursor-pointer"
          >
            <Plus className="h-5 w-5" />
            Create New Project
          </button>
        </div>

        {/* Projects List */}
        <div className="mt-8">
          <h2 className={`mb-6 text-2xl font-bold ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>
            All Projects ({projects.length})
          </h2>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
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
                  <h3 className={`text-lg font-bold ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>
                    {project.name}
                  </h3>
                  <p className={`mt-2 text-sm ${theme === 'light' ? 'text-slate-600' : 'text-slate-400'}`}>
                    {project.description}
                  </p>
                  <p className={`mt-2 text-xs ${theme === 'light' ? 'text-slate-500' : 'text-slate-500'}`}>
                    Created: {project.createdAt}
                  </p>
                  <div className="mt-4 flex gap-2">
                    <button className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer">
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
            ))}
          </div>

          {projects.length === 0 && (
            <div className="py-20 text-center">
              <FolderOpen className={`mx-auto h-16 w-16 ${theme === 'light' ? 'text-slate-300' : 'text-slate-700'}`} />
              <p className={`mt-4 text-lg ${theme === 'light' ? 'text-slate-600' : 'text-slate-400'}`}>
                No projects yet. Create your first project!
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Create Project Modal */}
      {showModal && (
        <>
          <div
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowModal(false)}
          />
          <div className="fixed left-1/2 top-1/2 z-50 w-full max-w-2xl -translate-x-1/2 -translate-y-1/2 px-4">
            <div
              className={`rounded-2xl border p-6 shadow-2xl ${theme === 'light'
                ? 'border-neutral-200 bg-white'
                : 'border-slate-800 bg-slate-900'
                }`}
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className={`text-2xl font-bold ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>
                  Create New Project
                </h3>
                <button
                  onClick={() => setShowModal(false)}
                  className={`flex h-10 w-10 items-center justify-center rounded-lg transition-colors ${theme === 'light'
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
                  <label className={`mb-2 block text-sm font-medium ${theme === 'light' ? 'text-slate-700' : 'text-slate-300'}`}>
                    Project Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter project name"
                    required
                    className={`w-full rounded-lg border px-4 py-3 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#f97316] ${theme === 'light'
                      ? 'border-neutral-300 bg-white text-slate-900'
                      : 'border-slate-700 bg-slate-800 text-white'
                      }`}
                  />
                </div>

                <div>
                  <label className={`mb-2 block text-sm font-medium ${theme === 'light' ? 'text-slate-700' : 'text-slate-300'}`}>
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
                  <label className={`mb-2 block text-sm font-medium ${theme === 'light' ? 'text-slate-700' : 'text-slate-300'}`}>
                    Project Image *
                  </label>
                  <div className={`rounded-lg border-2 border-dashed p-6 text-center ${theme === 'light' ? 'border-neutral-300' : 'border-slate-700'
                    }`}>
                    {imagePreview ? (
                      <div className="relative">
                        <img src={imagePreview} alt="Preview" className="mx-auto max-h-48 rounded-lg object-cover" />
                        <button
                          type="button"
                          onClick={() => {
                            setImagePreview('');
                            setFormData(prev => ({ ...prev, image: '' }));
                          }}
                          className="mt-4 text-sm text-red-500 hover:text-red-600 cursor-pointer"
                        >
                          Remove Image
                        </button>
                      </div>
                    ) : (
                      <>
                        <Upload className={`mx-auto h-12 w-12 ${theme === 'light' ? 'text-slate-400' : 'text-slate-600'}`} />
                        <p className={`mt-2 text-sm ${theme === 'light' ? 'text-slate-600' : 'text-slate-400'}`}>
                          Click to upload or drag and drop
                        </p>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageChange}
                          required
                          className="mt-4 block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[#f97316] file:text-white hover:file:bg-[#ea580c]"
                        />
                      </>
                    )}
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className={`cursor-pointer flex-1 rounded-lg border px-6 py-3 text-base font-semibold transition-colors ${theme === 'light'
                      ? 'border-slate-300 text-slate-700 hover:bg-slate-100'
                      : 'border-slate-700 text-slate-300 hover:bg-slate-800'
                      }`}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 rounded-lg bg-[#f97316] px-6 py-3 text-base font-semibold text-white shadow-lg shadow-orange-500/30 transition-all hover:bg-[#ea580c] cursor-pointer"
                  >
                    Create Project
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
