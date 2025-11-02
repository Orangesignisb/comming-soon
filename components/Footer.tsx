"use client"
import React from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  ArrowRight,
  Send
} from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

const Footer = () => {
  const { theme } = useTheme();

  const services = [
    'LED Signage',
    'Panaflex Printing',
    'Large Format Print',
    'Shop Signage',
    'Vehicle Branding',
    'Digital Printing'
  ];

  const quickLinks = [
    'About Us',
    'Our Services',
    'Portfolio',
    'Testimonials',
    'Contact Us',
    'Get a Quote'
  ];

  const socialLinks = [
    { icon: Facebook, name: 'Facebook', color: 'hover:text-blue-500' },
    { icon: Instagram, name: 'Instagram', color: 'hover:text-pink-500' },
    { icon: Twitter, name: 'Twitter', color: 'hover:text-sky-500' },
    { icon: Linkedin, name: 'LinkedIn', color: 'hover:text-blue-600' }
  ];

  return (
    <footer className={`${theme === 'light' ? 'bg-slate-900' : 'bg-slate-950'}`}>
      {/* Main Footer Content */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-[#f97316] to-[#ea580c]">
                <span className="text-xl font-bold text-white">O</span>
              </div>
              <h3 className="text-2xl font-bold text-white">
                Orange <span className="text-[#f97316]">Sign</span>
              </h3>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Transforming brands into visual experiences since 1998. Premium printing and signage solutions across Pakistan.
            </p>

            {/* Social Links */}
            <div className="mt-6">
              <p className="text-sm font-semibold text-slate-300">Follow Us</p>
              <div className="mt-3 flex gap-3">
                {socialLinks.map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <button
                      key={index}
                      className={`flex h-10 w-10 items-center justify-center rounded-lg bg-slate-800 text-slate-400 transition-all duration-300 hover:-translate-y-1 hover:bg-slate-700 cursor-pointer ${social.color}`}
                      aria-label={social.name}
                    >
                      <Icon className="h-5 w-5" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white">Quick Links</h4>
            <div className="mt-4 h-1 w-12 rounded-full bg-[#f97316]" />
            <ul className="mt-6 space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button className="group flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-[#f97316] cursor-pointer">
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Services */}
          <div>
            <h4 className="text-lg font-semibold text-white">Our Services</h4>
            <div className="mt-4 h-1 w-12 rounded-full bg-[#f97316]" />
            <ul className="mt-6 space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <button className="group flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-[#f97316] cursor-pointer">
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info & Newsletter */}
          <div>
            <h4 className="text-lg font-semibold text-white">Get In Touch</h4>
            <div className="mt-4 h-1 w-12 rounded-full bg-[#f97316]" />

            {/* Contact Details */}
            <div className="mt-6 space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 shrink-0 text-[#f97316]" />
                <div>
                  <p className="text-sm text-slate-400">Blue Area, Islamabad</p>
                  <p className="text-sm text-slate-400">Pakistan</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 shrink-0 text-[#f97316]" />
                <div>
                  <p className="text-sm text-slate-400">+92 300 1234567</p>
                  <p className="text-sm text-slate-400">+92 51 1234567</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 shrink-0 text-[#f97316]" />
                <div>
                  <p className="text-sm text-slate-400">info@orangesign.pk</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 shrink-0 text-[#f97316]" />
                <div>
                  <p className="text-sm text-slate-400">Mon-Sat: 9AM-8PM</p>
                  <p className="text-sm text-slate-400">Sunday: Closed</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className={`border-t ${theme === 'light' ? 'border-slate-800' : 'border-slate-900'}`}>
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            {/* Copyright */}
            <p className="text-center text-sm text-slate-500">
              © {new Date().getFullYear()} Orange Sign. All rights reserved.
            </p>

            {/* Legal Links */}
            <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-slate-500">
              <button className="transition-colors hover:text-[#f97316] cursor-pointer">
                Privacy Policy
              </button>
              <span className="text-slate-700">•</span>
              <button className="transition-colors hover:text-[#f97316] cursor-pointer">
                Terms of Service
              </button>
              <span className="text-slate-700">•</span>
              <button className="transition-colors hover:text-[#f97316] cursor-pointer">
                Cookie Policy
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
