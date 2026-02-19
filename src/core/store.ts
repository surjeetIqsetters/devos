/**
 * devOS Central State Store
 * Zustand-based state management for the entire OS
 */

import { create } from 'zustand';
import { persist, subscribeWithSelector } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';
import type {
  WindowState,
  AppDefinition,
  ThemeMode,
  OSSettings,
  OSNotification,
  GuestbookEntry,
  SpotlightItem,
  ContextMenuItem,
} from '@/types';

// Window Management State
interface WindowStore {
  windows: WindowState[];
  focusedWindowId: string | null;
  nextZIndex: number;
  windowAnimationStates: Record<string, { isOpening: boolean; isMinimizing: boolean }>;
  
  // Actions
  openWindow: (app: AppDefinition, initialData?: unknown) => string;
  closeWindow: (windowId: string) => void;
  closeAllWindows: () => void;
  focusWindow: (windowId: string) => void;
  minimizeWindow: (windowId: string) => void;
  maximizeWindow: (windowId: string) => void;
  restoreWindow: (windowId: string) => void;
  moveWindow: (windowId: string, x: number, y: number) => void;
  resizeWindow: (windowId: string, width: number, height: number) => void;
  getWindowById: (windowId: string) => WindowState | undefined;
  getWindowsByApp: (appId: string) => WindowState[];
  isAppOpen: (appId: string) => boolean;
  getWindowAnimationState: (windowId: string) => { isOpening: boolean; isMinimizing: boolean };
  clearWindowAnimationState: (windowId: string) => void;
}

// Application Registry State
interface AppStore {
  apps: AppDefinition[];
  registerApp: (app: AppDefinition) => void;
  unregisterApp: (appId: string) => void;
  getApp: (appId: string) => AppDefinition | undefined;
}

// Theme & Settings State
interface SettingsStore {
  settings: OSSettings;
  
  // Actions
  setTheme: (theme: ThemeMode) => void;
  toggleSound: () => void;
  setSoundPack: (pack: string) => void;
  toggleAnimations: () => void;
  toggleReducedMotion: () => void;
  setWallpaper: (wallpaper: string) => void;
  setCursor: (cursor: string) => void;
  setDockPosition: (position: 'bottom' | 'left' | 'right') => void;
  setDockSize: (size: 'small' | 'medium' | 'large') => void;
  toggleWindowSnap: () => void;
  toggleAutoHideDock: () => void;
  toggleShowClock: () => void;
  setClockFormat: (format: '12h' | '24h') => void;
  toggleShowSeconds: () => void;
  updateSettings: (settings: Partial<OSSettings>) => void;
  resetSettings: () => void;
}

const defaultSettings: OSSettings = {
  theme: 'dark',
  soundEnabled: true,
  soundPack: 'default',
  animationsEnabled: true,
  reducedMotion: false,
  wallpaper: 'default',
  cursor: 'default',
  dockPosition: 'bottom',
  dockSize: 'medium',
  windowSnap: true,
  autoHideDock: false,
  showClock: true,
  clockFormat: '24h',
  showSeconds: false,
};

// Notification State
interface NotificationStore {
  notifications: OSNotification[];
  
  // Actions
  addNotification: (notification: Omit<OSNotification, 'id'>) => string;
  removeNotification: (id: string) => void;
  clearAllNotifications: () => void;
}

// Spotlight State
interface SpotlightStore {
  isSpotlightOpen: boolean;
  spotlightQuery: string;
  spotlightResults: SpotlightItem[];
  spotlightSelectedIndex: number;
  
  // Actions
  openSpotlight: () => void;
  closeSpotlight: () => void;
  setSpotlightQuery: (query: string) => void;
  setSpotlightResults: (results: SpotlightItem[]) => void;
  selectNextSpotlight: () => void;
  selectPreviousSpotlight: () => void;
  selectCurrentSpotlight: () => void;
}

// Context Menu State
interface ContextMenuStore {
  isContextMenuOpen: boolean;
  contextMenuX: number;
  contextMenuY: number;
  contextMenuItems: ContextMenuItem[];
  
  // Actions
  openContextMenu: (x: number, y: number, items: ContextMenuItem[]) => void;
  closeContextMenu: () => void;
}

// Guestbook State
interface GuestbookStore {
  entries: GuestbookEntry[];
  isLoading: boolean;
  
  // Actions
  addEntry: (entry: Omit<GuestbookEntry, 'id' | 'createdAt' | 'color'>) => void;
  loadEntries: () => Promise<void>;
}

// Terminal State
interface TerminalStore {
  activeTerminalId: string | null;
  terminals: string[];
  
  // Actions
  createTerminal: () => string;
  closeTerminal: (id: string) => void;
  setActiveTerminal: (id: string | null) => void;
}

// Easter Egg State
interface EasterEggStore {
  discoveredEggs: string[];
  
  // Actions
  discoverEgg: (id: string) => void;
  hasDiscovered: (id: string) => boolean;
  getDiscoveryCount: () => number;
}

// Combined Store
interface OSStore extends
  WindowStore,
  AppStore,
  SettingsStore,
  NotificationStore,
  SpotlightStore,
  ContextMenuStore,
  GuestbookStore,
  TerminalStore,
  EasterEggStore {
  // System actions
  boot: () => void;
  shutdown: () => void;
  isBooted: boolean;
  bootProgress: number;
  theme: ThemeMode;
}

// Generate unique IDs
const generateId = () => `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

// Default window dimensions
const DEFAULT_WINDOW_WIDTH = 700;
const DEFAULT_WINDOW_HEIGHT = 500;
const MIN_WINDOW_WIDTH = 300;
const MIN_WINDOW_HEIGHT = 200;

// Stagger window positions
let windowCounter = 0;
const getStaggeredPosition = () => {
  const offset = (windowCounter % 5) * 30;
  windowCounter++;
  return {
    x: 100 + offset,
    y: 80 + offset,
  };
};

export const useOSStore = create<OSStore>()(
  subscribeWithSelector(
    immer(
      persist(
        (set, get) => ({
          // Initial State
          windows: [],
          focusedWindowId: null,
          nextZIndex: 100,
          apps: [],
          settings: defaultSettings,
          windowAnimationStates: {},
          get theme() { return get().settings.theme; },
          notifications: [],
          isSpotlightOpen: false,
          spotlightQuery: '',
          spotlightResults: [],
          spotlightSelectedIndex: 0,
          isContextMenuOpen: false,
          contextMenuX: 0,
          contextMenuY: 0,
          contextMenuItems: [],
          entries: [],
          isLoading: false,
          activeTerminalId: null,
          terminals: [],
          discoveredEggs: [],
          isBooted: false,
          bootProgress: 0,

          // Window Actions
          openWindow: (app) => {
            const id = generateId();
            const position = getStaggeredPosition();
            
            set((state) => {
              const newWindow: WindowState = {
                id,
                appId: app.id,
                title: app.name,
                x: position.x,
                y: position.y,
                width: app.defaultWidth || DEFAULT_WINDOW_WIDTH,
                height: app.defaultHeight || DEFAULT_WINDOW_HEIGHT,
                minWidth: app.minWidth || MIN_WINDOW_WIDTH,
                minHeight: app.minHeight || MIN_WINDOW_HEIGHT,
                isMinimized: false,
                isMaximized: false,
                isFocused: true,
                zIndex: state.nextZIndex,
              };

              // Unfocus all other windows
              state.windows.forEach((w: WindowState) => {
                w.isFocused = false;
              });

              state.windows.push(newWindow);
              state.focusedWindowId = id;
              state.nextZIndex++;
              state.windowAnimationStates[id] = { isOpening: true, isMinimizing: false };
            });

            // Clear animation state after animation completes
            setTimeout(() => {
              set((state) => {
                if (state.windowAnimationStates[id]) {
                  state.windowAnimationStates[id].isOpening = false;
                }
              });
            }, 300);

            return id;
          },

          closeWindow: (windowId) => {
            set((state) => {
              const index = state.windows.findIndex((w: WindowState) => w.id === windowId);
              if (index !== -1) {
                state.windows.splice(index, 1);
                
                // Focus the next window if we closed the focused one
                if (state.focusedWindowId === windowId && state.windows.length > 0) {
                  const topWindow = state.windows.reduce((prev: WindowState, current: WindowState) =>
                    prev.zIndex > current.zIndex ? prev : current
                  );
                  topWindow.isFocused = true;
                  state.focusedWindowId = topWindow.id;
                } else if (state.windows.length === 0) {
                  state.focusedWindowId = null;
                }
              }
            });
          },

          closeAllWindows: () => {
            set((state) => {
              state.windows = [];
              state.focusedWindowId = null;
            });
          },

          focusWindow: (windowId) => {
            set((state) => {
              const window = state.windows.find((w: WindowState) => w.id === windowId);
              if (window) {
                // Unfocus all windows
                state.windows.forEach((w: WindowState) => {
                  w.isFocused = false;
                });
                
                // Focus and bring to front
                window.isFocused = true;
                window.zIndex = state.nextZIndex;
                state.focusedWindowId = windowId;
                state.nextZIndex++;
              }
            });
          },

          minimizeWindow: (windowId) => {
            set((state) => {
              const window = state.windows.find((w: WindowState) => w.id === windowId);
              if (window) {
                window.isMinimized = true;
                window.isFocused = false;
                state.windowAnimationStates[windowId] = { isOpening: false, isMinimizing: true };
                
                // Focus next window
                const visibleWindows = state.windows.filter(
                  (w: WindowState) => !w.isMinimized && w.id !== windowId
                );
                if (visibleWindows.length > 0) {
                  const topWindow = visibleWindows.reduce((prev: WindowState, current: WindowState) =>
                    prev.zIndex > current.zIndex ? prev : current
                  );
                  topWindow.isFocused = true;
                  state.focusedWindowId = topWindow.id;
                } else {
                  state.focusedWindowId = null;
                }
              }
            });

            // Clear animation state after animation completes
            setTimeout(() => {
              set((state) => {
                if (state.windowAnimationStates[windowId]) {
                  state.windowAnimationStates[windowId].isMinimizing = false;
                }
              });
            }, 300);
          },

          maximizeWindow: (windowId) => {
            set((state) => {
              const window = state.windows.find((w: WindowState) => w.id === windowId);
              if (window) {
                window.isMaximized = true;
              }
            });
          },

          restoreWindow: (windowId) => {
            set((state) => {
              const window = state.windows.find((w: WindowState) => w.id === windowId);
              if (window) {
                if (window.isMinimized) {
                  window.isMinimized = false;
                  // Focus the window
                  state.windows.forEach((w: WindowState) => {
                    w.isFocused = false;
                  });
                  window.isFocused = true;
                  window.zIndex = state.nextZIndex;
                  state.focusedWindowId = windowId;
                  state.nextZIndex++;
                }
                if (window.isMaximized) {
                  window.isMaximized = false;
                }
              }
            });
          },

          moveWindow: (windowId, x, y) => {
            set((state) => {
              const window = state.windows.find((w: WindowState) => w.id === windowId);
              if (window) {
                window.x = x;
                window.y = y;
              }
            });
          },

          resizeWindow: (windowId, width, height) => {
            set((state) => {
              const window = state.windows.find((w: WindowState) => w.id === windowId);
              if (window) {
                window.width = Math.max(window.minWidth, width);
                window.height = Math.max(window.minHeight, height);
              }
            });
          },

          getWindowById: (windowId) => {
            return get().windows.find((w: WindowState) => w.id === windowId);
          },

          getWindowsByApp: (appId) => {
            return get().windows.filter((w: WindowState) => w.appId === appId);
          },

          isAppOpen: (appId) => {
            return get().windows.some((w: WindowState) => w.appId === appId && !w.isMinimized);
          },

          getWindowAnimationState: (windowId) => {
            return get().windowAnimationStates[windowId] || { isOpening: false, isMinimizing: false };
          },

          clearWindowAnimationState: (windowId) => {
            set((state) => {
              delete state.windowAnimationStates[windowId];
            });
          },

          // App Actions
          registerApp: (app) => {
            set((state) => {
              if (!state.apps.find((a: AppDefinition) => a.id === app.id)) {
                state.apps.push(app);
              }
            });
          },

          unregisterApp: (appId) => {
            set((state) => {
              const index = state.apps.findIndex((a: AppDefinition) => a.id === appId);
              if (index !== -1) {
                state.apps.splice(index, 1);
              }
            });
          },

          getApp: (appId) => {
            return get().apps.find((a: AppDefinition) => a.id === appId);
          },

          // Settings Actions
          setTheme: (theme) => {
            set((state) => {
              state.settings.theme = theme;
            });
          },

          toggleSound: () => {
            set((state) => {
              state.settings.soundEnabled = !state.settings.soundEnabled;
            });
          },

          setSoundPack: (pack) => {
            set((state) => {
              state.settings.soundPack = pack;
            });
          },

          toggleAnimations: () => {
            set((state) => {
              state.settings.animationsEnabled = !state.settings.animationsEnabled;
            });
          },

          toggleReducedMotion: () => {
            set((state) => {
              state.settings.reducedMotion = !state.settings.reducedMotion;
            });
          },

          setWallpaper: (wallpaper) => {
            set((state) => {
              state.settings.wallpaper = wallpaper;
            });
          },

          setCursor: (cursor) => {
            set((state) => {
              state.settings.cursor = cursor;
            });
          },

          setDockPosition: (position) => {
            set((state) => {
              state.settings.dockPosition = position;
            });
          },

          setDockSize: (size) => {
            set((state) => {
              state.settings.dockSize = size;
            });
          },

          toggleWindowSnap: () => {
            set((state) => {
              state.settings.windowSnap = !state.settings.windowSnap;
            });
          },

          toggleAutoHideDock: () => {
            set((state) => {
              state.settings.autoHideDock = !state.settings.autoHideDock;
            });
          },

          toggleShowClock: () => {
            set((state) => {
              state.settings.showClock = !state.settings.showClock;
            });
          },

          setClockFormat: (format) => {
            set((state) => {
              state.settings.clockFormat = format;
            });
          },

          toggleShowSeconds: () => {
            set((state) => {
              state.settings.showSeconds = !state.settings.showSeconds;
            });
          },

          updateSettings: (newSettings) => {
            set((state) => {
              Object.assign(state.settings, newSettings);
            });
          },

          resetSettings: () => {
            set((state) => {
              state.settings = defaultSettings;
            });
          },

          // Notification Actions
          addNotification: (notification) => {
            const id = generateId();
            set((state) => {
              state.notifications.push({
                ...notification,
                id,
                duration: notification.duration || 5000,
              });
            });

            // Auto-remove after duration
            if (notification.duration !== 0) {
              setTimeout(() => {
                get().removeNotification(id);
              }, notification.duration || 5000);
            }

            return id;
          },

          removeNotification: (id) => {
            set((state) => {
              const index = state.notifications.findIndex((n: OSNotification) => n.id === id);
              if (index !== -1) {
                state.notifications.splice(index, 1);
              }
            });
          },

          clearAllNotifications: () => {
            set((state) => {
              state.notifications = [];
            });
          },

          // Spotlight Actions
          openSpotlight: () => {
            set((state) => {
              state.isSpotlightOpen = true;
              state.spotlightQuery = '';
              state.spotlightResults = [];
              state.spotlightSelectedIndex = 0;
            });
          },

          closeSpotlight: () => {
            set((state) => {
              state.isSpotlightOpen = false;
              state.spotlightQuery = '';
              state.spotlightResults = [];
            });
          },

          setSpotlightQuery: (query) => {
            set((state) => {
              state.spotlightQuery = query;
            });
          },

          setSpotlightResults: (results) => {
            set((state) => {
              state.spotlightResults = results;
              state.spotlightSelectedIndex = 0;
            });
          },

          selectNextSpotlight: () => {
            set((state) => {
              state.spotlightSelectedIndex = (state.spotlightSelectedIndex + 1) % state.spotlightResults.length;
            });
          },

          selectPreviousSpotlight: () => {
            set((state) => {
              state.spotlightSelectedIndex =
                (state.spotlightSelectedIndex - 1 + state.spotlightResults.length) % state.spotlightResults.length;
            });
          },

          selectCurrentSpotlight: () => {
            const { spotlightResults, spotlightSelectedIndex } = get();
            if (spotlightResults[spotlightSelectedIndex]) {
              spotlightResults[spotlightSelectedIndex].action();
              get().closeSpotlight();
            }
          },

          // Context Menu Actions
          openContextMenu: (x, y, items) => {
            set((state) => {
              state.isContextMenuOpen = true;
              state.contextMenuX = x;
              state.contextMenuY = y;
              state.contextMenuItems = items;
            });
          },

          closeContextMenu: () => {
            set((state) => {
              state.isContextMenuOpen = false;
              state.contextMenuItems = [];
            });
          },

          // Guestbook Actions
          addEntry: (entry) => {
            const colors = ['#7B6CFF', '#14b8a6', '#f43f5e', '#fbbf24', '#a855f7', '#10b981'];
            const newEntry: GuestbookEntry = {
              ...entry,
              id: generateId(),
              createdAt: new Date().toISOString(),
              color: colors[Math.floor(Math.random() * colors.length)],
            };

            set((state) => {
              state.entries.unshift(newEntry);
            });
          },

          loadEntries: async () => {
            set((state) => {
              state.isLoading = true;
            });

            // Simulate API call
            await new Promise((resolve) => setTimeout(resolve, 1000));

            // Generate some fake entries
            const fakeEntries: GuestbookEntry[] = [
              {
                id: '1',
                name: 'Sarah Chen',
                message: 'Absolutely incredible work! The attention to detail is mind-blowing.',
                location: { city: 'San Francisco', country: 'USA', lat: 37.7749, lng: -122.4194 },
                createdAt: '2026-02-18T10:30:00Z',
                color: '#7B6CFF',
              },
              {
                id: '2',
                name: 'Marcus Johnson',
                message: 'This is the future of portfolio design. Inspired!',
                location: { city: 'London', country: 'UK', lat: 51.5074, lng: -0.1278 },
                createdAt: '2026-02-17T15:45:00Z',
                color: '#14b8a6',
              },
              {
                id: '3',
                name: 'Yuki Tanaka',
                message: 'The terminal integration is genius. Love it!',
                location: { city: 'Tokyo', country: 'Japan', lat: 35.6762, lng: 139.6503 },
                createdAt: '2026-02-16T08:20:00Z',
                color: '#f43f5e',
              },
            ];

            set((state) => {
              state.entries = fakeEntries;
              state.isLoading = false;
            });
          },

          // Terminal Actions
          createTerminal: () => {
            const id = generateId();
            set((state) => {
              state.terminals.push(id);
              state.activeTerminalId = id;
            });
            return id;
          },

          closeTerminal: (id) => {
            set((state) => {
              const index = state.terminals.indexOf(id);
              if (index !== -1) {
                state.terminals.splice(index, 1);
              }
              if (state.activeTerminalId === id) {
                state.activeTerminalId = state.terminals[0] || null;
              }
            });
          },

          setActiveTerminal: (id) => {
            set((state) => {
              state.activeTerminalId = id;
            });
          },

          // Easter Egg Actions
          discoverEgg: (id) => {
            set((state) => {
              if (!state.discoveredEggs.includes(id)) {
                state.discoveredEggs.push(id);
              }
            });
          },

          hasDiscovered: (id) => {
            return get().discoveredEggs.includes(id);
          },

          getDiscoveryCount: () => {
            return get().discoveredEggs.length;
          },

          // System Actions
          boot: () => {
            set((state) => {
              state.bootProgress = 0;
            });

            // Simulate boot sequence
            const bootInterval = setInterval(() => {
              set((state) => {
                state.bootProgress += Math.random() * 15;
                if (state.bootProgress >= 100) {
                  state.bootProgress = 100;
                  state.isBooted = true;
                  clearInterval(bootInterval);
                }
              });
            }, 100);
          },

          shutdown: () => {
            set((state) => {
              state.isBooted = false;
              state.bootProgress = 0;
              state.windows = [];
              state.focusedWindowId = null;
            });
          },
        }),
        {
          name: 'devos-storage',
          partialize: (state) => ({
            settings: state.settings,
            discoveredEggs: state.discoveredEggs,
          }),
        }
      )
    )
  )
);

// Selectors for performance
export const selectWindows = (state: OSStore) => state.windows;
export const selectFocusedWindow = (state: OSStore) =>
  state.windows.find((w: WindowState) => w.id === state.focusedWindowId);
export const selectApps = (state: OSStore) => state.apps;
export const selectSettings = (state: OSStore) => state.settings;
export const selectTheme = (state: OSStore) => state.settings.theme;
export const selectNotifications = (state: OSStore) => state.notifications;
export const selectIsBooted = (state: OSStore) => state.isBooted;
