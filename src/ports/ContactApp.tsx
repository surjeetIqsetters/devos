/**
 * Contact App - Port 3006
 * Contact form and social links
 */

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Twitter, Calendar, Send, Copy, Check } from 'lucide-react';
import { useOSStore } from '@/core/store';

export const ContactApp: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const { addNotification } = useOSStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    addNotification({
      title: 'Message Sent!',
      message: 'Thanks for reaching out. I\'ll get back to you soon!',
      type: 'success',
    });

    setFormData({ name: '', email: '', message: '' });
    setIsSubmitting(false);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('hello@alexdev.io');
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);

    addNotification({
      title: 'Email Copied',
      message: 'hello@alexdev.io copied to clipboard',
      type: 'success',
      duration: 2000,
    });
  };

  const socialLinks = [
    {
      name: 'LinkedIn',
      icon: Linkedin,
      url: 'https://linkedin.com/in/alexdev',
      color: '#0A66C2',
    },
    {
      name: 'Twitter/X',
      icon: Twitter,
      url: 'https://twitter.com/alexdev',
      color: '#000000',
    },
    {
      name: 'Email',
      icon: Mail,
      url: 'mailto:hello@alexdev.io',
      color: '#EA4335',
    },
    {
      name: 'Calendly',
      icon: Calendar,
      url: 'https://calendly.com/alexdev',
      color: '#006BFF',
    },
  ];

  return (
    <div className="p-6 h-full overflow-auto">
      {/* Header */}
      <motion.div
        className="mb-8"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="text-2xl font-bold text-[#F2F4F8] mb-2">Get in Touch</h1>
        <p className="text-[#A6AEBC]">
          Have a project in mind? Let&apos;s work together!
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1, duration: 0.4 }}
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm text-[#A6AEBC] mb-2">
                Your Name
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-[#F2F4F8] placeholder-[#64748b] focus:outline-none focus:border-[#7B6CFF] transition-colors"
                placeholder="John Doe"
              />
            </div>

            <div>
              <label className="block text-sm text-[#A6AEBC] mb-2">
                Your Email
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-[#F2F4F8] placeholder-[#64748b] focus:outline-none focus:border-[#7B6CFF] transition-colors"
                placeholder="john@example.com"
              />
            </div>

            <div>
              <label className="block text-sm text-[#A6AEBC] mb-2">
                Message
              </label>
              <textarea
                required
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-[#F2F4F8] placeholder-[#64748b] focus:outline-none focus:border-[#7B6CFF] transition-colors resize-none"
                placeholder="Tell me about your project..."
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-[#7B6CFF] text-white rounded-lg hover:bg-[#6b5cef] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  Send Message
                </>
              )}
            </button>
          </form>
        </motion.div>

        {/* Contact Info */}
        <motion.div
          className="space-y-6"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
        >
          {/* Email Card */}
          <div className="p-5 rounded-xl bg-white/[0.03] border border-white/5">
            <h3 className="text-sm font-medium text-[#A6AEBC] mb-3">
              Email
            </h3>
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-[#7B6CFF]" />
              <span className="text-[#F2F4F8]">hello@alexdev.io</span>
              <button
                onClick={handleCopyEmail}
                className="ml-auto p-2 rounded-lg bg-white/5 text-[#A6AEBC] hover:text-[#F2F4F8] hover:bg-white/10 transition-colors"
              >
                {isCopied ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {/* Social Links */}
          <div className="p-5 rounded-xl bg-white/[0.03] border border-white/5">
            <h3 className="text-sm font-medium text-[#A6AEBC] mb-4">
              Connect
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors group"
                >
                  <link.icon 
                    className="w-5 h-5 transition-colors" 
                    style={{ color: link.color }}
                  />
                  <span className="text-sm text-[#A6AEBC] group-hover:text-[#F2F4F8] transition-colors">
                    {link.name}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Availability */}
          <div className="p-5 rounded-xl bg-gradient-to-br from-emerald-500/10 to-emerald-600/10 border border-emerald-500/20">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-sm font-medium text-emerald-400">
                Available for work
              </span>
            </div>
            <p className="text-sm text-[#A6AEBC]">
              I&apos;m currently open to freelance projects and full-time opportunities. 
              Let&apos;s discuss how I can help bring your ideas to life!
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
