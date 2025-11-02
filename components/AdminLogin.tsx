"use client"
import React from 'react';
import { Lock, Mail, Eye, EyeOff, LogIn } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

const AdminLogin = () => {
  const { theme } = useTheme()
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [showPassword, setShowPassword] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);


  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate login process
    setTimeout(() => {
      if (email === 'admin@orangesign.pk' && password === 'admin123') {
        alert('Login successful! Redirecting to admin panel...');
        // In real app: navigate to admin panel
      } else {
        alert('Invalid credentials. Please try again.');
      }
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className={`flex min-h-screen items-center justify-center px-4 ${theme === 'light' ? 'bg-neutral-50' : 'bg-slate-900'}`}>
      {/* Background Pattern */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -left-4 -top-4 h-72 w-72 rounded-full bg-[#f97316]/10 blur-3xl" />
        <div className="absolute -bottom-4 -right-4 h-72 w-72 rounded-full bg-[#f97316]/10 blur-3xl" />
      </div>

      {/* Login Card */}
      <div className="relative w-full max-w-md">
        <div
          className={`rounded-2xl border p-8 shadow-2xl sm:p-10 ${theme === 'light'
            ? 'border-neutral-200 bg-white'
            : 'border-slate-800 bg-slate-900/90 backdrop-blur-xl'
            }`}
        >
          {/* Logo & Header */}
          <div className="text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#f97316] to-[#ea580c] shadow-lg shadow-orange-500/30">
              <span className="text-3xl font-bold text-white">O</span>
            </div>
            <h2 className={`mt-6 text-2xl font-bold sm:text-3xl ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>
              Admin Login
            </h2>
            <p className={`mt-2 text-sm ${theme === 'light' ? 'text-slate-600' : 'text-slate-400'}`}>
              Sign in to access the Orange Sign admin panel
            </p>
          </div>

          {/* Login Form */}
          <div className="mt-8 space-y-6">
            {/* Email Input */}
            <div>
              <label className={`mb-2 block text-sm font-medium ${theme === 'light' ? 'text-slate-700' : 'text-slate-300'}`}>
                Email Address
              </label>
              <div className="relative">
                <Mail className={`absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 ${theme === 'light' ? 'text-slate-400' : 'text-slate-500'}`} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@orangesign.pk"
                  className={`w-full rounded-lg border py-3 pl-10 pr-4 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#f97316] ${theme === 'light'
                    ? 'border-neutral-300 bg-white text-slate-900 placeholder-slate-400'
                    : 'border-slate-700 bg-slate-800 text-white placeholder-slate-500'
                    }`}
                />
              </div>
            </div>

            {/* Password Input */}
            <div>
              <label className={`mb-2 block text-sm font-medium ${theme === 'light' ? 'text-slate-700' : 'text-slate-300'}`}>
                Password
              </label>
              <div className="relative">
                <Lock className={`absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 ${theme === 'light' ? 'text-slate-400' : 'text-slate-500'}`} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className={`w-full rounded-lg border py-3 pl-10 pr-12 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#f97316] ${theme === 'light'
                    ? 'border-neutral-300 bg-white text-slate-900 placeholder-slate-400'
                    : 'border-slate-700 bg-slate-800 text-white placeholder-slate-500'
                    }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className={`absolute right-3 top-1/2 -translate-y-1/2 ${theme === 'light' ? 'text-slate-400 hover:text-slate-600' : 'text-slate-500 hover:text-slate-300'}`}
                >
                  {showPassword ? <EyeOff className="h-5 w-5 cursor-pointer" /> : <Eye className="h-5 w-5 cursor-pointer" />}
                </button>
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-slate-300 text-[#f97316] focus:ring-2 focus:ring-[#f97316] cursor-pointer"
                />
                <span className={`cursor-pointer text-sm ${theme === 'light' ? 'text-slate-600' : 'text-slate-400'}`}>
                  Remember me
                </span>
              </label>
            </div>

            {/* Login Button */}
            <button
              onClick={handleLogin}
              disabled={isLoading}
              className={`group flex w-full items-center justify-center gap-2 rounded-lg bg-[#f97316] px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-orange-500/30 transition-all duration-300 hover:bg-[#ea580c] hover:shadow-xl hover:shadow-orange-500/40 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer`}
            >
              {isLoading ? (
                <>
                  <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  Signing In...
                </>
              ) : (
                <>
                  Sign In
                  <LogIn className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                </>
              )}
            </button>
          </div>

          {/* Demo Credentials */}
          <div className={`mt-6 rounded-lg border p-4 ${theme === 'light' ? 'border-orange-200 bg-orange-50' : 'border-orange-900/50 bg-orange-900/20'}`}>
            <p className={`text-xs font-semibold ${theme === 'light' ? 'text-orange-900' : 'text-orange-300'}`}>
              Demo Credentials:
            </p>
            <p className={`mt-1 text-xs ${theme === 'light' ? 'text-orange-800' : 'text-orange-400'}`}>
              Email: admin@orangesign.pk
            </p>
            <p className={`text-xs ${theme === 'light' ? 'text-orange-800' : 'text-orange-400'}`}>
              Password: admin123
            </p>
          </div>
        </div>

        {/* Footer */}
        <p className={`mt-6 text-center text-xs ${theme === 'light' ? 'text-slate-600' : 'text-slate-400'}`}>
          © {new Date().getFullYear()} Orange Sign. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default AdminLogin;
