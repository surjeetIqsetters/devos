/**
 * devOS Boot Sequence
 * Animated boot screen with progress bar
 */

import React from 'react';
import { motion } from 'framer-motion';
import { useOSStore } from './store';
import { Code2 } from 'lucide-react';

export const BootSequence: React.FC = () => {
  const { bootProgress } = useOSStore();

  const bootMessages = [
    { threshold: 0, message: 'Initializing kernel...' },
    { threshold: 15, message: 'Loading drivers...' },
    { threshold: 30, message: 'Mounting file systems...' },
    { threshold: 45, message: 'Starting window server...' },
    { threshold: 60, message: 'Loading user preferences...' },
    { threshold: 75, message: 'Initializing dock...' },
    { threshold: 85, message: 'Starting apps...' },
    { threshold: 95, message: 'Welcome to devOS...' },
  ];

  const currentMessage = bootMessages
    .slice()
    .reverse()
    .find((m) => bootProgress >= m.threshold)?.message || 'Booting...';

  return (
    <div className="fixed inset-0 z-[10000] bg-[#0B0D10] flex flex-col items-center justify-center">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            background: 'radial-gradient(ellipse at 50% 50%, rgba(123, 108, 255, 0.2) 0%, transparent 60%)',
          }}
        />
      </div>

      {/* Logo */}
      <motion.div
        className="relative mb-12"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-[#7B6CFF] to-[#4f46e5] flex items-center justify-center shadow-2xl">
          <Code2 className="w-12 h-12 text-white" />
        </div>
        
        {/* Glow effect */}
        <div 
          className="absolute inset-0 rounded-2xl blur-2xl opacity-50"
          style={{
            background: 'linear-gradient(135deg, #7B6CFF, #4f46e5)',
          }}
        />
      </motion.div>

      {/* Brand */}
      <motion.h1
        className="text-3xl font-bold text-[#F2F4F8] mb-2"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.4 }}
      >
        devOS
      </motion.h1>
      
      <motion.p
        className="text-sm text-[#64748b] mb-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.4 }}
      >
        Version 1.0 (Codename: Glass Terminal)
      </motion.p>

      {/* Progress Bar */}
      <motion.div
        className="w-64 h-1 bg-white/10 rounded-full overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.4 }}
      >
        <motion.div
          className="h-full bg-gradient-to-r from-[#7B6CFF] to-[#a78bfa] rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${bootProgress}%` }}
          transition={{ duration: 0.1, ease: 'linear' }}
        />
      </motion.div>

      {/* Progress Text */}
      <motion.div
        className="mt-4 text-xs text-[#64748b] font-mono"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.4 }}
      >
        <span className="text-[#7B6CFF]">{Math.round(bootProgress)}%</span>
        <span className="mx-2">·</span>
        <span>{currentMessage}</span>
      </motion.div>

      {/* Loading dots */}
      <motion.div
        className="mt-8 flex gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.4 }}
      >
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="w-2 h-2 rounded-full bg-[#7B6CFF]"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 1,
              repeat: Infinity,
              delay: i * 0.2,
            }}
          />
        ))}
      </motion.div>

      {/* Footer */}
      <motion.div
        className="absolute bottom-8 text-xs text-[#475569]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.4 }}
      >
        <p>Built with React + TypeScript + Tailwind CSS</p>
        <p className="text-center mt-1">© 2026 devOS</p>
      </motion.div>
    </div>
  );
};
