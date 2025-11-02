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
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Visit Us',
      details: ['Shop No.11, Orange Sign', 'Capital Plaza, G-11 Markaz', 'Islamabad, 44000, Pakistan'],
    },
    {
      icon: Phone,
      title: 'Call Us',
      details: ['+92 302 2360007', 'Mon-Sat: 9AM-8PM'],
    },
    {
      icon: Mail,
      title: 'Email Us',
      details: ['orangesign1998@gmail.com', 'Quick Response 24/7'],
    },
    {
      icon: Clock,
      title: 'Working Hours',
      details: ['Monday - Saturday', '9:00 AM - 8:00 PM', 'Sunday: Closed'],
    }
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
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#f97316]">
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

            <form action="https://formsubmit.co/orangesign1998@gmail.com" method="POST" className="space-y-5">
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
                  required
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
                    required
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
                    required
                    className={`w-full rounded-lg border px-4 py-3 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#f97316] ${theme === 'light'
                      ? 'border-neutral-300 bg-white text-slate-900 placeholder-slate-400'
                      : 'border-slate-700 bg-slate-800 text-white placeholder-slate-500'
                      }`}
                  />
                </div>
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
                  required
                  className={`w-full resize-none rounded-lg border px-4 py-3 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#f97316] ${theme === 'light'
                    ? 'border-neutral-300 bg-white text-slate-900 placeholder-slate-400'
                    : 'border-slate-700 bg-slate-800 text-white placeholder-slate-500'
                    }`}
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-2 rounded-lg bg-[#f97316] px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-orange-500/30 transition-all duration-300 hover:bg-[#ea580c] hover:shadow-xl hover:shadow-orange-500/40 cursor-pointer"
              >
                Send Message
                <Send className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </form>

            {/* WhatsApp Quick Contact */}
            <div className="mt-6 text-center">
              <p className={`text-sm flex items-center justify-center gap-2 ${theme === 'light' ? 'text-slate-600' : 'text-slate-400'}`}>
                Or reach us instantly via{' '}
                <a
                  href="https://wa.me/923022360007"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#25D366] hover:underline cursor-pointer"
                >
                  <MessageSquare className="h-4 w-4" />
                  WhatsApp
                </a>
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
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5603.872879790795!2d72.99700287836937!3d33.66869659373371!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38df97fc97615577%3A0xd7f57ccd75b4287f!2sOrange%20Sign%20PanaFlex!5e0!3m2!1sen!2s!4v1762073468891!5m2!1sen!2s"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0"
                title="Orange Sign Location - Capital Plaza, G-11 Markaz"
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
            <a
              href="tel:+923022360007"
              className="flex items-center gap-2 rounded-lg bg-[#f97316] px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-orange-500/30 transition-all duration-300 hover:bg-[#ea580c] cursor-pointer"
            >
              <Phone className="h-5 w-5" />
              Call Now
            </a>
            <a
              href="mailto:orangesign1998@gmail.com"
              className={`flex items-center gap-2 rounded-lg border-2 px-8 py-3.5 text-base font-semibold transition-all duration-300 cursor-pointer ${theme === 'light'
                ? 'border-slate-300 text-slate-900 hover:border-[#f97316] hover:bg-[#f97316] hover:text-white'
                : 'border-slate-700 text-white hover:border-[#f97316] hover:bg-[#f97316]'
                }`}
            >
              <Mail className="h-5 w-5" />
              Email Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
