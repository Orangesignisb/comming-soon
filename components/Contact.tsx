"use client"
import React from 'react';
import { MapPin, Phone, Mail, Clock, Send, MessageSquare } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

const Contact = () => {
  const { theme } = useTheme();
  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });



  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you! We will get back to you soon.');
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Visit Us',
      details: ['Orange Sign Studio', 'Blue Area, Islamabad', 'Pakistan'],
    },
    {
      icon: Phone,
      title: 'Call Us',
      details: ['+92 300 1234567', '+92 51 1234567', 'Mon-Sat: 9AM-8PM'],
    },
    {
      icon: Mail,
      title: 'Email Us',
      details: ['info@orangesign.pk', 'sales@orangesign.pk', 'Quick Response 24/7'],
    },
    {
      icon: Clock,
      title: 'Working Hours',
      details: ['Monday - Saturday', '9:00 AM - 8:00 PM', 'Sunday: Closed'],
    }
  ];

  const services = [
    'LED Signage',
    'Panaflex Printing',
    'Large Format Print',
    'Shop Signage',
    'Vehicle Branding',
    'Digital Printing'
  ];

  return (
    <section className={`py-16 sm:py-20 lg:py-24 ${theme === 'light' ? 'bg-neutral-50' : 'bg-slate-900'}`} id="contact">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center">
          <h2 className="text-3xl font-bold sm:text-4xl lg:text-5xl">
            <span className={theme === 'light' ? 'text-slate-900' : 'text-white'}>
              Get In{' '}
            </span>
            <span className="text-[#f97316]">Touch</span>
          </h2>
          <p className={`mx-auto mt-4 max-w-2xl text-base sm:text-lg ${theme === 'light' ? 'text-slate-600' : 'text-slate-300'}`}>
            {"Ready to transform your brand? Let's discuss your project today"}
          </p>
        </div>

        {/* Contact Info Cards */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {contactInfo.map((info, index) => {
            const Icon = info.icon;
            return (
              <div
                key={index}
                className={`rounded-2xl border p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${theme === 'light'
                  ? 'border-neutral-200 bg-white hover:border-[#f97316]/30'
                  : 'border-slate-800 bg-slate-900 hover:border-[#f97316]/30'
                  }`}
              >
                <div className={`mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary`}>
                  <Icon className="h-7 w-7 text-white" />
                </div>
                <h3 className={`mt-4 text-lg font-semibold ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>
                  {info.title}
                </h3>
                <div className="mt-3 space-y-1">
                  {info.details.map((detail, idx) => (
                    <p key={idx} className={`text-sm ${theme === 'light' ? 'text-slate-600' : 'text-slate-400'}`}>
                      {detail}
                    </p>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Main Contact Section */}
        <div className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-2">
          {/* Contact Form */}
          <div
            className={`rounded-2xl border p-8 ${theme === 'light'
              ? 'border-neutral-200 bg-white shadow-lg'
              : 'border-slate-800 bg-slate-900 shadow-xl shadow-black/20'
              }`}
          >
            <div className="mb-6">
              <h3 className={`text-2xl font-bold ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>
                Send Us a Message
              </h3>
              <p className={`mt-2 text-sm ${theme === 'light' ? 'text-slate-600' : 'text-slate-400'}`}>
                {"Fill out the form below and we'll get back to you within 24 hours"}
              </p>
            </div>

            <div className="space-y-5">
              {/* Name Input */}
              <div>
                <label className={`mb-2 block text-sm font-medium ${theme === 'light' ? 'text-slate-700' : 'text-slate-300'}`}>
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className={`w-full rounded-lg border px-4 py-3 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#f97316] ${theme === 'light'
                    ? 'border-neutral-300 bg-white text-slate-900 placeholder-slate-400'
                    : 'border-slate-700 bg-slate-800 text-white placeholder-slate-500'
                    }`}
                />
              </div>

              {/* Email & Phone */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className={`mb-2 block text-sm font-medium ${theme === 'light' ? 'text-slate-700' : 'text-slate-300'}`}>
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className={`w-full rounded-lg border px-4 py-3 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#f97316] ${theme === 'light'
                      ? 'border-neutral-300 bg-white text-slate-900 placeholder-slate-400'
                      : 'border-slate-700 bg-slate-800 text-white placeholder-slate-500'
                      }`}
                  />
                </div>
                <div>
                  <label className={`mb-2 block text-sm font-medium ${theme === 'light' ? 'text-slate-700' : 'text-slate-300'}`}>
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+92 300 1234567"
                    className={`w-full rounded-lg border px-4 py-3 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#f97316] ${theme === 'light'
                      ? 'border-neutral-300 bg-white text-slate-900 placeholder-slate-400'
                      : 'border-slate-700 bg-slate-800 text-white placeholder-slate-500'
                      }`}
                  />
                </div>
              </div>

              {/* Service Selection */}
              <div>
                <label className={`mb-2 block text-sm font-medium ${theme === 'light' ? 'text-slate-700' : 'text-slate-300'}`}>
                  Service Interested In *
                </label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className={`w-full rounded-lg border px-4 py-3 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#f97316] ${theme === 'light'
                    ? 'border-neutral-300 bg-white text-slate-900'
                    : 'border-slate-700 bg-slate-800 text-white'
                    }`}
                >
                  <option value="">Select a service</option>
                  {services.map((service, idx) => (
                    <option key={idx} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
              </div>

              {/* Message */}
              <div>
                <label className={`mb-2 block text-sm font-medium ${theme === 'light' ? 'text-slate-700' : 'text-slate-300'}`}>
                  Your Message *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Tell us about your project..."
                  className={`w-full resize-none rounded-lg border px-4 py-3 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#f97316] ${theme === 'light'
                    ? 'border-neutral-300 bg-white text-slate-900 placeholder-slate-400'
                    : 'border-slate-700 bg-slate-800 text-white placeholder-slate-500'
                    }`}
                />
              </div>

              {/* Submit Button */}
              <button
                onClick={handleSubmit}
                className="group flex w-full items-center justify-center gap-2 rounded-lg bg-[#f97316] px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-orange-500/30 transition-all duration-300 hover:bg-[#ea580c] hover:shadow-xl hover:shadow-orange-500/40 cursor-pointer"
              >
                Send Message
                <Send className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>

            {/* WhatsApp Quick Contact */}
            <div className="mt-6 text-center">
              <p className={`text-sm flex items-center justify-center gap-2 ${theme === 'light' ? 'text-slate-600' : 'text-slate-400'}`}>
                Or reach us instantly via{' '}
                <button className="inline-flex items-center gap-1 font-semibold text-[#25D366] hover:underline cursor-pointer">
                  <MessageSquare className="h-4 w-4" />
                  WhatsApp
                </button>
              </p>
            </div>
          </div>

          {/* Map */}
          <div
            className={`overflow-hidden rounded-2xl border ${theme === 'light'
              ? 'border-neutral-200 shadow-lg'
              : 'border-slate-800 shadow-xl shadow-black/20'
              }`}
          >
            <div className="relative h-full min-h-[500px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d26554.722591219936!2d73.05632197910156!3d33.71070179999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfbfd07891722f%3A0x6059515c3bdb02b6!2sBlue%20Area%2C%20Islamabad%2C%20Islamabad%20Capital%20Territory%2C%20Pakistan!5e0!3m2!1sen!2s!4v1699999999999!5m2!1sen!2s"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0"
                title="Orange Sign Location"
              />
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className={`mt-12 rounded-2xl border p-8 text-center lg:mt-16 ${theme === 'light'
          ? 'border-neutral-200 bg-gradient-to-br from-orange-50 to-red-50'
          : 'border-slate-800 bg-gradient-to-br from-slate-900 to-slate-800'
          }`}>
          <h3 className={`text-2xl font-bold sm:text-3xl ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>
            Ready to Start Your Project?
          </h3>
          <p className={`mx-auto mt-3 max-w-2xl text-base sm:text-lg ${theme === 'light' ? 'text-slate-600' : 'text-slate-300'}`}>
            Join over 5,000 satisfied clients who trust Orange Sign for their branding needs
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button className="flex items-center gap-2 rounded-lg bg-[#f97316] px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-orange-500/30 transition-all duration-300 hover:bg-[#ea580c] cursor-pointer">
              <Phone className="h-5 w-5" />
              Call Now
            </button>
            <button className={`flex items-center gap-2 rounded-lg border-2 px-8 py-3.5 text-base font-semibold transition-all duration-300 cursor-pointer ${theme === 'light'
              ? 'border-slate-300 text-slate-900 hover:border-[#f97316] hover:bg-[#f97316] hover:text-white'
              : 'border-slate-700 text-white hover:border-[#f97316] hover:bg-[#f97316]'
              }`}>
              <Mail className="h-5 w-5" />
              Email Us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
