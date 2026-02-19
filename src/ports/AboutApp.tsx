/**
 * About App - Port 3001
 * Personal introduction and bio
 */

import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Briefcase, Heart, Sparkles } from 'lucide-react';

export const AboutApp: React.FC = () => {
  return (
    <div className="p-6 h-full overflow-auto">
      {/* Header */}
      <div className="flex items-start gap-6 mb-8">
        {/* Avatar */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
        >
          <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-[#7B6CFF] to-[#4f46e5] flex items-center justify-center text-4xl font-bold text-white shadow-lg">
            A
          </div>
          <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-emerald-500 rounded-full border-2 border-[#11141A]" />
        </motion.div>

        {/* Info */}
        <div className="flex-1">
          <motion.h1
            className="text-2xl font-bold text-[#F2F4F8] mb-1"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.4 }}
          >
            Alex Chen
          </motion.h1>
          <motion.p
            className="text-[#7B6CFF] font-medium mb-3"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.4 }}
          >
            Creative Frontend Engineer
          </motion.p>
          <motion.div
            className="flex flex-wrap gap-3 text-sm text-[#A6AEBC]"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.4 }}
          >
            <span className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              San Francisco, CA
            </span>
            <span className="flex items-center gap-1">
              <Briefcase className="w-4 h-4" />
              Open to opportunities
            </span>
          </motion.div>
        </div>
      </div>

      {/* Status Badge */}
      <motion.div
        className="mb-6"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25, duration: 0.4 }}
      >
        <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm">
          <Sparkles className="w-4 h-4" />
          Open to freelance & full-time
        </span>
      </motion.div>

      {/* Bio */}
      <motion.div
        className="space-y-4 text-[#A6AEBC] leading-relaxed"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.4 }}
      >
        <p>
          Hi there! I&apos;m Alex, a creative frontend engineer with a passion for building 
          beautiful, performant, and accessible web experiences. I believe that great 
          software should feel magical—every interaction, every animation, every pixel 
          should serve a purpose.
        </p>
        <p>
          With over 8 years of experience in web development, I&apos;ve had the privilege 
          of working with startups, agencies, and Fortune 500 companies. I specialize 
          in React, TypeScript, and modern CSS, with a particular love for animation 
          and interactive design.
        </p>
        <p>
          When I&apos;m not coding, you&apos;ll find me exploring new design tools, contributing 
          to open-source projects, or sharing what I&apos;ve learned through blog posts 
          and conference talks.
        </p>
      </motion.div>

      {/* Quick Stats */}
      <motion.div
        className="grid grid-cols-3 gap-4 mt-8"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.4 }}
      >
        <div className="p-4 rounded-xl bg-white/5 border border-white/5 text-center">
          <div className="text-2xl font-bold text-[#7B6CFF]">8+</div>
          <div className="text-xs text-[#64748b] mt-1">Years Experience</div>
        </div>
        <div className="p-4 rounded-xl bg-white/5 border border-white/5 text-center">
          <div className="text-2xl font-bold text-[#14b8a6]">50+</div>
          <div className="text-xs text-[#64748b] mt-1">Projects Shipped</div>
        </div>
        <div className="p-4 rounded-xl bg-white/5 border border-white/5 text-center">
          <div className="text-2xl font-bold text-[#f43f5e]">1M+</div>
          <div className="text-xs text-[#64748b] mt-1">Users Reached</div>
        </div>
      </motion.div>

      {/* Interests */}
      <motion.div
        className="mt-8"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.4 }}
      >
        <h3 className="text-sm font-medium text-[#F2F4F8] mb-3 flex items-center gap-2">
          <Heart className="w-4 h-4 text-rose-400" />
          Interests
        </h3>
        <div className="flex flex-wrap gap-2">
          {['UI/UX Design', 'Animation', 'WebGL', 'Open Source', 'TypeScript', 'Accessibility', 'Performance'].map((interest) => (
            <span
              key={interest}
              className="px-3 py-1.5 text-sm bg-white/5 text-[#A6AEBC] rounded-lg border border-white/5"
            >
              {interest}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  );
};
