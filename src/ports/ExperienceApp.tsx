/**
 * Experience App - Port 3002
 * Work history and career timeline
 */

import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Calendar, MapPin, ExternalLink } from 'lucide-react';

interface Experience {
  id: string;
  company: string;
  role: string;
  location: string;
  period: string;
  description: string;
  highlights: string[];
  technologies: string[];
}

const experiences: Experience[] = [
  {
    id: '1',
    company: 'Lumina Design',
    role: 'Senior Frontend Engineer',
    location: 'San Francisco, CA',
    period: '2021 - Present',
    description: 'Leading frontend development for enterprise design systems and product interfaces.',
    highlights: [
      'Built a comprehensive design system used across 12 product teams',
      'Improved web performance by 40% through optimization initiatives',
      'Mentored 5 junior engineers and established code review practices',
    ],
    technologies: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Storybook'],
  },
  {
    id: '2',
    company: 'Nova Studio',
    role: 'UI Engineer',
    location: 'New York, NY',
    period: '2018 - 2021',
    description: 'Developed interactive web applications and marketing sites for Fortune 500 clients.',
    highlights: [
      'Shipped 20+ client projects with 98% on-time delivery rate',
      'Implemented complex animations using GSAP and Framer Motion',
      'Led the adoption of TypeScript across all new projects',
    ],
    technologies: ['React', 'Vue.js', 'GSAP', 'Three.js', 'Node.js'],
  },
  {
    id: '3',
    company: 'Indie Labs',
    role: 'Frontend Developer',
    location: 'Austin, TX',
    period: '2015 - 2018',
    description: 'Full-stack development for startups and small businesses.',
    highlights: [
      'Built MVPs for 15+ startups across various industries',
      'Established CI/CD pipelines and testing practices',
      'Contributed to open-source projects with 1000+ GitHub stars',
    ],
    technologies: ['JavaScript', 'React', 'Python', 'Django', 'PostgreSQL'],
  },
];

export const ExperienceApp: React.FC = () => {
  return (
    <div className="p-6 h-full overflow-auto">
      {/* Header */}
      <motion.div
        className="mb-8"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="text-2xl font-bold text-[#F2F4F8] mb-2">Experience</h1>
        <p className="text-[#A6AEBC]">
          My professional journey in software engineering.
        </p>
      </motion.div>

      {/* Timeline */}
      <div className="relative">
        {/* Timeline Line */}
        <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-[#7B6CFF] via-[#7B6CFF]/50 to-transparent" />

        {/* Experience Cards */}
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              className="relative pl-12"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 + 0.2, duration: 0.4 }}
            >
              {/* Timeline Dot */}
              <div className="absolute left-0 top-0 w-8 h-8 rounded-full bg-[#11141A] border-2 border-[#7B6CFF] flex items-center justify-center">
                <Building2 className="w-4 h-4 text-[#7B6CFF]" />
              </div>

              {/* Card */}
              <div className="p-5 rounded-xl bg-white/[0.03] border border-white/5 hover:border-[#7B6CFF]/30 transition-colors">
                {/* Header */}
                <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                  <div>
                    <h3 className="text-lg font-semibold text-[#F2F4F8]">
                      {exp.role}
                    </h3>
                    <div className="flex items-center gap-2 text-[#7B6CFF]">
                      <span>{exp.company}</span>
                      <ExternalLink className="w-3 h-3" />
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-[#64748b]">
                    <Calendar className="w-4 h-4" />
                    {exp.period}
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-center gap-1 text-sm text-[#64748b] mb-3">
                  <MapPin className="w-4 h-4" />
                  {exp.location}
                </div>

                {/* Description */}
                <p className="text-[#A6AEBC] text-sm mb-4">
                  {exp.description}
                </p>

                {/* Highlights */}
                <ul className="space-y-2 mb-4">
                  {exp.highlights.map((highlight, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-sm text-[#A6AEBC]"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#7B6CFF] mt-1.5 flex-shrink-0" />
                      {highlight}
                    </li>
                  ))}
                </ul>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 text-xs bg-white/5 text-[#64748b] rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Education Section */}
      <motion.div
        className="mt-12"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.4 }}
      >
        <h2 className="text-xl font-bold text-[#F2F4F8] mb-4">Education</h2>
        <div className="p-5 rounded-xl bg-white/[0.03] border border-white/5">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-lg bg-[#7B6CFF]/10 flex items-center justify-center">
              <Building2 className="w-5 h-5 text-[#7B6CFF]" />
            </div>
            <div>
              <h3 className="font-semibold text-[#F2F4F8]">
                B.S. Computer Science
              </h3>
              <p className="text-[#A6AEBC]">University of California, Berkeley</p>
              <p className="text-sm text-[#64748b] mt-1">2011 - 2015</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
