"use client"
import React from 'react';
import { Menu, X, Sun, Moon, MessageCircle } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { BsWhatsapp } from 'react-icons/bs';

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);



  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const navLinks = [
    { name: 'Home', href: '/#' },
    { name: 'About', href: '/#about' },
    { name: 'Services', href: '/#services' },
    { name: 'Projects', href: '/#projects' },
    { name: 'Testimonials', href: '/#testimonials' },
    { name: 'Contact', href: '/#contact' }
  ];

  return (
    <>
      <header className={`sticky top-0 z-50 ${theme === 'light' ? 'bg-white shadow-md' : 'bg-slate-900 shadow-xl shadow-black/20'}`}>
        <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-[#f97316] to-[#ea580c] shadow-lg">
                <span className="text-xl font-bold text-white">O</span>
              </div>
              <h1 className={`text-xl font-bold sm:text-2xl ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>
                Orange <span className="text-[#f97316]">Sign</span>
              </h1>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:block">
              <ul className="flex items-center gap-8">
                {navLinks.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className={`text-sm font-medium transition-colors duration-300 hover:text-[#f97316] ${theme === 'light' ? 'text-slate-700' : 'text-slate-300'
                        }`}
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Desktop Action Buttons */}
            <div className="hidden items-center gap-3 lg:flex">
              <button
                className={`flex h-11 w-11 items-center justify-center rounded-lg transition-all duration-300 hover:bg-[#25D366] hover:text-white cursor-pointer ${theme === 'light' ? 'bg-slate-100 text-slate-700' : 'bg-slate-800 text-slate-300'
                  }`}
                aria-label="WhatsApp"
              >
                <BsWhatsapp className="h-5 w-5" />
              </button>
              <button
                onClick={toggleTheme}
                className={`flex h-11 w-11 items-center justify-center rounded-lg transition-all duration-300 hover:bg-[#f97316] hover:text-white cursor-pointer ${theme === 'light' ? 'bg-slate-100 text-slate-700' : 'bg-slate-800 text-slate-300'
                  }`}
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center gap-3 lg:hidden">
              <button
                onClick={toggleTheme}
                className={`flex h-10 w-10 items-center justify-center rounded-lg transition-all duration-300 ${theme === 'light' ? 'bg-slate-100 text-slate-700' : 'bg-slate-800 text-slate-300'
                  }`}
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </button>
              <button
                onClick={toggleMenu}
                className={`flex h-10 w-10 items-center justify-center rounded-lg transition-all duration-300 ${theme === 'light' ? 'bg-slate-100 text-slate-700' : 'bg-slate-800 text-slate-300'
                  }`}
                aria-label="Toggle menu"
              >
                <Menu className="h-6 w-6" />
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm transition-opacity lg:hidden"
          onClick={closeMenu}
        />
      )}

      {/* Mobile Sidebar Menu */}
      <div
        className={`fixed right-0 top-0 z-50 h-full w-80 transform shadow-2xl transition-transform duration-300 ease-in-out lg:hidden ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'
          } ${theme === 'light' ? 'bg-white' : 'bg-slate-900'}`}
      >
        {/* Menu Header */}
        <div className={`flex items-center justify-between border-b p-6 ${theme === 'light' ? 'border-slate-200' : 'border-slate-800'}`}>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-[#f97316] to-[#ea580c]">
              <span className="text-xl font-bold text-white">O</span>
            </div>
            <h2 className={`text-xl font-bold ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>
              Orange <span className="text-[#f97316]">Sign</span>
            </h2>
          </div>
          <button
            onClick={closeMenu}
            className={`flex h-10 w-10 items-center justify-center rounded-lg transition-all duration-300 hover:bg-[#f97316] hover:text-white ${theme === 'light' ? 'bg-slate-100 text-slate-700' : 'bg-slate-800 text-slate-300'
              }`}
            aria-label="Close menu"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Menu Links */}
        <nav className="p-6">
          <ul className="space-y-2">
            {navLinks.map((link, index) => (
              <li key={index}>
                <a
                  href={link.href}
                  onClick={closeMenu}
                  className={`group flex items-center justify-between rounded-lg px-4 py-3 text-base font-medium transition-all duration-300 ${theme === 'light'
                    ? 'text-slate-700 hover:bg-orange-50 hover:text-[#f97316]'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-[#f97316]'
                    }`}
                >
                  {link.name}
                  <span className="opacity-0 transition-opacity group-hover:opacity-100">→</span>
                </a>
              </li>
            ))}
          </ul>

          {/* Mobile Action Buttons */}
          <div className="mt-8 space-y-3">
            <button className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#25D366] px-6 py-3 text-base font-semibold text-white transition-all duration-300 hover:bg-[#20BA5A]">
              <MessageCircle className="h-5 w-5" />
              WhatsApp Us
            </button>
            <button className="flex w-full items-center justify-center gap-2 rounded-lg border-2 border-[#f97316] bg-[#f97316] px-6 py-3 text-base font-semibold text-white transition-all duration-300 hover:bg-[#ea580c]">
              Get a Quote
            </button>
          </div>
        </nav>

        {/* Menu Footer */}
        <div className={`absolute bottom-0 left-0 right-0 border-t p-6 ${theme === 'light' ? 'border-slate-200' : 'border-slate-800'}`}>
          <div className="space-y-2 text-center">
            <p className={`text-sm font-medium ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>
              Need Help?
            </p>
            <p className="text-sm text-[#f97316]">+92 300 1234567</p>
            <p className={`text-xs ${theme === 'light' ? 'text-slate-600' : 'text-slate-400'}`}>
              Mon-Sat: 9AM-8PM
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
