/**
 * Timeline OS App - Port 6000
 * Interactive timeline of career and life events
 */

import React, { useState, useMemo, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Calendar, 
  Briefcase, 
  Book, 
  Award, 
  Heart, 
  Rocket, 
  Code, 
  Star,
  Map,
  Search,
  Filter,
  ChevronLeft,
  ChevronRight,
  Clock
} from 'lucide-react';
import { timelineEvents, getAllYears, getAllCategories } from '@/data/timeline';
import type { TimelineEvent } from '@/types';

const categoryIcons = {
  milestone: Star,
  project: Rocket,
  learning: Book,
  work: Briefcase,
  personal: Heart,
  award: Award,
};

const categoryColors = {
  milestone: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  project: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  learning: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  work: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  personal: 'bg-rose-500/20 text-rose-400 border-rose-500/30',
  award: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
};

export const TimelineApp: React.FC = () => {
  const [selectedYear, setSelectedYear] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const scrollRef = useRef<HTMLDivElement>(null);

  const years = getAllYears();
  const categories = getAllCategories();

  const filteredEvents = useMemo(() => {
    return timelineEvents.filter((event) => {
      const matchesYear = selectedYear ? event.year === selectedYear : true;
      const matchesCategory = selectedCategory ? event.category === selectedCategory : true;
      const matchesSearch = searchQuery
        ? event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          event.description.toLowerCase().includes(searchQuery.toLowerCase())
        : true;
      return matchesYear && matchesCategory && matchesSearch;
    });
  }, [selectedYear, selectedCategory, searchQuery]);

  const eventsByYear = useMemo(() => {
    const grouped: Record<number, TimelineEvent[]> = {};
    filteredEvents.forEach((event) => {
      if (!grouped[event.year]) grouped[event.year] = [];
      grouped[event.year].push(event);
    });
    return grouped;
  }, [filteredEvents]);

  const scrollToYear = (direction: 'prev' | 'next') => {
    if (!selectedYear) return;
    const currentIndex = years.indexOf(selectedYear);
    const newIndex = direction === 'prev' ? currentIndex + 1 : currentIndex - 1;
    if (newIndex >= 0 && newIndex < years.length) {
      setSelectedYear(years[newIndex]);
    }
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-white/5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-xl font-bold text-[#F2F4F8]">Timeline OS</h1>
            <p className="text-sm text-[#64748b]">{timelineEvents.length} events across {years.length} years</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setViewMode(viewMode === 'list' ? 'grid' : 'list')}
              className="p-2 rounded-lg bg-white/5 text-[#A6AEBC] hover:text-[#F2F4F8] hover:bg-white/10 transition-colors"
            >
              {viewMode === 'list' ? <Calendar className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-wrap gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748b]" />
            <input
              type="text"
              placeholder="Search events..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-lg text-[#F2F4F8] placeholder-[#64748b] focus:outline-none focus:border-[#7B6CFF] transition-colors text-sm"
            />
          </div>

          {/* Year Filter */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => scrollToYear('prev')}
              disabled={!selectedYear || years.indexOf(selectedYear) === years.length - 1}
              className="p-2 rounded-lg bg-white/5 text-[#A6AEBC] hover:text-[#F2F4F8] hover:bg-white/10 transition-colors disabled:opacity-30"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <select
              value={selectedYear || ''}
              onChange={(e) => setSelectedYear(e.target.value ? parseInt(e.target.value) : null)}
              className="px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-[#F2F4F8] focus:outline-none focus:border-[#7B6CFF] transition-colors text-sm"
            >
              <option value="">All Years</option>
              {years.map((year) => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
            <button
              onClick={() => scrollToYear('next')}
              disabled={!selectedYear || years.indexOf(selectedYear) === 0}
              className="p-2 rounded-lg bg-white/5 text-[#A6AEBC] hover:text-[#F2F4F8] hover:bg-white/10 transition-colors disabled:opacity-30"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Category Filter */}
          <select
            value={selectedCategory || ''}
            onChange={(e) => setSelectedCategory(e.target.value || null)}
            className="px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-[#F2F4F8] focus:outline-none focus:border-[#7B6CFF] transition-colors text-sm"
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat.charAt(0).toUpperCase() + cat.slice(1)}</option>
            ))}
          </select>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2 mt-3">
          {categories.map((cat) => {
            const Icon = categoryIcons[cat as keyof typeof categoryIcons] || Star;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(selectedCategory === cat ? null : cat)}
                className={`
                  flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all
                  ${selectedCategory === cat 
                    ? categoryColors[cat as keyof typeof categoryColors] 
                    : 'bg-white/5 text-[#64748b] hover:bg-white/10'
                  }
                `}
              >
                <Icon className="w-3 h-3" />
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            );
          })}
        </div>
      </div>

      {/* Timeline Content */}
      <div ref={scrollRef} className="flex-1 overflow-auto p-4">
        {viewMode === 'list' ? (
          <div className="space-y-8">
            {Object.entries(eventsByYear)
              .sort(([a], [b]) => parseInt(b) - parseInt(a))
              .map(([year, events]) => (
                <div key={year} className="relative">
                  {/* Year Header */}
                  <div className="sticky top-0 z-10 flex items-center gap-4 mb-4 bg-[#11141A]/80 backdrop-blur-sm py-2">
                    <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#7B6CFF] to-[#4f46e5] flex items-center justify-center">
                      <span className="text-xl font-bold text-white">{year}</span>
                    </div>
                    <div className="flex-1 h-px bg-white/10" />
                    <span className="text-sm text-[#64748b]">{events.length} events</span>
                  </div>

                  {/* Events */}
                  <div className="space-y-3 pl-8 border-l-2 border-white/5 ml-8">
                    {events.map((event, index) => {
                      const Icon = categoryIcons[event.category] || Star;
                      return (
                        <motion.div
                          key={event.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                          className="relative group"
                        >
                          {/* Dot */}
                          <div className={`
                            absolute -left-[41px] top-4 w-5 h-5 rounded-full border-2 
                            ${categoryColors[event.category].split(' ')[2]}
                            bg-[#11141A] flex items-center justify-center
                          `}>
                            <Icon className="w-2.5 h-2.5" />
                          </div>

                          {/* Card */}
                          <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5 hover:border-[#7B6CFF]/30 transition-all group-hover:bg-white/[0.05]">
                            <div className="flex items-start justify-between gap-4">
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                  <span className="text-xs text-[#64748b]">
                                    {new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                  </span>
                                  <span className={`
                                    px-2 py-0.5 rounded-full text-[10px] font-medium uppercase tracking-wider
                                    ${categoryColors[event.category]}
                                  `}>
                                    {event.category}
                                  </span>
                                </div>
                                <h3 className="text-[#F2F4F8] font-medium mb-1">{event.title}</h3>
                                <p className="text-sm text-[#A6AEBC]">{event.description}</p>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {filteredEvents.map((event, index) => {
              const Icon = categoryIcons[event.category] || Star;
              return (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.02 }}
                  className="p-4 rounded-xl bg-white/[0.03] border border-white/5 hover:border-[#7B6CFF]/30 transition-all"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${categoryColors[event.category].split(' ')[0]}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-xs text-[#64748b]">{event.year}</span>
                  </div>
                  <h3 className="text-sm text-[#F2F4F8] font-medium mb-1 line-clamp-2">{event.title}</h3>
                  <p className="text-xs text-[#64748b] line-clamp-2">{event.description}</p>
                </motion.div>
              );
            })}
          </div>
        )}

        {filteredEvents.length === 0 && (
          <div className="text-center py-12 text-[#64748b]">
            <Filter className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>No events found matching your criteria.</p>
          </div>
        )}
      </div>

      {/* Stats Footer */}
      <div className="p-4 border-t border-white/5 bg-white/[0.02]">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-4">
            <span className="text-[#64748b]">Total Events: <span className="text-[#F2F4F8]">{timelineEvents.length}</span></span>
            <span className="text-[#64748b]">Filtered: <span className="text-[#F2F4F8]">{filteredEvents.length}</span></span>
          </div>
          <div className="flex items-center gap-2">
            {selectedYear && (
              <button
                onClick={() => setSelectedYear(null)}
                className="text-xs text-[#7B6CFF] hover:underline"
              >
                Clear year filter
              </button>
            )}
            {selectedCategory && (
              <button
                onClick={() => setSelectedCategory(null)}
                className="text-xs text-[#7B6CFF] hover:underline"
              >
                Clear category filter
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
