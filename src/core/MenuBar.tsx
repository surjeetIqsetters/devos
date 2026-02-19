/**
 * devOS Menu Bar Component
 * macOS-style menu bar with Apple logo, menus, and system status
 */

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Apple, 
  Wifi, 
  BatteryMedium,
  Volume2,
  Search,
} from 'lucide-react';
import { useOSStore } from './store';
import { apps } from './apps';

interface MenuItem {
  label: string;
  shortcut?: string;
  disabled?: boolean;
  separator?: boolean;
  action?: () => void;
}

interface Menu {
  label: string;
  items: MenuItem[];
}

export const MenuBar: React.FC = () => {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState(new Date());
  const { openSpotlight, openWindow, focusedWindowId, closeWindow, minimizeWindow, maximizeWindow } = useOSStore();

  const getAppById = (id: string) => apps.find(a => a.id === id);

  const menus: Menu[] = [
    {
      label: 'devOS',
      items: [
        { label: 'About This OS', action: () => {
          const about = getAppById('about');
          if (about) openWindow(about);
        }},
        { label: '', separator: true },
        { label: 'System Preferences...', shortcut: '⌘,', action: () => {
          const settings = getAppById('settings');
          if (settings) openWindow(settings);
        }},
        { label: '', separator: true },
        { label: 'Force Quit...', shortcut: '⌥⌘⎋', action: () => {} },
        { label: '', separator: true },
        { label: 'Sleep', action: () => {} },
        { label: 'Restart...', action: () => {} },
        { label: 'Shut Down...', action: () => {} },
        { label: '', separator: true },
        { label: 'Lock Screen', shortcut: '⌃⌘Q', action: () => {} },
        { label: 'Log Out...', shortcut: '⇧⌘Q', action: () => {} },
      ],
    },
    {
      label: 'File',
      items: [
        { label: 'New Window', shortcut: '⌘N', action: () => {
          const about = getAppById('about');
          if (about) openWindow(about);
        }},
        { label: 'New Tab', shortcut: '⌘T', action: () => {} },
        { label: '', separator: true },
        { label: 'Open...', shortcut: '⌘O', action: () => {} },
        { label: 'Open Recent', disabled: true },
        { label: '', separator: true },
        { label: 'Close Window', shortcut: '⌘W', action: () => {
          if (focusedWindowId) closeWindow(focusedWindowId);
        }},
        { label: 'Close All', shortcut: '⌥⌘W', action: () => {} },
        { label: '', separator: true },
        { label: 'Save', shortcut: '⌘S', action: () => {} },
        { label: 'Save As...', shortcut: '⇧⌘S', action: () => {} },
      ],
    },
    {
      label: 'Edit',
      items: [
        { label: 'Undo', shortcut: '⌘Z', action: () => {} },
        { label: 'Redo', shortcut: '⇧⌘Z', action: () => {} },
        { label: '', separator: true },
        { label: 'Cut', shortcut: '⌘X', action: () => {} },
        { label: 'Copy', shortcut: '⌘C', action: () => {} },
        { label: 'Paste', shortcut: '⌘V', action: () => {} },
        { label: 'Select All', shortcut: '⌘A', action: () => {} },
        { label: '', separator: true },
        { label: 'Find', shortcut: '⌘F', action: () => {} },
      ],
    },
    {
      label: 'View',
      items: [
        { label: 'Enter Full Screen', shortcut: '⌃⌘F', action: () => {
          if (focusedWindowId) maximizeWindow(focusedWindowId);
        }},
        { label: 'Show All Windows', shortcut: '⌃↑', action: () => {} },
        { label: '', separator: true },
        { label: 'Minimize Window', shortcut: '⌘M', action: () => {
          if (focusedWindowId) minimizeWindow(focusedWindowId);
        }},
        { label: 'Zoom', action: () => {
          if (focusedWindowId) maximizeWindow(focusedWindowId);
        }},
      ],
    },
    {
      label: 'Portfolio',
      items: [
        { label: 'About', action: () => {
          const about = getAppById('about');
          if (about) openWindow(about);
        }},
        { label: 'Experience', action: () => {
          const experience = getAppById('experience');
          if (experience) openWindow(experience);
        }},
        { label: 'Projects', action: () => {
          const projects = getAppById('projects');
          if (projects) openWindow(projects);
        }},
        { label: '', separator: true },
        { label: 'GitHub Profile', action: () => {
          const github = getAppById('github');
          if (github) openWindow(github);
        }},
        { label: 'Tech Stack', action: () => {
          const techstack = getAppById('techstack');
          if (techstack) openWindow(techstack);
        }},
        { label: '', separator: true },
        { label: 'Contact', action: () => {
          const contact = getAppById('contact');
          if (contact) openWindow(contact);
        }},
      ],
    },
    {
      label: 'Terminal',
      items: [
        { label: 'New Terminal', shortcut: '⌘N', action: () => {
          const terminal = getAppById('terminal');
          if (terminal) openWindow(terminal);
        }},
        { label: 'New Terminal Tab', shortcut: '⌘T', action: () => {} },
        { label: '', separator: true },
        { label: 'Clear', shortcut: '⌘K', action: () => {} },
      ],
    },
    {
      label: 'Help',
      items: [
        { label: 'devOS Help', action: () => {} },
        { label: '', separator: true },
        { label: 'Keyboard Shortcuts', action: () => {} },
        { label: 'What\'s New', action: () => {} },
      ],
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleClick = () => setActiveMenu(null);
    if (activeMenu) {
      window.addEventListener('click', handleClick);
      return () => window.removeEventListener('click', handleClick);
    }
  }, [activeMenu]);

  const handleMenuClick = useCallback((e: React.MouseEvent, menuLabel: string) => {
    e.stopPropagation();
    setActiveMenu(activeMenu === menuLabel ? null : menuLabel);
  }, [activeMenu]);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div 
      className="fixed top-0 left-0 right-0 h-8 z-[600] flex items-center justify-between px-4"
      style={{
        background: 'rgba(11, 13, 16, 0.65)',
        backdropFilter: 'blur(20px) saturate(180%)',
        WebkitBackdropFilter: 'blur(20px) saturate(180%)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
      }}
    >
      <div className="flex items-center gap-1">
        <motion.button
          className="p-1.5 rounded hover:bg-white/10 transition-colors"
          whileTap={{ scale: 0.95 }}
          onClick={(e) => handleMenuClick(e, 'apple')}
        >
          <Apple className="w-4 h-4 text-[#F2F4F8]" />
        </motion.button>

        <span className="ml-2 text-sm font-semibold text-[#F2F4F8]">
          devOS
        </span>

        {menus.map((menu) => (
          <div key={menu.label} className="relative">
            <motion.button
              className={`
                px-3 py-1 text-sm rounded transition-colors
                ${activeMenu === menu.label ? 'bg-[#7B6CFF] text-white' : 'text-[#F2F4F8] hover:bg-white/10'}
              `}
              whileTap={{ scale: 0.98 }}
              onClick={(e) => handleMenuClick(e, menu.label)}
            >
              {menu.label}
            </motion.button>

            <AnimatePresence>
              {activeMenu === menu.label && (
                <motion.div
                  className="absolute top-full left-0 mt-1 min-w-[200px] py-1 rounded-lg overflow-hidden"
                  style={{
                    background: 'rgba(17, 20, 26, 0.95)',
                    backdropFilter: 'blur(20px) saturate(180%)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    boxShadow: '0 16px 48px rgba(0,0,0,0.5)',
                  }}
                  initial={{ opacity: 0, y: -5, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -5, scale: 0.98 }}
                  transition={{ duration: 0.1 }}
                >
                  {menu.items.map((item, index) => (
                    item.separator ? (
                      <div 
                        key={`sep-${index}`} 
                        className="my-1 h-px bg-white/10"
                      />
                    ) : (
                      <button
                        key={item.label}
                        className={`
                          w-full px-4 py-1.5 text-left text-sm flex items-center justify-between
                          ${item.disabled 
                            ? 'text-[#64748b] cursor-not-allowed' 
                            : 'text-[#F2F4F8] hover:bg-[#7B6CFF] hover:text-white'
                          }
                        `}
                        disabled={item.disabled}
                        onClick={() => {
                          item.action?.();
                          setActiveMenu(null);
                        }}
                      >
                        <span>{item.label}</span>
                        {item.shortcut && (
                          <span className="text-xs opacity-60 ml-4">
                            {item.shortcut}
                          </span>
                        )}
                      </button>
                    )
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <motion.button
          className="p-1 rounded hover:bg-white/10 transition-colors"
          whileTap={{ scale: 0.95 }}
          onClick={openSpotlight}
        >
          <Search className="w-4 h-4 text-[#F2F4F8]" />
        </motion.button>

        <Wifi className="w-4 h-4 text-[#F2F4F8]" />

        <div className="flex items-center gap-1">
          <BatteryMedium className="w-5 h-5 text-[#F2F4F8]" />
          <span className="text-xs text-[#F2F4F8]">87%</span>
        </div>

        <Volume2 className="w-4 h-4 text-[#F2F4F8]" />

        <div className="flex items-center gap-2 text-sm text-[#F2F4F8]">
          <span>{formatDate(currentTime)}</span>
          <span>{formatTime(currentTime)}</span>
        </div>
      </div>
    </div>
  );
};
