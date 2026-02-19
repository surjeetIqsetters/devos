/**
 * devOS Type System
 * Global TypeScript definitions for the entire OS
 */

// Window Management Types
export interface WindowState {
  id: string;
  appId: string;
  title: string;
  x: number;
  y: number;
  width: number;
  height: number;
  minWidth: number;
  minHeight: number;
  isMinimized: boolean;
  isMaximized: boolean;
  isFocused: boolean;
  zIndex: number;
  content?: React.ReactNode;
}

export interface AppDefinition {
  id: string;
  name: string;
  icon: string;
  defaultWidth: number;
  defaultHeight: number;
  minWidth: number;
  minHeight: number;
  component: React.ComponentType<any>;
  canOpenMultiple: boolean;
}

// Terminal Types
export interface TerminalCommand {
  name: string;
  description: string;
  usage?: string;
  aliases?: string[];
  execute: (args: string[], terminal: TerminalInstance) => string | React.ReactNode | Promise<string | React.ReactNode>;
}

export interface TerminalInstance {
  id: string;
  history: TerminalHistoryItem[];
  currentDirectory: string;
  environment: Record<string, string>;
  print: (content: string | React.ReactNode) => void;
  clear: () => void;
  setDirectory: (path: string) => void;
}

export interface TerminalHistoryItem {
  id: string;
  type: 'input' | 'output' | 'error' | 'system';
  content: string | React.ReactNode;
  timestamp: number;
}

// Theme Types
export type ThemeMode = 'dark' | 'light' | 'midnight' | 'sunset' | 'hacker' | 'dracula' | 'nord' | 'rose-pine';

export interface Theme {
  id: ThemeMode;
  name: string;
  colors: {
    background: {
      primary: string;
      secondary: string;
      tertiary: string;
      glass: string;
    };
    accent: {
      primary: string;
      secondary: string;
      tertiary: string;
    };
    text: {
      primary: string;
      secondary: string;
      muted: string;
      inverse: string;
    };
    border: {
      default: string;
      subtle: string;
      strong: string;
    };
    status: {
      success: string;
      warning: string;
      error: string;
      info: string;
    };
  };
  shadows: {
    sm: string;
    md: string;
    lg: string;
    xl: string;
    glass: string;
  };
}

// Project Types
export interface Project {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  thumbnail: string;
  images: string[];
  techStack: string[];
  features: string[];
  metrics: {
    label: string;
    value: string;
  }[];
  links: {
    demo?: string;
    github?: string;
    caseStudy?: string;
  };
  category: 'web' | 'mobile' | 'desktop' | 'ai' | 'game' | 'tool' | 'experiment';
  status: 'live' | 'in-development' | 'archived';
  year: number;
}

// Blog Types
export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  publishedAt: string;
  updatedAt?: string;
  tags: string[];
  category: string;
  readingTime: number;
  coverImage?: string;
  featured: boolean;
}

// Timeline Types
export interface TimelineEvent {
  id: string;
  date: string;
  year: number;
  month: number;
  day: number;
  title: string;
  description: string;
  category: 'milestone' | 'project' | 'learning' | 'work' | 'personal' | 'award';
  icon?: string;
  media?: string[];
  links?: {
    label: string;
    url: string;
  }[];
}

// Obsession Types
export interface ObsessionItem {
  id: string;
  name: string;
  description: string;
  category: 'tools' | 'books' | 'movies' | 'music' | 'food' | 'travel' | 'design' | 'games';
  image?: string;
  link?: string;
  rating?: number;
  dateAdded: string;
  story?: string;
}

// Analytics Types
export interface AnalyticsData {
  visitors: {
    total: number;
    unique: number;
    countries: {
      name: string;
      code: string;
      visitors: number;
      lat: number;
      lng: number;
    }[];
    history: {
      date: string;
      visitors: number;
    }[];
  };
  projects: {
    name: string;
    views: number;
    stars: number;
    forks: number;
  }[];
  techStack: {
    name: string;
    usage: number;
    proficiency: number;
  }[];
}

// Guestbook Types
export interface GuestbookEntry {
  id: string;
  name: string;
  email?: string;
  message: string;
  location?: {
    city: string;
    country: string;
    lat: number;
    lng: number;
  };
  website?: string;
  createdAt: string;
  color: string;
}

// Sound Types
export type SoundType = 'click' | 'hover' | 'open' | 'close' | 'minimize' | 'maximize' | 'typing' | 'error' | 'success' | 'notification' | 'whoosh' | 'snap';

export interface SoundPack {
  id: string;
  name: string;
  sounds: Record<SoundType, string>;
}

// Settings Types
export interface OSSettings {
  theme: ThemeMode;
  soundEnabled: boolean;
  soundPack: string;
  animationsEnabled: boolean;
  reducedMotion: boolean;
  wallpaper: string;
  cursor: string;
  dockPosition: 'bottom' | 'left' | 'right';
  dockSize: 'small' | 'medium' | 'large';
  windowSnap: boolean;
  autoHideDock: boolean;
  showClock: boolean;
  clockFormat: '12h' | '24h';
  showSeconds: boolean;
}

// Menu Types
export interface MenuItem {
  id: string;
  label: string;
  shortcut?: string;
  disabled?: boolean;
  separator?: boolean;
  action?: () => void;
  submenu?: MenuItem[];
}

export interface MenuBarConfig {
  [key: string]: MenuItem[];
}

// Notification Types
export interface OSNotification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  icon?: string;
  duration?: number;
  actions?: {
    label: string;
    action: () => void;
  }[];
}

// Experiment Types
export interface Experiment {
  id: string;
  name: string;
  description: string;
  thumbnail: string;
  component: React.ComponentType<any>;
  category: '3d' | 'shader' | 'animation' | 'interaction' | 'generative';
  tags: string[];
}

// Resume Types
export interface ResumeSection {
  id: string;
  title: string;
  items: ResumeItem[];
}

export interface ResumeItem {
  id: string;
  title: string;
  subtitle?: string;
  dateRange?: string;
  description: string;
  highlights?: string[];
  skills?: string[];
}

// Easter Egg Types
export interface EasterEgg {
  id: string;
  name: string;
  trigger: string;
  description: string;
  action: () => void;
  discovered: boolean;
}

// Context Menu Types
export interface ContextMenuItem {
  id: string;
  label: string;
  icon?: string;
  shortcut?: string;
  disabled?: boolean;
  separator?: boolean;
  action?: () => void;
  submenu?: ContextMenuItem[];
}

// File System Types (for terminal simulation)
export interface FileSystemNode {
  name: string;
  type: 'file' | 'directory';
  content?: string;
  children?: Record<string, FileSystemNode>;
  permissions: string;
  owner: string;
  size: number;
  modifiedAt: string;
}

// Port Configuration
export interface PortConfig {
  port: number;
  name: string;
  description: string;
  appId: string;
  hidden?: boolean;
  easterEgg?: boolean;
}

// API Response Types
export interface APIResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Component Props Types
export interface WindowProps {
  window: WindowState;
  onFocus: () => void;
  onClose: () => void;
  onMinimize: () => void;
  onMaximize: () => void;
  onDrag: (x: number, y: number) => void;
  onResize: (width: number, height: number) => void;
}

export interface DockProps {
  apps: AppDefinition[];
  openWindows: WindowState[];
  onAppClick: (appId: string) => void;
  onAppRightClick: (appId: string, e: React.MouseEvent) => void;
}

export interface MenuBarProps {
  activeApp?: string;
  menus: MenuBarConfig;
  onMenuClick: (menuId: string) => void;
}

export interface SpotlightProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (item: SpotlightItem) => void;
}

export interface SpotlightItem {
  id: string;
  title: string;
  subtitle?: string;
  icon?: string;
  type: 'app' | 'file' | 'command' | 'project' | 'blog' | 'setting';
  action: () => void;
}
