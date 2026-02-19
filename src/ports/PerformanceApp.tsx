/**
 * devOS Performance & Accessibility Command Center (Port 24000)
 * Real-time Lighthouse scores, accessibility reports, screen reader simulation
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Gauge, Accessibility, Eye, EyeOff, AlertTriangle, CheckCircle2,
  XCircle, Info, Play, Pause, RotateCcw, Download, Filter,
  Search, ChevronDown, ChevronRight, BarChart3, Activity,
  Zap, Layers, Type, Image, Code, MousePointer, Keyboard,
  Volume2, VolumeX, Settings, RefreshCw, TrendingUp,
  TrendingDown, Minus, ExternalLink, FileText, Monitor
} from 'lucide-react';
import { useOSStore } from '@/core/store';
import { cn } from '@/lib/utils';

// =============================================================================
// TYPES & INTERFACES
// =============================================================================

interface LighthouseScore {
  category: 'performance' | 'accessibility' | 'best-practices' | 'seo' | 'pwa';
  score: number;
  title: string;
  description: string;
}

interface CoreWebVital {
  name: string;
  value: number;
  unit: string;
  status: 'good' | 'needs-improvement' | 'poor';
  threshold: { good: number; poor: number };
}

interface AccessibilityIssue {
  id: string;
  type: 'error' | 'warning' | 'info';
  message: string;
  element: string;
  wcag: string;
  fix: string;
}

interface ProjectAudit {
  id: string;
  name: string;
  url: string;
  scores: LighthouseScore[];
  lastAudit: string;
  issues: number;
}

// =============================================================================
// MOCK DATA
// =============================================================================

const lighthouseScores: LighthouseScore[] = [
  { category: 'performance', score: 98, title: 'Performance', description: 'How quickly the content loads and becomes interactive' },
  { category: 'accessibility', score: 100, title: 'Accessibility', description: 'How accessible the content is to all users' },
  { category: 'best-practices', score: 100, title: 'Best Practices', description: ' adherence to web standards and best practices' },
  { category: 'seo', score: 100, title: 'SEO', description: 'Search engine optimization factors' },
  { category: 'pwa', score: 95, title: 'PWA', description: 'Progressive Web App capabilities' },
];

const coreWebVitals: CoreWebVital[] = [
  { name: 'LCP', value: 1.2, unit: 's', status: 'good', threshold: { good: 2.5, poor: 4.0 } },
  { name: 'FID', value: 12, unit: 'ms', status: 'good', threshold: { good: 100, poor: 300 } },
  { name: 'CLS', value: 0.02, unit: '', status: 'good', threshold: { good: 0.1, poor: 0.25 } },
  { name: 'FCP', value: 0.8, unit: 's', status: 'good', threshold: { good: 1.8, poor: 3.0 } },
  { name: 'TTFB', value: 45, unit: 'ms', status: 'good', threshold: { good: 600, poor: 800 } },
  { name: 'INP', value: 78, unit: 'ms', status: 'good', threshold: { good: 200, poor: 500 } },
];

const accessibilityIssues: AccessibilityIssue[] = [
  {
    id: '1',
    type: 'error',
    message: 'Images missing alt text',
    element: '<img src="avatar.png">',
    wcag: '1.1.1 Non-text Content',
    fix: 'Add descriptive alt attribute to all images',
  },
  {
    id: '2',
    type: 'warning',
    message: 'Low contrast ratio on buttons',
    element: '.btn-secondary',
    wcag: '1.4.3 Contrast (Minimum)',
    fix: 'Increase contrast ratio to at least 4.5:1',
  },
  {
    id: '3',
    type: 'info',
    message: 'Consider adding skip links',
    element: 'nav',
    wcag: '2.4.1 Bypass Blocks',
    fix: 'Add "Skip to main content" link',
  },
  {
    id: '4',
    type: 'error',
    message: 'Form inputs missing labels',
    element: 'input[type="email"]',
    wcag: '1.3.1 Info and Relationships',
    fix: 'Associate labels with all form inputs',
  },
  {
    id: '5',
    type: 'warning',
    message: 'Heading hierarchy skipped',
    element: 'h4 after h2',
    wcag: '1.3.1 Info and Relationships',
    fix: 'Use proper heading hierarchy (h1 → h2 → h3)',
  },
];

const projectAudits: ProjectAudit[] = [
  {
    id: '1',
    name: 'devOS Portfolio',
    url: 'https://devos.portfolio',
    scores: [
      { category: 'performance', score: 98, title: 'Performance', description: '' },
      { category: 'accessibility', score: 100, title: 'Accessibility', description: '' },
      { category: 'best-practices', score: 100, title: 'Best Practices', description: '' },
      { category: 'seo', score: 100, title: 'SEO', description: '' },
      { category: 'pwa', score: 95, title: 'PWA', description: '' },
    ],
    lastAudit: '2026-02-19T10:30:00Z',
    issues: 2,
  },
  {
    id: '2',
    name: 'E-Commerce Dashboard',
    url: 'https://dashboard.example.com',
    scores: [
      { category: 'performance', score: 87, title: 'Performance', description: '' },
      { category: 'accessibility', score: 92, title: 'Accessibility', description: '' },
      { category: 'best-practices', score: 95, title: 'Best Practices', description: '' },
      { category: 'seo', score: 88, title: 'SEO', description: '' },
      { category: 'pwa', score: 70, title: 'PWA', description: '' },
    ],
    lastAudit: '2026-02-18T14:20:00Z',
    issues: 12,
  },
  {
    id: '3',
    name: 'Blog Platform',
    url: 'https://blog.example.com',
    scores: [
      { category: 'performance', score: 94, title: 'Performance', description: '' },
      { category: 'accessibility', score: 96, title: 'Accessibility', description: '' },
      { category: 'best-practices', score: 98, title: 'Best Practices', description: '' },
      { category: 'seo', score: 95, title: 'SEO', description: '' },
      { category: 'pwa', score: 60, title: 'PWA', description: '' },
    ],
    lastAudit: '2026-02-17T09:15:00Z',
    issues: 5,
  },
  {
    id: '4',
    name: 'Real-time Chat App',
    url: 'https://chat.example.com',
    scores: [
      { category: 'performance', score: 91, title: 'Performance', description: '' },
      { category: 'accessibility', score: 88, title: 'Accessibility', description: '' },
      { category: 'best-practices', score: 93, title: 'Best Practices', description: '' },
      { category: 'seo', score: 75, title: 'SEO', description: '' },
      { category: 'pwa', score: 85, title: 'PWA', description: '' },
    ],
    lastAudit: '2026-02-16T16:45:00Z',
    issues: 8,
  },
];

// =============================================================================
// UTILITY FUNCTIONS
// =============================================================================

const getScoreColor = (score: number): string => {
  if (score >= 90) return 'text-emerald-400';
  if (score >= 50) return 'text-amber-400';
  return 'text-rose-400';
};

const getScoreBgColor = (score: number): string => {
  if (score >= 90) return 'bg-emerald-500';
  if (score >= 50) return 'bg-amber-500';
  return 'bg-rose-500';
};

const getScoreRingColor = (score: number): string => {
  if (score >= 90) return 'stroke-emerald-500';
  if (score >= 50) return 'stroke-amber-500';
  return 'stroke-rose-500';
};

const getVitalStatusColor = (status: CoreWebVital['status']): string => {
  switch (status) {
    case 'good': return 'text-emerald-400 bg-emerald-500/20';
    case 'needs-improvement': return 'text-amber-400 bg-amber-500/20';
    case 'poor': return 'text-rose-400 bg-rose-500/20';
  }
};

const getIssueTypeIcon = (type: AccessibilityIssue['type']) => {
  switch (type) {
    case 'error': return <XCircle className="w-5 h-5 text-rose-400" />;
    case 'warning': return <AlertTriangle className="w-5 h-5 text-amber-400" />;
    case 'info': return <Info className="w-5 h-5 text-blue-400" />;
  }
};

const getIssueTypeColor = (type: AccessibilityIssue['type']): string => {
  switch (type) {
    case 'error': return 'border-rose-500/30 bg-rose-500/10';
    case 'warning': return 'border-amber-500/30 bg-amber-500/10';
    case 'info': return 'border-blue-500/30 bg-blue-500/10';
  }
};

// =============================================================================
// SCORE GAUGE COMPONENT
// =============================================================================

interface ScoreGaugeProps {
  score: number;
  size?: number;
  strokeWidth?: number;
  showValue?: boolean;
}

function ScoreGauge({ score, size = 120, strokeWidth = 8, showValue = true }: ScoreGaugeProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90">
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-white/10"
        />
        {/* Progress circle */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className={getScoreRingColor(score)}
        />
      </svg>
      {showValue && (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className={cn('text-2xl font-bold', getScoreColor(score))}>
            {score}
          </span>
        </div>
      )}
    </div>
  );
}

// =============================================================================
// SCREEN READER SIMULATION COMPONENT
// =============================================================================

function ScreenReaderSimulation({ isActive, onClose }: { isActive: boolean; onClose: () => void }) {
  const [announcements, setAnnouncements] = useState<string[]>([]);
  const [currentElement, setCurrentElement] = useState('');
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    if (!isActive) return;

    const demoAnnouncements = [
      'Heading level 1: Performance & Accessibility Command Center',
      'Navigation landmark: Main navigation',
      'Button: Run new audit',
      'Tab panel: Lighthouse Scores',
      'Score gauge: Performance 98 out of 100',
      'Score gauge: Accessibility 100 out of 100',
      'Link: View detailed report',
      'Button: Download results',
    ];

    let index = 0;
    const interval = setInterval(() => {
      if (index < demoAnnouncements.length) {
        setAnnouncements(prev => [...prev.slice(-4), demoAnnouncements[index]]);
        setCurrentElement(demoAnnouncements[index]);
        setIsSpeaking(true);
        setTimeout(() => setIsSpeaking(false), 1500);
        index++;
      } else {
        index = 0;
      }
    }, 2500);

    return () => clearInterval(interval);
  }, [isActive]);

  if (!isActive) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className="fixed bottom-4 left-4 right-4 z-50"
    >
      <div className="max-w-4xl mx-auto rounded-2xl border border-purple-500/30 bg-slate-900/95 backdrop-blur-xl p-4 shadow-2xl shadow-purple-500/20">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center">
              <Volume2 className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <h3 className="font-semibold text-white">Screen Reader Simulation</h3>
              <p className="text-xs text-white/50">Hear what screen reader users experience</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-white/10 transition-colors"
          >
            <VolumeX className="w-5 h-5 text-white/60" />
          </button>
        </div>

        {/* Current announcement */}
        <div className="mb-4 p-4 rounded-xl bg-purple-500/10 border border-purple-500/20">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs text-purple-400 font-medium">CURRENTLY READING</span>
            {isSpeaking && (
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
                <span className="text-xs text-purple-400">Speaking...</span>
              </span>
            )}
          </div>
          <p className="text-lg text-white font-medium">{currentElement}</p>
        </div>

        {/* Announcement history */}
        <div className="space-y-2">
          <span className="text-xs text-white/40">RECENT ANNOUNCEMENTS</span>
          <div className="flex flex-wrap gap-2">
            {announcements.map((announcement, i) => (
              <span
                key={i}
                className="px-3 py-1.5 rounded-lg bg-white/5 text-sm text-white/60"
              >
                {announcement}
              </span>
            ))}
          </div>
        </div>

        {/* Keyboard shortcuts hint */}
        <div className="mt-4 pt-4 border-t border-white/10 flex items-center gap-4 text-xs text-white/40">
          <span className="flex items-center gap-1">
            <kbd className="px-2 py-0.5 rounded bg-white/10 text-white/60">Tab</kbd>
            Navigate
          </span>
          <span className="flex items-center gap-1">
            <kbd className="px-2 py-0.5 rounded bg-white/10 text-white/60">Enter</kbd>
            Activate
          </span>
          <span className="flex items-center gap-1">
            <kbd className="px-2 py-0.5 rounded bg-white/10 text-white/60">Esc</kbd>
            Close
          </span>
        </div>
      </div>
    </motion.div>
  );
}

// =============================================================================
// MAIN PERFORMANCE APP COMPONENT
// =============================================================================

export function PerformanceApp() {
  const [activeTab, setActiveTab] = useState<'overview' | 'vitals' | 'accessibility' | 'projects'>('overview');
  const [isScreenReaderActive, setIsScreenReaderActive] = useState(false);
  const [isAuditing, setIsAuditing] = useState(false);
  const [expandedIssue, setExpandedIssue] = useState<string | null>(null);
  const { theme } = useOSStore();

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Gauge },
    { id: 'vitals', label: 'Core Web Vitals', icon: Activity },
    { id: 'accessibility', label: 'Accessibility', icon: Accessibility },
    { id: 'projects', label: 'Project Audits', icon: Layers },
  ];

  const handleRunAudit = () => {
    setIsAuditing(true);
    setTimeout(() => setIsAuditing(false), 3000);
  };

  const renderOverviewTab = () => (
    <div className="space-y-6">
      {/* Overall Score */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-6 rounded-2xl border border-white/10 bg-white/5"
      >
        <div className="flex items-center gap-8">
          <div className="flex-shrink-0">
            <ScoreGauge score={98} size={140} strokeWidth={10} />
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-semibold text-white mb-2">Excellent Performance</h3>
            <p className="text-white/60 mb-4">
              Your devOS portfolio is performing exceptionally well. All Core Web Vitals are in the green zone,
              and accessibility standards are fully met.
            </p>
            <div className="flex items-center gap-4">
              <button
                onClick={handleRunAudit}
                disabled={isAuditing}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-500/20 text-blue-400 hover:bg-blue-500/30 transition-colors disabled:opacity-50"
              >
                {isAuditing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
                {isAuditing ? 'Running...' : 'Run Audit'}
              </button>
              <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 text-white/60 hover:bg-white/10 transition-colors">
                <Download className="w-4 h-4" />
                Export Report
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Lighthouse Scores Grid */}
      <div className="grid grid-cols-5 gap-4">
        {lighthouseScores.map((score, index) => (
          <motion.div
            key={score.category}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className="p-4 rounded-2xl border border-white/10 bg-white/5 text-center"
          >
            <ScoreGauge score={score.score} size={80} strokeWidth={6} />
            <h4 className="mt-3 font-medium text-white text-sm">{score.title}</h4>
            <p className="text-xs text-white/40 mt-1">{score.score >= 90 ? 'Excellent' : score.score >= 50 ? 'Good' : 'Poor'}</p>
          </motion.div>
        ))}
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'First Contentful Paint', value: '0.8s', status: 'good' as const },
          { label: 'Speed Index', value: '1.2s', status: 'good' as const },
          { label: 'Time to Interactive', value: '1.5s', status: 'good' as const },
          { label: 'Total Blocking Time', value: '45ms', status: 'good' as const },
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + index * 0.1 }}
            className="p-4 rounded-xl border border-white/10 bg-white/5"
          >
            <p className="text-xs text-white/50 mb-1">{stat.label}</p>
            <p className="text-xl font-semibold text-emerald-400">{stat.value}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );

  const renderVitalsTab = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-4">
        {coreWebVitals.slice(0, 3).map((vital, index) => (
          <motion.div
            key={vital.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-6 rounded-2xl border border-white/10 bg-white/5"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-2xl font-bold text-white">{vital.name}</span>
              <span className={cn('px-3 py-1 rounded-full text-xs font-medium', getVitalStatusColor(vital.status))}>
                {vital.status === 'good' ? 'Good' : vital.status === 'needs-improvement' ? 'Needs Work' : 'Poor'}
              </span>
            </div>
            <p className="text-4xl font-bold text-white mb-2">
              {vital.value}{vital.unit}
            </p>
            <div className="flex items-center gap-2 text-sm text-white/50">
              <span>Target: &lt;{vital.threshold.good}{vital.unit}</span>
            </div>
            {/* Mini chart */}
            <div className="mt-4 flex items-end gap-1 h-16">
              {Array.from({ length: 12 }).map((_, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t bg-emerald-500/30"
                  style={{ height: `${40 + Math.random() * 50}%` }}
                />
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="p-6 rounded-2xl border border-white/10 bg-white/5"
      >
        <h3 className="text-lg font-semibold text-white mb-4">All Web Vitals</h3>
        <div className="space-y-4">
          {coreWebVitals.map((vital) => (
            <div key={vital.name} className="flex items-center gap-4">
              <div className="w-16 text-sm font-medium text-white">{vital.name}</div>
              <div className="flex-1">
                <div className="h-3 rounded-full bg-white/10 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min((vital.value / vital.threshold.poor) * 100, 100)}%` }}
                    className={cn('h-full rounded-full', getScoreBgColor(vital.status === 'good' ? 95 : vital.status === 'needs-improvement' ? 70 : 30))}
                  />
                </div>
              </div>
              <div className="w-20 text-right">
                <span className={cn('font-semibold', getScoreColor(vital.status === 'good' ? 95 : vital.status === 'needs-improvement' ? 70 : 30))}>
                  {vital.value}{vital.unit}
                </span>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );

  const renderAccessibilityTab = () => (
    <div className="space-y-6">
      {/* Accessibility Score */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-6 rounded-2xl border border-emerald-500/30 bg-emerald-500/10"
      >
        <div className="flex items-center gap-6">
          <ScoreGauge score={100} size={100} strokeWidth={8} />
          <div className="flex-1">
            <h3 className="text-xl font-semibold text-white mb-1">Perfect Accessibility Score</h3>
            <p className="text-white/60">
              Your site meets all WCAG 2.1 AA guidelines. All interactive elements are properly labeled,
              color contrast ratios exceed requirements, and keyboard navigation is fully supported.
            </p>
          </div>
          <button
            onClick={() => setIsScreenReaderActive(!isScreenReaderActive)}
            className={cn(
              'flex items-center gap-2 px-4 py-2 rounded-lg transition-colors',
              isScreenReaderActive
                ? 'bg-purple-500/20 text-purple-400'
                : 'bg-white/5 text-white/60 hover:bg-white/10'
            )}
          >
            {isScreenReaderActive ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            {isScreenReaderActive ? 'Stop Simulation' : 'Screen Reader Sim'}
          </button>
        </div>
      </motion.div>

      {/* Issues List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="rounded-2xl border border-white/10 bg-white/5 overflow-hidden"
      >
        <div className="p-4 border-b border-white/10 flex items-center justify-between">
          <h3 className="font-semibold text-white">Accessibility Issues</h3>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-rose-500/20 text-xs text-rose-400">
              {accessibilityIssues.filter(i => i.type === 'error').length} Errors
            </span>
            <span className="px-3 py-1 rounded-full bg-amber-500/20 text-xs text-amber-400">
              {accessibilityIssues.filter(i => i.type === 'warning').length} Warnings
            </span>
          </div>
        </div>
        <div className="divide-y divide-white/10">
          {accessibilityIssues.map((issue) => (
            <div
              key={issue.id}
              className={cn('p-4 transition-colors', expandedIssue === issue.id ? 'bg-white/5' : 'hover:bg-white/5')}
            >
              <button
                onClick={() => setExpandedIssue(expandedIssue === issue.id ? null : issue.id)}
                className="w-full flex items-start gap-3"
              >
                {getIssueTypeIcon(issue.type)}
                <div className="flex-1 text-left">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-white">{issue.message}</span>
                    <ChevronRight
                      className={cn('w-4 h-4 text-white/40 transition-transform', expandedIssue === issue.id && 'rotate-90')}
                    />
                  </div>
                  <p className="text-sm text-white/50 font-mono mt-1">{issue.element}</p>
                </div>
              </button>
              <AnimatePresence>
                {expandedIssue === issue.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className={cn('mt-3 p-4 rounded-xl border', getIssueTypeColor(issue.type))}>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-white/50">WCAG:</span>
                          <span className="text-sm text-white/70">{issue.wcag}</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="text-xs text-white/50">Fix:</span>
                          <span className="text-sm text-white/70">{issue.fix}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Accessibility Features */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { icon: Keyboard, label: 'Keyboard Nav', status: 'Supported' },
          { icon: Type, label: 'Screen Reader', status: 'Optimized' },
          { icon: Eye, label: 'Color Contrast', status: '4.5:1+' },
          { icon: Image, label: 'Alt Text', status: '100%' },
        ].map((feature, index) => (
          <motion.div
            key={feature.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 + index * 0.1 }}
            className="p-4 rounded-xl border border-white/10 bg-white/5 text-center"
          >
            <feature.icon className="w-6 h-6 text-emerald-400 mx-auto mb-2" />
            <p className="text-sm font-medium text-white">{feature.label}</p>
            <p className="text-xs text-emerald-400 mt-1">{feature.status}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );

  const renderProjectsTab = () => (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-white">Project Lighthouse Scores</h3>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 text-sm text-white/60 hover:bg-white/10 transition-colors">
            <Filter className="w-4 h-4" />
            Filter
          </button>
          <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 text-sm text-white/60 hover:bg-white/10 transition-colors">
            <RefreshCw className="w-4 h-4" />
            Refresh All
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/5 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/10 bg-white/5">
              <th className="text-left py-3 px-4 text-xs font-medium text-white/50">Project</th>
              <th className="text-center py-3 px-2 text-xs font-medium text-white/50">Perf</th>
              <th className="text-center py-3 px-2 text-xs font-medium text-white/50">A11y</th>
              <th className="text-center py-3 px-2 text-xs font-medium text-white/50">BP</th>
              <th className="text-center py-3 px-2 text-xs font-medium text-white/50">SEO</th>
              <th className="text-center py-3 px-2 text-xs font-medium text-white/50">PWA</th>
              <th className="text-center py-3 px-4 text-xs font-medium text-white/50">Issues</th>
              <th className="text-right py-3 px-4 text-xs font-medium text-white/50">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {projectAudits.map((project) => (
              <motion.tr
                key={project.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="hover:bg-white/5 transition-colors"
              >
                <td className="py-4 px-4">
                  <div>
                    <p className="font-medium text-white">{project.name}</p>
                    <p className="text-xs text-white/40">{project.url}</p>
                  </div>
                </td>
                {project.scores.map((score) => (
                  <td key={score.category} className="py-4 px-2 text-center">
                    <span className={cn(
                      'inline-flex items-center justify-center w-10 h-10 rounded-full text-sm font-bold',
                      score.score >= 90 ? 'bg-emerald-500/20 text-emerald-400' :
                      score.score >= 50 ? 'bg-amber-500/20 text-amber-400' :
                      'bg-rose-500/20 text-rose-400'
                    )}>
                      {score.score}
                    </span>
                  </td>
                ))}
                <td className="py-4 px-4 text-center">
                  <span className={cn(
                    'px-3 py-1 rounded-full text-xs',
                    project.issues === 0 ? 'bg-emerald-500/20 text-emerald-400' :
                    project.issues < 5 ? 'bg-amber-500/20 text-amber-400' :
                    'bg-rose-500/20 text-rose-400'
                  )}>
                    {project.issues}
                  </span>
                </td>
                <td className="py-4 px-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button className="p-2 rounded-lg hover:bg-white/10 transition-colors" title="View Report">
                      <FileText className="w-4 h-4 text-white/60" />
                    </button>
                    <button className="p-2 rounded-lg hover:bg-white/10 transition-colors" title="Run Audit">
                      <Play className="w-4 h-4 text-white/60" />
                    </button>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg hover:bg-white/10 transition-colors"
                      title="Open Site"
                    >
                      <ExternalLink className="w-4 h-4 text-white/60" />
                    </a>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Average Scores */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-4 rounded-2xl border border-white/10 bg-white/5"
      >
        <h4 className="text-sm font-medium text-white/50 mb-4">Average Scores Across All Projects</h4>
        <div className="flex items-center gap-8">
          {['performance', 'accessibility', 'best-practices', 'seo', 'pwa'].map((category) => {
            const avg = Math.round(
              projectAudits.reduce((sum, p) => sum + p.scores.find(s => s.category === category)!.score, 0) / projectAudits.length
            );
            return (
              <div key={category} className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-white/50 capitalize">{category.replace('-', ' ')}</span>
                  <span className={cn('text-sm font-bold', getScoreColor(avg))}>{avg}</span>
                </div>
                <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${avg}%` }}
                    className={cn('h-full rounded-full', getScoreBgColor(avg))}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );

  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-white/10">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
            <Gauge className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-white">Performance Center</h1>
            <p className="text-xs text-white/50">Lighthouse scores & accessibility reports</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-500/20 text-emerald-400">
            <CheckCircle2 className="w-4 h-4" />
            <span className="text-sm font-medium">98/100</span>
          </div>
          <button
            onClick={() => setIsScreenReaderActive(!isScreenReaderActive)}
            className={cn(
              'flex items-center gap-2 px-3 py-1.5 rounded-lg transition-colors',
              isScreenReaderActive
                ? 'bg-purple-500/20 text-purple-400'
                : 'bg-white/5 text-white/60 hover:bg-white/10'
            )}
          >
            {isScreenReaderActive ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 p-2 border-b border-white/10">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={cn(
              'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all',
              activeTab === tab.id
                ? 'bg-white/10 text-white'
                : 'text-white/50 hover:text-white/70 hover:bg-white/5'
            )}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === 'overview' && renderOverviewTab()}
            {activeTab === 'vitals' && renderVitalsTab()}
            {activeTab === 'accessibility' && renderAccessibilityTab()}
            {activeTab === 'projects' && renderProjectsTab()}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Screen Reader Simulation */}
      <AnimatePresence>
        {isScreenReaderActive && (
          <ScreenReaderSimulation
            isActive={isScreenReaderActive}
            onClose={() => setIsScreenReaderActive(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
