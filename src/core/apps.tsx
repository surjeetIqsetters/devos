/**
 * devOS App Registry
 * All applications available in the OS
 */

import type { AppDefinition } from '@/types';
import { AboutApp } from '@/ports/AboutApp';
import { ExperienceApp } from '@/ports/ExperienceApp';
import { ProjectsApp } from '@/ports/ProjectsApp';
import { GitHubApp } from '@/ports/GitHubApp';
import { TechStackApp } from '@/ports/TechStackApp';
import { ContactApp } from '@/ports/ContactApp';
import { TerminalApp } from '@/ports/TerminalApp';
import { SettingsApp } from '@/ports/SettingsApp';
import { TimelineApp } from '@/ports/TimelineApp';
import { ObsessionsApp } from '@/ports/ObsessionsApp';
import { AnalyticsApp } from '@/ports/AnalyticsApp';
import { GuestbookApp } from '@/ports/GuestbookApp';
import { ExperimentLabApp } from '@/ports/ExperimentLabApp';
import { ResumeApp } from '@/ports/ResumeApp';
import { DockerApp } from '@/ports/DockerApp';
import { LearningLabApp } from '@/ports/LearningLabApp';
import { PerformanceApp } from '@/ports/PerformanceApp';

export const apps: AppDefinition[] = [
  {
    id: 'about',
    name: 'About',
    icon: 'user',
    defaultWidth: 500,
    defaultHeight: 400,
    minWidth: 320,
    minHeight: 250,
    component: AboutApp,
    canOpenMultiple: false,
  },
  {
    id: 'experience',
    name: 'Experience',
    icon: 'briefcase',
    defaultWidth: 600,
    defaultHeight: 500,
    minWidth: 400,
    minHeight: 350,
    component: ExperienceApp,
    canOpenMultiple: false,
  },
  {
    id: 'projects',
    name: 'Projects',
    icon: 'folder',
    defaultWidth: 800,
    defaultHeight: 600,
    minWidth: 500,
    minHeight: 400,
    component: ProjectsApp,
    canOpenMultiple: false,
  },
  {
    id: 'github',
    name: 'GitHub',
    icon: 'github',
    defaultWidth: 650,
    defaultHeight: 500,
    minWidth: 400,
    minHeight: 350,
    component: GitHubApp,
    canOpenMultiple: false,
  },
  {
    id: 'techstack',
    name: 'Tech Stack',
    icon: 'cpu',
    defaultWidth: 550,
    defaultHeight: 450,
    minWidth: 350,
    minHeight: 300,
    component: TechStackApp,
    canOpenMultiple: false,
  },
  {
    id: 'contact',
    name: 'Contact',
    icon: 'mail',
    defaultWidth: 480,
    defaultHeight: 420,
    minWidth: 320,
    minHeight: 280,
    component: ContactApp,
    canOpenMultiple: false,
  },
  {
    id: 'terminal',
    name: 'Terminal',
    icon: 'terminal',
    defaultWidth: 700,
    defaultHeight: 450,
    minWidth: 400,
    minHeight: 300,
    component: TerminalApp,
    canOpenMultiple: true,
  },
  {
    id: 'settings',
    name: 'Settings',
    icon: 'settings',
    defaultWidth: 600,
    defaultHeight: 500,
    minWidth: 400,
    minHeight: 350,
    component: SettingsApp,
    canOpenMultiple: false,
  },
  {
    id: 'timeline',
    name: 'Timeline',
    icon: 'calendar',
    defaultWidth: 800,
    defaultHeight: 600,
    minWidth: 500,
    minHeight: 400,
    component: TimelineApp,
    canOpenMultiple: false,
  },
  {
    id: 'obsessions',
    name: 'Obsessions',
    icon: 'heart',
    defaultWidth: 700,
    defaultHeight: 550,
    minWidth: 450,
    minHeight: 350,
    component: ObsessionsApp,
    canOpenMultiple: false,
  },
  {
    id: 'analytics',
    name: 'Analytics',
    icon: 'barChart',
    defaultWidth: 900,
    defaultHeight: 650,
    minWidth: 600,
    minHeight: 450,
    component: AnalyticsApp,
    canOpenMultiple: false,
  },
  {
    id: 'guestbook',
    name: 'Guestbook',
    icon: 'messageSquare',
    defaultWidth: 750,
    defaultHeight: 600,
    minWidth: 500,
    minHeight: 400,
    component: GuestbookApp,
    canOpenMultiple: false,
  },
  {
    id: 'experiments',
    name: 'Experiment Lab',
    icon: 'flask',
    defaultWidth: 900,
    defaultHeight: 650,
    minWidth: 700,
    minHeight: 500,
    component: ExperimentLabApp,
    canOpenMultiple: false,
  },
  {
    id: 'resume',
    name: 'Resume',
    icon: 'fileText',
    defaultWidth: 850,
    defaultHeight: 700,
    minWidth: 600,
    minHeight: 500,
    component: ResumeApp,
    canOpenMultiple: false,
  },
  {
    id: 'docker',
    name: 'Docker',
    icon: 'container',
    defaultWidth: 1000,
    defaultHeight: 700,
    minWidth: 800,
    minHeight: 500,
    component: DockerApp,
    canOpenMultiple: false,
  },
  {
    id: 'learning',
    name: 'Learning Lab',
    icon: 'brain',
    defaultWidth: 900,
    defaultHeight: 650,
    minWidth: 600,
    minHeight: 450,
    component: LearningLabApp,
    canOpenMultiple: false,
  },
  {
    id: 'performance',
    name: 'Performance',
    icon: 'gauge',
    defaultWidth: 950,
    defaultHeight: 700,
    minWidth: 700,
    minHeight: 500,
    component: PerformanceApp,
    canOpenMultiple: false,
  },
];

// Hidden apps (accessible via terminal or spotlight)
export const hiddenApps: AppDefinition[] = [
  // Easter egg apps will be added here
];

// Get app by ID
export const getAppById = (id: string): AppDefinition | undefined => {
  return apps.find((app) => app.id === id) || hiddenApps.find((app) => app.id === id);
};

// Get all apps including hidden
export const getAllApps = (): AppDefinition[] => {
  return [...apps, ...hiddenApps];
};
