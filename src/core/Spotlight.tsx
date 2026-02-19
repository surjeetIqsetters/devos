/**
 * devOS Spotlight Search Component
 * Cmd+K search interface for apps, files, and commands
 */

import React, { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, File, Folder, Cpu, Mail, User, Briefcase, Terminal } from 'lucide-react';
import { useOSStore } from './store';
import { apps } from './apps';
import type { SpotlightItem } from '@/types';

export const Spotlight: React.FC = () => {
  const { isSpotlightOpen, closeSpotlight, spotlightQuery, setSpotlightQuery } = useOSStore();
  const inputRef = useRef<HTMLInputElement>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);

  // Generate search items
  const searchItems: SpotlightItem[] = useMemo(() => {
    const items: SpotlightItem[] = [
      // Apps
      ...apps.map((app) => ({
        id: `app-${app.id}`,
        title: app.name,
        subtitle: 'Application',
        icon: app.icon,
        type: 'app' as const,
        action: () => {
          const { openWindow } = useOSStore.getState();
          openWindow(app);
        },
      })),
      // Commands
      {
        id: 'cmd-terminal',
        title: 'Open Terminal',
        subtitle: 'Command',
        icon: 'terminal',
        type: 'command' as const,
        action: () => {
          const terminalApp = apps.find((a) => a.id === 'terminal');
          if (terminalApp) {
            const { openWindow } = useOSStore.getState();
            openWindow(terminalApp);
          }
        },
      },
      {
        id: 'cmd-settings',
        title: 'Open Settings',
        subtitle: 'Command',
        icon: 'settings',
        type: 'command' as const,
        action: () => {
          const settingsApp = apps.find((a) => a.id === 'settings');
          if (settingsApp) {
            const { openWindow } = useOSStore.getState();
            openWindow(settingsApp);
          }
        },
      },
      {
        id: 'cmd-close-all',
        title: 'Close All Windows',
        subtitle: 'Command',
        icon: 'x',
        type: 'command' as const,
        action: () => {
          const { closeAllWindows } = useOSStore.getState();
          closeAllWindows();
        },
      },
    ];

    // Filter by query
    if (!spotlightQuery) return items;
    
    const lowerQuery = spotlightQuery.toLowerCase();
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(lowerQuery) ||
        item.subtitle?.toLowerCase().includes(lowerQuery)
    );
  }, [spotlightQuery]);

  // Filtered results
  const results = useMemo(() => {
    if (!spotlightQuery) return searchItems.slice(0, 8);
    return searchItems;
  }, [searchItems, spotlightQuery]);

  // Focus input when opened
  useEffect(() => {
    if (isSpotlightOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      setSelectedIndex(0);
    }
  }, [isSpotlightOpen]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isSpotlightOpen) return;

      switch (e.key) {
        case 'ArrowDown':
          e.preventDefault();
          setSelectedIndex((prev) => (prev + 1) % results.length);
          break;
        case 'ArrowUp':
          e.preventDefault();
          setSelectedIndex((prev) => (prev - 1 + results.length) % results.length);
          break;
        case 'Enter':
          e.preventDefault();
          if (results[selectedIndex]) {
            results[selectedIndex].action();
            closeSpotlight();
          }
          break;
        case 'Escape':
          e.preventDefault();
          closeSpotlight();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSpotlightOpen, results, selectedIndex, closeSpotlight]);

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setSpotlightQuery(e.target.value);
    setSelectedIndex(0);
  }, [setSpotlightQuery]);

  const getIcon = (iconName: string) => {
    const iconProps = { className: 'w-5 h-5 text-[#A6AEBC]' };
    switch (iconName) {
      case 'user': return <User {...iconProps} />;
      case 'briefcase': return <Briefcase {...iconProps} />;
      case 'folder': return <Folder {...iconProps} />;
      case 'github': return <File {...iconProps} />;
      case 'cpu': return <Cpu {...iconProps} />;
      case 'mail': return <Mail {...iconProps} />;
      case 'terminal': return <Terminal {...iconProps} />;
      default: return <File {...iconProps} />;
    }
  };

  return (
    <AnimatePresence>
      {isSpotlightOpen && (
        <motion.div
          className="fixed inset-0 z-[700] flex items-start justify-center pt-[20vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeSpotlight}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/40" />

          {/* Spotlight Panel */}
          <motion.div
            className="relative w-full max-w-[640px] mx-4 overflow-hidden"
            style={{
              background: 'rgba(17, 20, 26, 0.95)',
              backdropFilter: 'blur(30px) saturate(180%)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '16px',
              boxShadow: '0 32px 96px rgba(0,0,0,0.6)',
            }}
            initial={{ opacity: 0, scale: 0.96, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -20 }}
            transition={{ duration: 0.2, ease: [0.22, 0.61, 0.35, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 px-4 py-4 border-b border-white/5">
              <Search className="w-6 h-6 text-[#7B6CFF]" />
              <input
                ref={inputRef}
                type="text"
                value={spotlightQuery}
                onChange={handleInputChange}
                placeholder="Search apps, commands, files..."
                className="flex-1 bg-transparent text-lg text-[#F2F4F8] placeholder-[#64748b] outline-none"
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="off"
                spellCheck="false"
              />
              <div className="flex items-center gap-1 text-xs text-[#64748b]">
                <kbd className="px-2 py-1 bg-white/5 rounded">ESC</kbd>
                <span>to close</span>
              </div>
            </div>

            {/* Results */}
            <div className="max-h-[400px] overflow-auto">
              {results.length === 0 ? (
                <div className="px-4 py-8 text-center text-[#64748b]">
                  No results found for &quot;{spotlightQuery}&quot;
                </div>
              ) : (
                <div className="py-2">
                  {results.map((item, index) => (
                    <motion.button
                      key={item.id}
                      className={`
                        w-full px-4 py-3 flex items-center gap-3 text-left transition-colors
                        ${index === selectedIndex ? 'bg-[#7B6CFF]' : 'hover:bg-white/5'}
                      `}
                      onClick={() => {
                        item.action();
                        closeSpotlight();
                      }}
                      onMouseEnter={() => setSelectedIndex(index)}
                    >
                      <div className={`
                        w-10 h-10 rounded-lg flex items-center justify-center
                        ${index === selectedIndex ? 'bg-white/20' : 'bg-white/5'}
                      `}>
                        {getIcon(item.icon || 'file')}
                      </div>
                      <div className="flex-1">
                        <div className={`text-sm font-medium ${index === selectedIndex ? 'text-white' : 'text-[#F2F4F8]'}`}>
                          {item.title}
                        </div>
                        <div className={`text-xs ${index === selectedIndex ? 'text-white/70' : 'text-[#64748b]'}`}>
                          {item.subtitle}
                        </div>
                      </div>
                      {index === selectedIndex && (
                        <kbd className="px-2 py-1 text-xs bg-white/20 rounded text-white">
                          ↵
                        </kbd>
                      )}
                    </motion.button>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="px-4 py-2 bg-white/[0.02] border-t border-white/5 flex items-center justify-between text-xs text-[#64748b]">
              <div className="flex items-center gap-4">
                <span>{results.length} results</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1">
                  <kbd className="px-1.5 py-0.5 bg-white/5 rounded">↑↓</kbd>
                  to navigate
                </span>
                <span className="flex items-center gap-1">
                  <kbd className="px-1.5 py-0.5 bg-white/5 rounded">↵</kbd>
                  to select
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
