/**
 * Obsessions Museum App - Port 7000
 * Personal museum of favorite things
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Wrench, 
  BookOpen, 
  Film, 
  Music, 
  Utensils, 
  Plane, 
  Palette, 
  Gamepad2,
  Star,
  Search,
  X
} from 'lucide-react';
import { obsessionItems, getItemsByCategory } from '@/data/obsessions';
import type { ObsessionItem } from '@/types';

const categoryConfig = {
  tools: { icon: Wrench, label: 'Tools', color: 'from-blue-500 to-cyan-500' },
  books: { icon: BookOpen, label: 'Books', color: 'from-amber-500 to-orange-500' },
  movies: { icon: Film, label: 'Movies', color: 'from-purple-500 to-pink-500' },
  music: { icon: Music, label: 'Music', color: 'from-rose-500 to-red-500' },
  food: { icon: Utensils, label: 'Food', color: 'from-emerald-500 to-green-500' },
  travel: { icon: Plane, label: 'Travel', color: 'from-sky-500 to-blue-500' },
  design: { icon: Palette, label: 'Design', color: 'from-violet-500 to-purple-500' },
  games: { icon: Gamepad2, label: 'Games', color: 'from-indigo-500 to-blue-500' },
};

export const ObsessionsApp: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<ObsessionItem['category'] | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState<ObsessionItem | null>(null);

  const categories = Object.keys(categoryConfig) as ObsessionItem['category'][];

  const filteredItems = useMemo(() => {
    let items = selectedCategory 
      ? getItemsByCategory(selectedCategory) 
      : obsessionItems;
    
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      items = items.filter(
        (item) =>
          item.name.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query) ||
          item.story?.toLowerCase().includes(query)
      );
    }
    
    return items;
  }, [selectedCategory, searchQuery]);

  const renderStars = (rating: number) => {
    return Array(5)
      .fill(0)
      .map((_, i) => (
        <Star
          key={i}
          className={`w-3 h-3 ${i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-white/20'}`}
        />
      ));
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-white/5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-xl font-bold text-[#F2F4F8]">Obsessions Museum</h1>
            <p className="text-sm text-[#64748b]">{obsessionItems.length} items across {categories.length} categories</p>
          </div>
        </div>

        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748b]" />
          <input
            type="text"
            placeholder="Search obsessions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-lg text-[#F2F4F8] placeholder-[#64748b] focus:outline-none focus:border-[#7B6CFF] transition-colors text-sm"
          />
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`
              px-3 py-1.5 rounded-full text-xs font-medium transition-all
              ${selectedCategory === null 
                ? 'bg-[#7B6CFF] text-white' 
                : 'bg-white/5 text-[#A6AEBC] hover:bg-white/10'
              }
            `}
          >
            All
          </button>
          {categories.map((cat) => {
            const config = categoryConfig[cat];
            const Icon = config.icon;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(selectedCategory === cat ? null : cat)}
                className={`
                  flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all
                  ${selectedCategory === cat 
                    ? `bg-gradient-to-r ${config.color} text-white` 
                    : 'bg-white/5 text-[#A6AEBC] hover:bg-white/10'
                  }
                `}
              >
                <Icon className="w-3 h-3" />
                {config.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-4">
        {selectedCategory ? (
          // Category View
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              {(() => {
                const config = categoryConfig[selectedCategory];
                const Icon = config.icon;
                return (
                  <>
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${config.color} flex items-center justify-center`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-lg font-semibold text-[#F2F4F8]">{config.label}</h2>
                      <p className="text-sm text-[#64748b]">{getItemsByCategory(selectedCategory).length} items</p>
                    </div>
                  </>
                );
              })()}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {filteredItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => setSelectedItem(item)}
                  className="p-4 rounded-xl bg-white/[0.03] border border-white/5 hover:border-[#7B6CFF]/30 cursor-pointer transition-all group"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-[#F2F4F8] font-medium group-hover:text-[#7B6CFF] transition-colors">
                        {item.name}
                      </h3>
                      <p className="text-sm text-[#64748b] mt-1 line-clamp-2">{item.description}</p>
                    </div>
                    <div className="flex items-center gap-0.5 ml-3">
                      {renderStars(item.rating || 0)}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        ) : (
          // Museum Grid View
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {categories.map((cat, index) => {
              const config = categoryConfig[cat];
              const Icon = config.icon;
              const count = getItemsByCategory(cat).length;
              
              return (
                <motion.button
                  key={cat}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => setSelectedCategory(cat)}
                  className="group relative aspect-square rounded-2xl overflow-hidden"
                >
                  {/* Background */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${config.color} opacity-20 group-hover:opacity-30 transition-opacity`} />
                  <div className="absolute inset-0 bg-[#11141A]/80" />
                  
                  {/* Content */}
                  <div className="relative h-full flex flex-col items-center justify-center p-4">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${config.color} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-[#F2F4F8] font-medium">{config.label}</h3>
                    <p className="text-sm text-[#64748b]">{count} items</p>
                  </div>
                  
                  {/* Border */}
                  <div className="absolute inset-0 rounded-2xl border border-white/5 group-hover:border-[#7B6CFF]/30 transition-colors" />
                </motion.button>
              );
            })}
          </div>
        )}
      </div>

      {/* Item Detail Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg max-h-[80vh] overflow-auto rounded-2xl bg-[#11141A] border border-white/10 shadow-2xl"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b border-white/5">
                <div className="flex items-center gap-3">
                  {(() => {
                    const config = categoryConfig[selectedItem.category];
                    const Icon = config.icon;
                    return (
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${config.color} flex items-center justify-center`}>
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                    );
                  })()}
                  <div>
                    <h3 className="text-lg font-semibold text-[#F2F4F8]">{selectedItem.name}</h3>
                    <div className="flex items-center gap-1">
                      {renderStars(selectedItem.rating || 0)}
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedItem(null)}
                  className="p-2 rounded-lg hover:bg-white/10 transition-colors"
                >
                  <X className="w-5 h-5 text-[#64748b]" />
                </button>
              </div>

              {/* Content */}
              <div className="p-4 space-y-4">
                <div>
                  <p className="text-[#A6AEBC]">{selectedItem.description}</p>
                </div>
                
                {selectedItem.story && (
                  <div className="p-4 rounded-xl bg-white/5">
                    <h4 className="text-sm font-medium text-[#F2F4F8] mb-2">My Story</h4>
                    <p className="text-sm text-[#64748b]">{selectedItem.story}</p>
                  </div>
                )}

                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#64748b]">Added: {new Date(selectedItem.dateAdded).toLocaleDateString()}</span>
                  <span className="px-2 py-1 rounded-full bg-white/5 text-[#A6AEBC] text-xs capitalize">
                    {selectedItem.category}
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
