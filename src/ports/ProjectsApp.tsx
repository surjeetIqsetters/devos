/**
 * Projects App - Port 3003
 * Portfolio of projects with filtering and search
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, Star, GitFork, Eye, Search, Filter } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  thumbnail: string;
  tags: string[];
  category: 'web' | 'mobile' | 'tool' | 'experiment';
  links: {
    demo?: string;
    github?: string;
  };
  stats: {
    stars: number;
    forks: number;
    views: string;
  };
  featured: boolean;
}

const projects: Project[] = [
  {
    id: '1',
    title: 'Orbit Dashboard',
    description: 'Real-time analytics dashboard with beautiful data visualizations.',
    longDescription: 'A comprehensive analytics platform featuring real-time data streaming, interactive charts, and customizable dashboards. Built with performance and accessibility in mind.',
    thumbnail: 'orbit',
    tags: ['React', 'D3.js', 'WebSocket', 'TypeScript'],
    category: 'web',
    links: {
      demo: 'https://orbit-demo.dev',
      github: 'https://github.com/alex/orbit',
    },
    stats: {
      stars: 2347,
      forks: 456,
      views: '125K',
    },
    featured: true,
  },
  {
    id: '2',
    title: 'Meridian Maps',
    description: 'Interactive map exploration with 3D terrain visualization.',
    longDescription: 'Explore the world with stunning 3D terrain visualization, custom markers, and real-time location tracking. Perfect for travel planning and geographic data analysis.',
    thumbnail: 'meridian',
    tags: ['Three.js', 'Mapbox', 'React', 'WebGL'],
    category: 'web',
    links: {
      demo: 'https://meridian.dev',
      github: 'https://github.com/alex/meridian',
    },
    stats: {
      stars: 1892,
      forks: 234,
      views: '89K',
    },
    featured: true,
  },
  {
    id: '3',
    title: 'Aurora Editor',
    description: 'Browser-based markdown workspace with live preview.',
    longDescription: 'A powerful markdown editor with live preview, syntax highlighting, and cloud sync. Features include collaborative editing, version history, and export to multiple formats.',
    thumbnail: 'aurora',
    tags: ['TypeScript', 'Monaco Editor', 'Yjs', 'PWA'],
    category: 'tool',
    links: {
      demo: 'https://aurora.dev',
      github: 'https://github.com/alex/aurora',
    },
    stats: {
      stars: 3421,
      forks: 567,
      views: '210K',
    },
    featured: true,
  },
  {
    id: '4',
    title: 'Nebula UI',
    description: 'A modern React component library with 50+ components.',
    longDescription: 'A comprehensive UI component library built with React, TypeScript, and Tailwind CSS. Features dark mode, accessibility, and full customization.',
    thumbnail: 'nebula',
    tags: ['React', 'Tailwind', 'Storybook', 'Radix'],
    category: 'tool',
    links: {
      demo: 'https://nebula-ui.dev',
      github: 'https://github.com/alex/nebula',
    },
    stats: {
      stars: 5623,
      forks: 892,
      views: '340K',
    },
    featured: false,
  },
  {
    id: '5',
    title: 'Pulse Chat',
    description: 'Real-time messaging app with end-to-end encryption.',
    longDescription: 'A secure messaging platform with real-time sync, file sharing, and video calls. Built with privacy as the top priority.',
    thumbnail: 'pulse',
    tags: ['React Native', 'Firebase', 'WebRTC', 'Node.js'],
    category: 'mobile',
    links: {
      demo: 'https://pulse-chat.dev',
      github: 'https://github.com/alex/pulse',
    },
    stats: {
      stars: 1234,
      forks: 198,
      views: '67K',
    },
    featured: false,
  },
  {
    id: '6',
    title: 'Vertex 3D',
    description: 'Web-based 3D modeling and rendering tool.',
    longDescription: 'Create stunning 3D models directly in your browser. Features include procedural generation, material editing, and export to popular formats.',
    thumbnail: 'vertex',
    tags: ['Three.js', 'WebGL', 'GLSL', 'React'],
    category: 'experiment',
    links: {
      demo: 'https://vertex-3d.dev',
      github: 'https://github.com/alex/vertex',
    },
    stats: {
      stars: 2891,
      forks: 423,
      views: '156K',
    },
    featured: false,
  },
];

const categories = [
  { id: 'all', label: 'All Projects' },
  { id: 'web', label: 'Web Apps' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'tool', label: 'Tools' },
  { id: 'experiment', label: 'Experiments' },
];

export const ProjectsApp: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = projects.filter((project) => {
    const matchesCategory = activeCategory === 'all' || project.category === activeCategory;
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-white/5">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <h1 className="text-2xl font-bold text-[#F2F4F8] mb-2">Projects</h1>
          <p className="text-[#A6AEBC]">
            A collection of my work, side projects, and experiments.
          </p>
        </motion.div>

        {/* Search & Filter */}
        <motion.div
          className="flex flex-wrap gap-4 mt-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.4 }}
        >
          {/* Search */}
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748b]" />
            <input
              type="text"
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-lg text-[#F2F4F8] placeholder-[#64748b] focus:outline-none focus:border-[#7B6CFF] transition-colors"
            />
          </div>

          {/* Category Filter */}
          <div className="flex gap-1 p-1 bg-white/5 rounded-lg">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`
                  px-3 py-1.5 text-sm rounded-md transition-colors
                  ${activeCategory === cat.id
                    ? 'bg-[#7B6CFF] text-white'
                    : 'text-[#A6AEBC] hover:text-[#F2F4F8]'
                  }
                `}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Projects Grid */}
      <div className="flex-1 overflow-auto p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ delay: index * 0.05, duration: 0.3 }}
                className="group p-5 rounded-xl bg-white/[0.03] border border-white/5 hover:border-[#7B6CFF]/30 transition-all"
              >
                {/* Thumbnail Placeholder */}
                <div className="h-32 rounded-lg bg-gradient-to-br from-[#7B6CFF]/20 to-[#4f46e5]/20 mb-4 flex items-center justify-center">
                  <span className="text-4xl font-bold text-[#7B6CFF]/30">
                    {project.title[0]}
                  </span>
                </div>

                {/* Header */}
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-lg font-semibold text-[#F2F4F8] group-hover:text-[#7B6CFF] transition-colors">
                    {project.title}
                  </h3>
                  <div className="flex gap-2">
                    {project.links.github && (
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-md bg-white/5 text-[#A6AEBC] hover:text-[#F2F4F8] hover:bg-white/10 transition-colors"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    )}
                    {project.links.demo && (
                      <a
                        href={project.links.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-md bg-white/5 text-[#A6AEBC] hover:text-[#F2F4F8] hover:bg-white/10 transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-[#A6AEBC] mb-4 line-clamp-2">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 text-xs bg-white/5 text-[#64748b] rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Stats */}
                <div className="flex items-center gap-4 text-xs text-[#64748b]">
                  <span className="flex items-center gap-1">
                    <Star className="w-3.5 h-3.5" />
                    {project.stats.stars.toLocaleString()}
                  </span>
                  <span className="flex items-center gap-1">
                    <GitFork className="w-3.5 h-3.5" />
                    {project.stats.forks.toLocaleString()}
                  </span>
                  <span className="flex items-center gap-1">
                    <Eye className="w-3.5 h-3.5" />
                    {project.stats.views}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-12 text-[#64748b]">
            <Filter className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>No projects found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};
