/**
 * devOS Dock Component
 * macOS-style dock with app icons, magnification, and bounce animations
 */

import React, { useState, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useOSStore } from './store';
import { apps } from './apps';
import type { AppDefinition } from '@/types';

export const Dock: React.FC = () => {
  const dockRef = useRef<HTMLDivElement>(null);
  const [hoveredApp, setHoveredApp] = useState<string | null>(null);
  const [mouseX, setMouseX] = useState<number | null>(null);
  
  const { 
    focusWindow, 
    getWindowsByApp,
    isAppOpen,
    openWindow,
    restoreWindow,
  } = useOSStore();

  const getIconScale = useCallback((index: number) => {
    if (mouseX === null || hoveredApp === null) return 1;
    
    const dockRect = dockRef.current?.getBoundingClientRect();
    if (!dockRect) return 1;
    
    const iconWidth = 56;
    const iconCenterX = dockRect.left + index * iconWidth + iconWidth / 2;
    const distance = Math.abs(mouseX - iconCenterX);
    const maxDistance = 150;
    
    if (distance > maxDistance) return 1;
    
    const scale = 1 + (1 - distance / maxDistance) * 0.5;
    return Math.min(scale, 1.5);
  }, [mouseX, hoveredApp]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    setMouseX(e.clientX);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setMouseX(null);
    setHoveredApp(null);
  }, []);

  const handleAppClick = useCallback((app: AppDefinition) => {
    const appWindows = getWindowsByApp(app.id);
    
    if (appWindows.length > 0) {
      const visibleWindow = appWindows.find((w) => !w.isMinimized);
      if (visibleWindow) {
        focusWindow(visibleWindow.id);
      } else {
        restoreWindow(appWindows[0].id);
      }
    } else {
      openWindow(app);
    }
  }, [openWindow, focusWindow, getWindowsByApp, restoreWindow]);

  const handleAppRightClick = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
  }, []);

  return (
    <motion.div
      className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[500]"
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ 
        duration: 0.5, 
        ease: [0.22, 0.61, 0.35, 1],
        delay: 0.3,
      }}
    >
      <div
        ref={dockRef}
        className="flex items-end gap-1.5 px-3 pb-2 pt-2"
        data-dock
        style={{
          background: 'rgba(11, 13, 16, 0.78)',
          border: '1px solid rgba(255, 255, 255, 0.09)',
          borderRadius: '22px',
          backdropFilter: 'blur(20px) saturate(180%)',
          WebkitBackdropFilter: 'blur(20px) saturate(180%)',
          boxShadow: '0 18px 50px rgba(0,0,0,0.55)',
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {apps.map((app, index) => {
          const scale = getIconScale(index);
          const isOpen = isAppOpen(app.id);
          const isHovered = hoveredApp === app.id;
          
          return (
            <DockIcon
              key={app.id}
              app={app}
              scale={scale}
              isOpen={isOpen}
              isHovered={isHovered}
              onHover={() => setHoveredApp(app.id)}
              onLeave={() => setHoveredApp(null)}
              onClick={() => handleAppClick(app)}
              onRightClick={handleAppRightClick}
              index={index}
            />
          );
        })}
      </div>
    </motion.div>
  );
};

interface DockIconProps {
  app: AppDefinition;
  scale: number;
  isOpen: boolean;
  isHovered: boolean;
  onHover: () => void;
  onLeave: () => void;
  onClick: () => void;
  onRightClick: (e: React.MouseEvent) => void;
  index: number;
}

const DockIcon: React.FC<DockIconProps> = ({
  app,
  scale,
  isOpen,
  isHovered,
  onHover,
  onLeave,
  onClick,
  onRightClick,
  index,
}) => {
  return (
    <motion.div
      className="relative flex flex-col items-center"
      data-app-id={app.id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        delay: 0.4 + index * 0.05,
        ease: [0.22, 0.61, 0.35, 1],
      }}
    >
      {isHovered && (
        <motion.div
          className="absolute -top-10 px-2 py-1 bg-[rgba(17,20,26,0.9)] border border-[rgba(255,255,255,0.1)] rounded-md text-xs text-[#F2F4F8] whitespace-nowrap pointer-events-none"
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.15 }}
          style={{
            backdropFilter: 'blur(10px)',
          }}
        >
          {app.name}
        </motion.div>
      )}

      <motion.button
        className="relative w-11 h-11 flex items-center justify-center rounded-[14px] transition-colors"
        style={{
          background: isHovered 
            ? 'rgba(255, 255, 255, 0.13)' 
            : 'rgba(255, 255, 255, 0.08)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
        }}
        animate={{
          scale,
          y: isHovered ? -6 : 0,
        }}
        whileTap={{ scale: 0.96 }}
        transition={{
          type: 'spring',
          stiffness: 400,
          damping: 25,
        }}
        onMouseEnter={onHover}
        onMouseLeave={onLeave}
        onClick={onClick}
        onContextMenu={onRightClick}
      >
        <div className="w-6 h-6 flex items-center justify-center text-[#F2F4F8]">
          {app.icon === 'user' && (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          )}
          {app.icon === 'briefcase' && (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
              <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
              <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
            </svg>
          )}
          {app.icon === 'folder' && (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
              <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
            </svg>
          )}
          {app.icon === 'github' && (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
          )}
          {app.icon === 'cpu' && (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
              <rect x="4" y="4" width="16" height="16" rx="2" ry="2" />
              <rect x="9" y="9" width="6" height="6" />
              <line x1="9" y1="1" x2="9" y2="4" />
              <line x1="15" y1="1" x2="15" y2="4" />
              <line x1="9" y1="20" x2="9" y2="23" />
              <line x1="15" y1="20" x2="15" y2="23" />
              <line x1="20" y1="9" x2="23" y2="9" />
              <line x1="20" y1="14" x2="23" y2="14" />
              <line x1="1" y1="9" x2="4" y2="9" />
              <line x1="1" y1="14" x2="4" y2="14" />
            </svg>
          )}
          {app.icon === 'mail' && (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
          )}
          {app.icon === 'terminal' && (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
              <polyline points="4 17 10 11 4 5" />
              <line x1="12" y1="19" x2="20" y2="19" />
            </svg>
          )}
          {app.icon === 'settings' && (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
            </svg>
          )}
          {app.icon === 'calendar' && (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
          )}
          {app.icon === 'heart' && (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          )}
          {app.icon === 'barChart' && (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
              <line x1="12" y1="20" x2="12" y2="10" />
              <line x1="18" y1="20" x2="18" y2="4" />
              <line x1="6" y1="20" x2="6" y2="16" />
            </svg>
          )}
          {app.icon === 'messageSquare' && (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          )}
          {app.icon === 'flask' && (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
              <path d="M9 3h6v6l5 8H4l5-8V3z" />
              <line x1="9" y1="3" x2="15" y2="3" />
              <circle cx="12" cy="17" r="2" />
            </svg>
          )}
          {app.icon === 'fileText' && (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
              <polyline points="10 9 9 9 8 9" />
            </svg>
          )}
          {app.icon === 'container' && (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
              <path d="M3 9h18" />
              <path d="M9 21V9" />
            </svg>
          )}
          {app.icon === 'brain' && (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
              <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" />
              <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" />
              <path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4" />
              <path d="M17.599 6.5a3 3 0 0 0 .399-1.375" />
              <path d="M6.003 5.125A3 3 0 0 0 6.401 6.5" />
              <path d="M3.477 10.896a4 4 0 0 1 .585-.396" />
              <path d="M19.938 10.5a4 4 0 0 1 .585.396" />
              <path d="M6 18a4 4 0 0 1-1.967-.516" />
              <path d="M19.967 17.484A4 4 0 0 1 18 18" />
            </svg>
          )}
          {app.icon === 'gauge' && (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
              <path d="M12 2a10 10 0 1 0 10 10" />
              <path d="M12 12l3-3" />
              <circle cx="12" cy="12" r="2" />
            </svg>
          )}
        </div>
      </motion.button>

      {isOpen && (
        <motion.div
          className="absolute -bottom-1 w-1 h-1 rounded-full bg-[#7B6CFF]"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        />
      )}
    </motion.div>
  );
};
