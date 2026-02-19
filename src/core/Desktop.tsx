/**
 * devOS Desktop Component
 * The main desktop environment with wallpaper, windows, dock, and menu bar
 */

import React, { useEffect, useCallback, useRef } from 'react';
import { useOSStore } from './store';
import { Window } from './Window';
import { Dock } from './Dock';
import { MenuBar } from './MenuBar';
import { Spotlight } from './Spotlight';
import { ContextMenu } from './ContextMenu';
import { NotificationCenter } from './NotificationCenter';
import { BootSequence } from './BootSequence';
import { apps } from './apps';

export const Desktop: React.FC = () => {
  const desktopRef = useRef<HTMLDivElement>(null);
  const {
    windows,
    isBooted,
    bootProgress,
    boot,
    focusWindow,
    closeWindow,
    minimizeWindow,
    maximizeWindow,
    restoreWindow,
    moveWindow,
    resizeWindow,
    registerApp,
    openWindow,
    closeContextMenu,
    openSpotlight,
    getWindowAnimationState,
  } = useOSStore();

  // Register all apps on mount
  useEffect(() => {
    apps.forEach((app) => registerApp(app));
  }, [registerApp]);

  // Start boot sequence
  useEffect(() => {
    if (!isBooted && bootProgress === 0) {
      boot();
    }
  }, [isBooted, bootProgress, boot]);

  // Open About window after boot
  useEffect(() => {
    if (isBooted && windows.length === 0) {
      const aboutApp = apps.find((a) => a.id === 'about');
      if (aboutApp) {
        setTimeout(() => openWindow(aboutApp), 500);
      }
    }
  }, [isBooted, windows.length, openWindow]);

  // Global keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Cmd/Ctrl + K - Spotlight
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        openSpotlight();
      }

      // Esc - Close topmost window or spotlight
      if (e.key === 'Escape') {
        const { isSpotlightOpen, closeSpotlight, focusedWindowId, closeWindow } = useOSStore.getState();
        if (isSpotlightOpen) {
          closeSpotlight();
        } else if (focusedWindowId) {
          closeWindow(focusedWindowId);
        }
      }

      // Cmd/Ctrl + 1-6 - Open apps
      if ((e.metaKey || e.ctrlKey) && e.key >= '1' && e.key <= '6') {
        e.preventDefault();
        const appIndex = parseInt(e.key) - 1;
        const app = apps[appIndex];
        if (app) {
          openWindow(app);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [openWindow, openSpotlight]);

  // Handle desktop click (focus desktop, close context menu)
  const handleDesktopClick = useCallback((e: React.MouseEvent) => {
    if (e.target === desktopRef.current) {
      closeContextMenu();
    }
  }, [closeContextMenu]);

  // Handle right-click for context menu
  const handleContextMenu = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    // Context menu is handled by the ContextMenu component
  }, []);

  if (!isBooted) {
    return <BootSequence />;
  }

  return (
    <div
      ref={desktopRef}
      className="relative w-screen h-screen overflow-hidden bg-[#0B0D10]"
      onClick={handleDesktopClick}
      onContextMenu={handleContextMenu}
    >
      {/* Wallpaper */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-gradient-to-br from-[#0B0D10] via-[#11141A] to-[#1a1d2e]"
        />
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            background: 'radial-gradient(ellipse at 20% 20%, rgba(123, 108, 255, 0.15) 0%, transparent 50%), radial-gradient(ellipse at 80% 80%, rgba(20, 184, 166, 0.1) 0%, transparent 50%)',
          }}
        />
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* Menu Bar */}
      <MenuBar />

      {/* Window Layer */}
      <div className="absolute inset-0 z-[100] pt-8 pb-24 px-4">
        {windows.map((window) => {
          const animState = getWindowAnimationState(window.id);
          return (
            <Window
              key={window.id}
              window={window}
              onFocus={() => focusWindow(window.id)}
              onClose={() => closeWindow(window.id)}
              onMinimize={() => minimizeWindow(window.id)}
              onMaximize={() => maximizeWindow(window.id)}
              onRestore={() => restoreWindow(window.id)}
              onDrag={(x, y) => moveWindow(window.id, x, y)}
              onResize={(width, height) => resizeWindow(window.id, width, height)}
              isOpening={animState.isOpening}
              isMinimizing={animState.isMinimizing}
            />
          );
        })}
      </div>

      {/* Dock */}
      <Dock />

      {/* Spotlight Search */}
      <Spotlight />

      {/* Context Menu */}
      <ContextMenu />

      {/* Notification Center */}
      <NotificationCenter />
    </div>
  );
};
