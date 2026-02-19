/**
 * Tech Stack App - Port 3005
 * Skills and technologies showcase
 */

import React from 'react';
import { motion } from 'framer-motion';

interface TechCategory {
  id: string;
  name: string;
  icon: string;
  technologies: {
    name: string;
    level: number;
    color: string;
  }[];
}

const techCategories: TechCategory[] = [
  {
    id: 'frontend',
    name: 'Frontend',
    icon: '🎨',
    technologies: [
      { name: 'React', level: 95, color: '#61DAFB' },
      { name: 'TypeScript', level: 92, color: '#3178C6' },
      { name: 'Next.js', level: 88, color: '#FFFFFF' },
      { name: 'Tailwind CSS', level: 90, color: '#06B6D4' },
      { name: 'Vue.js', level: 75, color: '#4FC08D' },
    ],
  },
  {
    id: 'backend',
    name: 'Backend',
    icon: '⚙️',
    technologies: [
      { name: 'Node.js', level: 85, color: '#339933' },
      { name: 'PostgreSQL', level: 78, color: '#336791' },
      { name: 'GraphQL', level: 80, color: '#E10098' },
      { name: 'Redis', level: 70, color: '#DC382D' },
      { name: 'Python', level: 72, color: '#3776AB' },
    ],
  },
  {
    id: 'tools',
    name: 'Tools & DevOps',
    icon: '🛠️',
    technologies: [
      { name: 'Git', level: 90, color: '#F05032' },
      { name: 'Docker', level: 75, color: '#2496ED' },
      { name: 'Vite', level: 88, color: '#646CFF' },
      { name: 'Figma', level: 82, color: '#F24E1E' },
      { name: 'AWS', level: 68, color: '#FF9900' },
    ],
  },
  {
    id: 'animation',
    name: 'Animation & 3D',
    icon: '✨',
    technologies: [
      { name: 'Framer Motion', level: 92, color: '#FF0055' },
      { name: 'GSAP', level: 85, color: '#88CE02' },
      { name: 'Three.js', level: 78, color: '#FFFFFF' },
      { name: 'WebGL', level: 70, color: '#990000' },
      { name: 'Lottie', level: 80, color: '#00DDB3' },
    ],
  },
];

export const TechStackApp: React.FC = () => {
  return (
    <div className="p-6 h-full overflow-auto">
      {/* Header */}
      <motion.div
        className="mb-8"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="text-2xl font-bold text-[#F2F4F8] mb-2">Tech Stack</h1>
        <p className="text-[#A6AEBC]">
          Technologies and tools I use to build amazing products.
        </p>
      </motion.div>

      {/* Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {techCategories.map((category, categoryIndex) => (
          <motion.div
            key={category.id}
            className="p-5 rounded-xl bg-white/[0.03] border border-white/5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: categoryIndex * 0.1 + 0.2, duration: 0.4 }}
          >
            {/* Category Header */}
            <div className="flex items-center gap-3 mb-5">
              <span className="text-2xl">{category.icon}</span>
              <h2 className="text-lg font-semibold text-[#F2F4F8]">
                {category.name}
              </h2>
            </div>

            {/* Technologies */}
            <div className="space-y-4">
              {category.technologies.map((tech, techIndex) => (
                <div key={tech.name}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm text-[#F2F4F8]">{tech.name}</span>
                    <span className="text-xs text-[#64748b]">{tech.level}%</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ backgroundColor: tech.color }}
                      initial={{ width: 0 }}
                      animate={{ width: `${tech.level}%` }}
                      transition={{
                        delay: categoryIndex * 0.1 + techIndex * 0.05 + 0.4,
                        duration: 0.6,
                        ease: 'easeOut',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Skills Summary */}
      <motion.div
        className="mt-8 p-5 rounded-xl bg-gradient-to-br from-[#7B6CFF]/10 to-[#4f46e5]/10 border border-[#7B6CFF]/20"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.4 }}
      >
        <h2 className="text-lg font-semibold text-[#F2F4F8] mb-4">
          What I Do Best
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Frontend Architecture', value: '95%' },
            { label: 'UI/UX Implementation', value: '92%' },
            { label: 'Performance Optimization', value: '88%' },
            { label: 'Animation & Interactions', value: '90%' },
          ].map((skill) => (
            <div key={skill.label} className="text-center">
              <div className="text-2xl font-bold text-[#7B6CFF] mb-1">
                {skill.value}
              </div>
              <div className="text-xs text-[#A6AEBC]">{skill.label}</div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Currently Learning */}
      <motion.div
        className="mt-6 p-5 rounded-xl bg-white/[0.03] border border-white/5"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.4 }}
      >
        <h2 className="text-lg font-semibold text-[#F2F4F8] mb-3">
          Currently Learning
        </h2>
        <div className="flex flex-wrap gap-2">
          {['Rust', 'WebAssembly', 'Machine Learning', 'Kubernetes'].map((tech) => (
            <span
              key={tech}
              className="px-3 py-1.5 text-sm bg-[#7B6CFF]/10 text-[#7B6CFF] rounded-lg border border-[#7B6CFF]/20"
            >
              {tech}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  );
};
