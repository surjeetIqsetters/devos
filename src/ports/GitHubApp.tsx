/**
 * GitHub App - Port 3004
 * GitHub profile and contribution stats
 */

import React from 'react';
import { motion } from 'framer-motion';
import { Github, Star, GitFork, Users, BookOpen, Calendar, ExternalLink } from 'lucide-react';

export const GitHubApp: React.FC = () => {
  // Generate contribution grid data
  const generateContributions = () => {
    const weeks = 52;
    const days = 7;
    const contributions = [];
    
    for (let w = 0; w < weeks; w++) {
      const week = [];
      for (let d = 0; d < days; d++) {
        // Random contribution level (0-4)
        const level = Math.random() > 0.6 ? Math.floor(Math.random() * 4) + 1 : 0;
        week.push(level);
      }
      contributions.push(week);
    }
    return contributions;
  };

  const contributions = generateContributions();
  
  const getContributionColor = (level: number) => {
    const colors = [
      'rgba(255,255,255,0.05)',
      'rgba(123, 108, 255, 0.3)',
      'rgba(123, 108, 255, 0.5)',
      'rgba(123, 108, 255, 0.7)',
      'rgba(123, 108, 255, 0.9)',
    ];
    return colors[level];
  };

  const stats = [
    { label: 'Repositories', value: '42', icon: BookOpen },
    { label: 'Stars Earned', value: '3.2k', icon: Star },
    { label: 'Contributions', value: '1,847', icon: Calendar },
    { label: 'Followers', value: '1,234', icon: Users },
  ];

  const languages = [
    { name: 'TypeScript', percentage: 45, color: '#3178c6' },
    { name: 'JavaScript', percentage: 25, color: '#f7df1e' },
    { name: 'CSS', percentage: 15, color: '#563d7c' },
    { name: 'Python', percentage: 10, color: '#3572A5' },
    { name: 'Other', percentage: 5, color: '#8b949e' },
  ];

  return (
    <div className="p-6 h-full overflow-auto">
      {/* Header */}
      <motion.div
        className="flex items-start gap-4 mb-8"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#7B6CFF] to-[#4f46e5] flex items-center justify-center">
          <Github className="w-8 h-8 text-white" />
        </div>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-[#F2F4F8] mb-1">alexdev</h1>
          <p className="text-[#A6AEBC] mb-3">
            Creative frontend engineer building delightful web experiences
          </p>
          <a
            href="https://github.com/alexdev"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 text-[#F2F4F8] rounded-lg hover:bg-[#7B6CFF] transition-colors text-sm"
          >
            <ExternalLink className="w-4 h-4" />
            View Profile
          </a>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.4 }}
      >
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="p-4 rounded-xl bg-white/[0.03] border border-white/5 text-center"
          >
            <stat.icon className="w-5 h-5 text-[#7B6CFF] mx-auto mb-2" />
            <div className="text-2xl font-bold text-[#F2F4F8]">{stat.value}</div>
            <div className="text-xs text-[#64748b]">{stat.label}</div>
          </div>
        ))}
      </motion.div>

      {/* Contribution Graph */}
      <motion.div
        className="mb-8"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.4 }}
      >
        <h2 className="text-lg font-semibold text-[#F2F4F8] mb-4">
          Contribution Graph
        </h2>
        <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5 overflow-x-auto">
          <div className="flex gap-1">
            {contributions.map((week, weekIndex) => (
              <div key={weekIndex} className="flex flex-col gap-1">
                {week.map((level, dayIndex) => (
                  <div
                    key={dayIndex}
                    className="w-3 h-3 rounded-sm"
                    style={{ backgroundColor: getContributionColor(level) }}
                    title={`${level} contributions`}
                  />
                ))}
              </div>
            ))}
          </div>
          <div className="flex items-center justify-end gap-2 mt-4 text-xs text-[#64748b]">
            <span>Less</span>
            {[0, 1, 2, 3, 4].map((level) => (
              <div
                key={level}
                className="w-3 h-3 rounded-sm"
                style={{ backgroundColor: getContributionColor(level) }}
              />
            ))}
            <span>More</span>
          </div>
        </div>
      </motion.div>

      {/* Language Distribution */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.4 }}
      >
        <h2 className="text-lg font-semibold text-[#F2F4F8] mb-4">
          Language Distribution
        </h2>
        <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
          {/* Bar */}
          <div className="flex h-3 rounded-full overflow-hidden mb-4">
            {languages.map((lang) => (
              <div
                key={lang.name}
                style={{
                  width: `${lang.percentage}%`,
                  backgroundColor: lang.color,
                }}
                title={`${lang.name}: ${lang.percentage}%`}
              />
            ))}
          </div>
          
          {/* Legend */}
          <div className="flex flex-wrap gap-4">
            {languages.map((lang) => (
              <div key={lang.name} className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: lang.color }}
                />
                <span className="text-sm text-[#A6AEBC]">{lang.name}</span>
                <span className="text-sm text-[#64748b]">{lang.percentage}%</span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Pinned Repos */}
      <motion.div
        className="mt-8"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.4 }}
      >
        <h2 className="text-lg font-semibold text-[#F2F4F8] mb-4">
          Pinned Repositories
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { name: 'orbit-dashboard', desc: 'Real-time analytics dashboard', stars: 2347, forks: 456, lang: 'TypeScript' },
            { name: 'nebula-ui', desc: 'Modern React component library', stars: 5623, forks: 892, lang: 'TypeScript' },
            { name: 'aurora-editor', desc: 'Browser-based markdown workspace', stars: 3421, forks: 567, lang: 'TypeScript' },
            { name: 'vertex-3d', desc: 'Web-based 3D modeling tool', stars: 2891, forks: 423, lang: 'JavaScript' },
          ].map((repo) => (
            <div
              key={repo.name}
              className="p-4 rounded-xl bg-white/[0.03] border border-white/5 hover:border-[#7B6CFF]/30 transition-colors"
            >
              <div className="flex items-center gap-2 mb-2">
                <BookOpen className="w-4 h-4 text-[#7B6CFF]" />
                <span className="font-medium text-[#7B6CFF]">{repo.name}</span>
              </div>
              <p className="text-sm text-[#A6AEBC] mb-3">{repo.desc}</p>
              <div className="flex items-center gap-4 text-xs text-[#64748b]">
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-[#3178c6]" />
                  {repo.lang}
                </span>
                <span className="flex items-center gap-1">
                  <Star className="w-3.5 h-3.5" />
                  {repo.stars.toLocaleString()}
                </span>
                <span className="flex items-center gap-1">
                  <GitFork className="w-3.5 h-3.5" />
                  {repo.forks.toLocaleString()}
                </span>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};
