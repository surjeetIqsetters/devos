/**
 * devOS Learning & Roadmap Lab (Port 23000)
 * Learning streak tracker, 6-month roadmap, books, courses, experiments
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen, Target, FlaskConical, Trophy, Calendar, TrendingUp,
  Clock, Star, CheckCircle2, Circle, Play, Pause, RotateCcw,
  ChevronRight, ChevronDown, ExternalLink, Github, Youtube,
  FileText, Code2, Layers, Zap, Brain, Lightbulb, Rocket,
  Sparkles, Award, Flame, Hash, Filter, Search, Plus, MoreHorizontal
} from 'lucide-react';
import { useOSStore } from '@/core/store';
import { cn } from '@/lib/utils';

// =============================================================================
// TYPES & INTERFACES
// =============================================================================

interface LearningStreak {
  current: number;
  longest: number;
  totalDays: number;
  thisWeek: boolean[];
  history: { date: string; minutes: number; topics: string[] }[];
}

interface RoadmapItem {
  id: string;
  title: string;
  description: string;
  category: 'language' | 'framework' | 'tool' | 'concept' | 'project';
  status: 'planned' | 'in-progress' | 'completed';
  priority: 'high' | 'medium' | 'low';
  startDate?: string;
  targetDate: string;
  progress: number;
  resources: string[];
  milestones: { title: string; completed: boolean }[];
}

interface Book {
  id: string;
  title: string;
  author: string;
  cover: string;
  status: 'reading' | 'completed' | 'queued';
  progress: number;
  totalPages: number;
  currentPage: number;
  rating?: number;
  notes: string;
  tags: string[];
  started?: string;
  finished?: string;
}

interface Course {
  id: string;
  title: string;
  platform: string;
  instructor: string;
  thumbnail: string;
  status: 'in-progress' | 'completed' | 'queued';
  progress: number;
  totalLessons: number;
  completedLessons: number;
  certificate?: boolean;
  link: string;
  tags: string[];
}

interface Experiment {
  id: string;
  title: string;
  description: string;
  tech: string[];
  status: 'idea' | 'prototyping' | 'building' | 'completed' | 'abandoned';
  githubUrl?: string;
  demoUrl?: string;
  started: string;
  lastUpdated: string;
  hoursSpent: number;
  learnings: string[];
}

// =============================================================================
// MOCK DATA
// =============================================================================

const learningStreak: LearningStreak = {
  current: 47,
  longest: 89,
  totalDays: 342,
  thisWeek: [true, true, true, true, false, true, false],
  history: [
    { date: '2026-02-19', minutes: 180, topics: ['Rust', 'WebAssembly'] },
    { date: '2026-02-18', minutes: 120, topics: ['System Design', 'Distributed Systems'] },
    { date: '2026-02-17', minutes: 240, topics: ['Machine Learning', 'PyTorch'] },
    { date: '2026-02-16', minutes: 90, topics: ['TypeScript', 'Advanced Types'] },
    { date: '2026-02-15', minutes: 150, topics: ['React Server Components', 'Next.js'] },
    { date: '2026-02-14', minutes: 60, topics: ['Reading', 'Clean Architecture'] },
    { date: '2026-02-13', minutes: 200, topics: ['Go', 'Microservices'] },
  ],
};

const roadmap: RoadmapItem[] = [
  {
    id: '1',
    title: 'Master Rust',
    description: 'Deep dive into Rust for systems programming and WebAssembly',
    category: 'language',
    status: 'in-progress',
    priority: 'high',
    startDate: '2026-01-01',
    targetDate: '2026-06-30',
    progress: 35,
    resources: ['The Rust Book', 'Rust by Example', 'Rustlings'],
    milestones: [
      { title: 'Complete Rust Book', completed: true },
      { title: 'Build CLI tool', completed: true },
      { title: 'WebAssembly integration', completed: false },
      { title: 'Async Rust mastery', completed: false },
    ],
  },
  {
    id: '2',
    title: 'Machine Learning Fundamentals',
    description: 'Understanding ML algorithms and building real-world models',
    category: 'concept',
    status: 'in-progress',
    priority: 'high',
    startDate: '2026-02-01',
    targetDate: '2026-07-31',
    progress: 20,
    resources: ['Fast.ai Course', 'Hands-On ML Book', 'PyTorch Tutorials'],
    milestones: [
      { title: 'Complete Fast.ai Part 1', completed: true },
      { title: 'Build image classifier', completed: false },
      { title: 'NLP project', completed: false },
      { title: 'Deploy ML model', completed: false },
    ],
  },
  {
    id: '3',
    title: 'Kubernetes Mastery',
    description: 'Production-grade K8s deployments and management',
    category: 'tool',
    status: 'planned',
    priority: 'high',
    targetDate: '2026-05-31',
    progress: 0,
    resources: ['Kubernetes Docs', 'CKA Course', 'Kubectl Cheat Sheet'],
    milestones: [
      { title: 'K8s architecture deep dive', completed: false },
      { title: 'Deploy production app', completed: false },
      { title: 'Helm charts', completed: false },
      { title: 'CKA Certification', completed: false },
    ],
  },
  {
    id: '4',
    title: 'WebAssembly Advanced',
    description: 'WASI, component model, and advanced Wasm patterns',
    category: 'concept',
    status: 'planned',
    priority: 'medium',
    targetDate: '2026-08-31',
    progress: 0,
    resources: ['Wasm Spec', 'Wasmtime Docs', 'Component Model Proposal'],
    milestones: [
      { title: 'Wasm module optimization', completed: false },
      { title: 'WASI filesystem', completed: false },
      { title: 'Component model', completed: false },
    ],
  },
  {
    id: '5',
    title: 'GraphQL Federation',
    description: 'Building federated GraphQL architectures at scale',
    category: 'concept',
    status: 'planned',
    priority: 'medium',
    targetDate: '2026-04-30',
    progress: 0,
    resources: ['Apollo Federation Docs', 'GraphQL Spec'],
    milestones: [
      { title: 'Federation concepts', completed: false },
      { title: 'Implement gateway', completed: false },
      { title: 'Performance optimization', completed: false },
    ],
  },
  {
    id: '6',
    title: 'Real-time Systems',
    description: 'WebSockets, WebRTC, and real-time data pipelines',
    category: 'concept',
    status: 'in-progress',
    priority: 'medium',
    startDate: '2026-01-15',
    targetDate: '2026-04-15',
    progress: 45,
    resources: ['WebRTC Book', 'Socket.io Docs', 'Redis Pub/Sub'],
    milestones: [
      { title: 'WebSocket architecture', completed: true },
      { title: 'Build chat app', completed: true },
      { title: 'WebRTC video calls', completed: false },
      { title: 'Scaling real-time', completed: false },
    ],
  },
];

const books: Book[] = [
  {
    id: '1',
    title: 'The Rust Programming Language',
    author: 'Steve Klabnik & Carol Nichols',
    cover: '🦀',
    status: 'reading',
    progress: 65,
    totalPages: 552,
    currentPage: 359,
    notes: 'Ownership and borrowing concepts are game-changing. Memory safety without GC is incredible.',
    tags: ['Rust', 'Systems Programming'],
    started: '2026-01-10',
  },
  {
    id: '2',
    title: 'Designing Data-Intensive Applications',
    author: 'Martin Kleppmann',
    cover: '📊',
    status: 'reading',
    progress: 42,
    totalPages: 616,
    currentPage: 259,
    notes: 'Chapter on replication was eye-opening. Understanding consistency models is crucial.',
    tags: ['Distributed Systems', 'Databases'],
    started: '2026-02-01',
  },
  {
    id: '3',
    title: 'Clean Architecture',
    author: 'Robert C. Martin',
    cover: '🏗️',
    status: 'completed',
    progress: 100,
    totalPages: 432,
    currentPage: 432,
    rating: 5,
    notes: 'SOLID principles applied at architectural level. Dependency inversion is key.',
    tags: ['Architecture', 'Best Practices'],
    started: '2025-11-01',
    finished: '2025-12-15',
  },
  {
    id: '4',
    title: 'The Pragmatic Programmer',
    author: 'Andrew Hunt & David Thomas',
    cover: '💡',
    status: 'completed',
    progress: 100,
    totalPages: 352,
    currentPage: 352,
    rating: 5,
    notes: 'Timeless advice. DRY, orthogonality, and tracer bullets are daily practices now.',
    tags: ['Career', 'Best Practices'],
    started: '2025-09-01',
    finished: '2025-10-15',
  },
  {
    id: '5',
    title: 'Hands-On Machine Learning',
    author: 'Aurélien Géron',
    cover: '🤖',
    status: 'reading',
    progress: 25,
    totalPages: 856,
    currentPage: 214,
    notes: 'Starting with scikit-learn before deep learning. Good progression.',
    tags: ['Machine Learning', 'Python'],
    started: '2026-02-05',
  },
  {
    id: '6',
    title: 'Building Microservices',
    author: 'Sam Newman',
    cover: '🔧',
    status: 'queued',
    progress: 0,
    totalPages: 616,
    currentPage: 0,
    notes: '',
    tags: ['Microservices', 'Architecture'],
  },
  {
    id: '7',
    title: 'System Design Interview',
    author: 'Alex Xu',
    cover: '🎯',
    status: 'queued',
    progress: 0,
    totalPages: 309,
    currentPage: 0,
    notes: '',
    tags: ['System Design', 'Interview Prep'],
  },
];

const courses: Course[] = [
  {
    id: '1',
    title: 'Fast.ai Practical Deep Learning',
    platform: 'Fast.ai',
    instructor: 'Jeremy Howard',
    thumbnail: '🧠',
    status: 'in-progress',
    progress: 35,
    totalLessons: 24,
    completedLessons: 8,
    link: 'https://course.fast.ai',
    tags: ['Machine Learning', 'Deep Learning', 'Python'],
  },
  {
    id: '2',
    title: 'Kubernetes for Developers',
    platform: 'Udemy',
    instructor: 'Stephen Grider',
    thumbnail: '☸️',
    status: 'in-progress',
    progress: 20,
    totalLessons: 186,
    completedLessons: 37,
    link: 'https://udemy.com',
    tags: ['Kubernetes', 'DevOps', 'Docker'],
  },
  {
    id: '3',
    title: 'Advanced React Patterns',
    platform: 'Frontend Masters',
    instructor: 'Lydia Hallie',
    thumbnail: '⚛️',
    status: 'completed',
    progress: 100,
    totalLessons: 42,
    completedLessons: 42,
    certificate: true,
    link: 'https://frontendmasters.com',
    tags: ['React', 'JavaScript', 'Patterns'],
  },
  {
    id: '4',
    title: 'Web Security Fundamentals',
    platform: 'Pluralsight',
    instructor: 'Troy Hunt',
    thumbnail: '🔒',
    status: 'completed',
    progress: 100,
    totalLessons: 28,
    completedLessons: 28,
    certificate: true,
    link: 'https://pluralsight.com',
    tags: ['Security', 'Web', 'Best Practices'],
  },
  {
    id: '5',
    title: 'Rust Zero to Production',
    platform: 'Zero to Production',
    instructor: 'Luca Palmieri',
    thumbnail: '🦀',
    status: 'in-progress',
    progress: 15,
    totalLessons: 12,
    completedLessons: 2,
    link: 'https://zero2prod.com',
    tags: ['Rust', 'Backend', 'Testing'],
  },
];

const experiments: Experiment[] = [
  {
    id: '1',
    title: 'Rust + WebAssembly Image Processor',
    description: 'High-performance image processing in the browser using Rust and Wasm',
    tech: ['Rust', 'WebAssembly', 'Canvas API'],
    status: 'building',
    githubUrl: 'https://github.com/johndoe/wasm-image-proc',
    demoUrl: 'https://wasm-image.demo',
    started: '2026-01-15',
    lastUpdated: '2026-02-18',
    hoursSpent: 42,
    learnings: ['Wasm memory management', 'Rust FFI', 'Canvas performance'],
  },
  {
    id: '2',
    title: 'Real-time Collaborative Whiteboard',
    description: 'Figma-like whiteboard with CRDTs for conflict-free collaboration',
    tech: ['TypeScript', 'Yjs', 'Canvas', 'WebSockets'],
    status: 'prototyping',
    githubUrl: 'https://github.com/johndoe/collab-whiteboard',
    started: '2026-02-01',
    lastUpdated: '2026-02-17',
    hoursSpent: 18,
    learnings: ['CRDT concepts', 'Operational transforms', 'Canvas optimization'],
  },
  {
    id: '3',
    title: 'AI Code Review Bot',
    description: 'GitHub bot that uses LLMs to review pull requests',
    tech: ['Python', 'OpenAI API', 'GitHub Actions'],
    status: 'idea',
    started: '2026-02-10',
    lastUpdated: '2026-02-10',
    hoursSpent: 2,
    learnings: [],
  },
  {
    id: '4',
    title: 'Custom React Renderer',
    description: 'Building a custom React renderer for terminal UIs',
    tech: ['React', 'TypeScript', 'Node.js'],
    status: 'completed',
    githubUrl: 'https://github.com/johndoe/term-react',
    started: '2025-12-01',
    lastUpdated: '2026-01-15',
    hoursSpent: 28,
    learnings: ['React reconciler', 'Fiber architecture', 'Terminal escape codes'],
  },
  {
    id: '5',
    title: 'Distributed Key-Value Store',
    description: 'Raft consensus implementation in Go',
    tech: ['Go', 'Raft', 'gRPC'],
    status: 'abandoned',
    githubUrl: 'https://github.com/johndoe/go-raft-kv',
    started: '2025-10-01',
    lastUpdated: '2025-11-15',
    hoursSpent: 35,
    learnings: ['Raft is complex', 'Distributed systems are hard', 'Testing distributed code'],
  },
];

// =============================================================================
// UTILITY FUNCTIONS
// =============================================================================

const getCategoryIcon = (category: RoadmapItem['category']) => {
  switch (category) {
    case 'language': return <Code2 className="w-4 h-4" />;
    case 'framework': return <Layers className="w-4 h-4" />;
    case 'tool': return <Zap className="w-4 h-4" />;
    case 'concept': return <Brain className="w-4 h-4" />;
    case 'project': return <Rocket className="w-4 h-4" />;
  }
};

const getCategoryColor = (category: RoadmapItem['category']) => {
  switch (category) {
    case 'language': return 'text-blue-400 bg-blue-500/20';
    case 'framework': return 'text-purple-400 bg-purple-500/20';
    case 'tool': return 'text-amber-400 bg-amber-500/20';
    case 'concept': return 'text-emerald-400 bg-emerald-500/20';
    case 'project': return 'text-rose-400 bg-rose-500/20';
  }
};

const getStatusColor = (status: RoadmapItem['status']) => {
  switch (status) {
    case 'completed': return 'text-emerald-400';
    case 'in-progress': return 'text-blue-400';
    case 'planned': return 'text-slate-400';
  }
};

// =============================================================================
// MAIN LEARNING LAB APP COMPONENT
// =============================================================================

export function LearningLabApp() {
  const [activeTab, setActiveTab] = useState<'streak' | 'roadmap' | 'books' | 'courses' | 'experiments'>('streak');
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const { theme } = useOSStore();

  const tabs = [
    { id: 'streak', label: 'Streak', icon: Flame },
    { id: 'roadmap', label: 'Roadmap', icon: Target },
    { id: 'books', label: 'Books', icon: BookOpen },
    { id: 'courses', label: 'Courses', icon: Play },
    { id: 'experiments', label: 'Experiments', icon: FlaskConical },
  ];

  const renderStreakTab = () => (
    <div className="space-y-6">
      {/* Streak Stats */}
      <div className="grid grid-cols-3 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6 rounded-2xl border border-orange-500/30 bg-gradient-to-br from-orange-500/20 to-amber-500/10"
        >
          <div className="flex items-center gap-3 mb-2">
            <Flame className="w-6 h-6 text-orange-400" />
            <span className="text-sm text-orange-300">Current Streak</span>
          </div>
          <p className="text-4xl font-bold text-white">{learningStreak.current}</p>
          <p className="text-sm text-white/50 mt-1">days</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="p-6 rounded-2xl border border-white/10 bg-white/5"
        >
          <div className="flex items-center gap-3 mb-2">
            <Trophy className="w-6 h-6 text-amber-400" />
            <span className="text-sm text-white/50">Longest Streak</span>
          </div>
          <p className="text-4xl font-bold text-white">{learningStreak.longest}</p>
          <p className="text-sm text-white/50 mt-1">days</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="p-6 rounded-2xl border border-white/10 bg-white/5"
        >
          <div className="flex items-center gap-3 mb-2">
            <Calendar className="w-6 h-6 text-blue-400" />
            <span className="text-sm text-white/50">Total Days</span>
          </div>
          <p className="text-4xl font-bold text-white">{learningStreak.totalDays}</p>
          <p className="text-sm text-white/50 mt-1">learning days</p>
        </motion.div>
      </div>

      {/* Weekly Calendar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="p-6 rounded-2xl border border-white/10 bg-white/5"
      >
        <h3 className="text-lg font-semibold text-white mb-4">This Week</h3>
        <div className="flex items-center justify-between">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => (
            <div key={day} className="flex flex-col items-center gap-2">
              <div
                className={cn(
                  'w-12 h-12 rounded-xl flex items-center justify-center transition-all',
                  learningStreak.thisWeek[i]
                    ? 'bg-gradient-to-br from-orange-500 to-amber-500 shadow-lg shadow-orange-500/30'
                    : 'bg-white/5'
                )}
              >
                {learningStreak.thisWeek[i] && <CheckCircle2 className="w-6 h-6 text-white" />}
              </div>
              <span className="text-xs text-white/50">{day}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="p-6 rounded-2xl border border-white/10 bg-white/5"
      >
        <h3 className="text-lg font-semibold text-white mb-4">Recent Activity</h3>
        <div className="space-y-3">
          {learningStreak.history.map((day, i) => (
            <div key={day.date} className="flex items-center gap-4 p-3 rounded-xl bg-white/5">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500/20 to-amber-500/20 flex items-center justify-center">
                <Clock className="w-5 h-5 text-orange-400" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-white">{new Date(day.date).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}</p>
                <div className="flex items-center gap-2 mt-1">
                  {day.topics.map(topic => (
                    <span key={topic} className="px-2 py-0.5 rounded-full bg-white/10 text-xs text-white/60">
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
              <span className="text-sm text-white/60">{day.minutes} min</span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );

  const renderRoadmapTab = () => (
    <div className="space-y-4">
      {roadmap.map((item, index) => (
        <motion.div
          key={item.id}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 }}
          className="p-5 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors"
        >
          <div className="flex items-start gap-4">
            <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center', getCategoryColor(item.category))}>
              {getCategoryIcon(item.category)}
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                <span className={cn('text-sm font-medium', getStatusColor(item.status))}>
                  {item.status === 'in-progress' && '● In Progress'}
                  {item.status === 'completed' && '✓ Completed'}
                  {item.status === 'planned' && '○ Planned'}
                </span>
              </div>
              <p className="text-sm text-white/60 mb-3">{item.description}</p>
              
              {/* Progress Bar */}
              <div className="mb-4">
                <div className="flex items-center justify-between text-xs text-white/50 mb-1">
                  <span>Progress</span>
                  <span>{item.progress}%</span>
                </div>
                <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${item.progress}%` }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className={cn(
                      'h-full rounded-full',
                      item.status === 'completed' ? 'bg-emerald-500' : 'bg-blue-500'
                    )}
                  />
                </div>
              </div>

              {/* Milestones */}
              <div className="flex flex-wrap gap-2 mb-3">
                {item.milestones.map((milestone) => (
                  <span
                    key={milestone.title}
                    className={cn(
                      'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs',
                      milestone.completed
                        ? 'bg-emerald-500/20 text-emerald-400'
                        : 'bg-white/5 text-white/40'
                    )}
                  >
                    {milestone.completed ? <CheckCircle2 className="w-3 h-3" /> : <Circle className="w-3 h-3" />}
                    {milestone.title}
                  </span>
                ))}
              </div>

              {/* Resources */}
              <div className="flex items-center gap-2">
                <span className="text-xs text-white/40">Resources:</span>
                {item.resources.map((resource) => (
                  <span key={resource} className="px-2 py-0.5 rounded bg-white/5 text-xs text-white/50">
                    {resource}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );

  const renderBooksTab = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {books.map((book, index) => (
        <motion.div
          key={book.id}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.05 }}
          onClick={() => setSelectedBook(book)}
          className="p-5 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors cursor-pointer"
        >
          <div className="flex gap-4">
            <div className="w-20 h-28 rounded-xl bg-gradient-to-br from-amber-500/20 to-orange-500/20 flex items-center justify-center text-4xl flex-shrink-0">
              {book.cover}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between mb-1">
                <h3 className="font-semibold text-white truncate">{book.title}</h3>
                {book.status === 'reading' && <span className="px-2 py-0.5 rounded-full bg-blue-500/20 text-xs text-blue-400">Reading</span>}
                {book.status === 'completed' && <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-xs text-emerald-400">Done</span>}
                {book.status === 'queued' && <span className="px-2 py-0.5 rounded-full bg-white/10 text-xs text-white/50">Queued</span>}
              </div>
              <p className="text-sm text-white/60 mb-3">{book.author}</p>
              
              {book.status === 'reading' && (
                <>
                  <div className="flex items-center justify-between text-xs text-white/50 mb-1">
                    <span>{book.currentPage} / {book.totalPages} pages</span>
                    <span>{book.progress}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${book.progress}%` }}
                      className="h-full rounded-full bg-amber-500"
                    />
                  </div>
                </>
              )}
              
              {book.status === 'completed' && book.rating && (
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={cn(
                        'w-4 h-4',
                        i < book.rating! ? 'text-amber-400 fill-amber-400' : 'text-white/20'
                      )}
                    />
                  ))}
                </div>
              )}
              
              <div className="flex flex-wrap gap-1 mt-3">
                {book.tags.map(tag => (
                  <span key={tag} className="px-2 py-0.5 rounded-full bg-white/5 text-xs text-white/50">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );

  const renderCoursesTab = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {courses.map((course, index) => (
        <motion.div
          key={course.id}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.05 }}
          className="p-5 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors"
        >
          <div className="flex gap-4">
            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-violet-500/20 to-purple-500/20 flex items-center justify-center text-3xl flex-shrink-0">
              {course.thumbnail}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between mb-1">
                <h3 className="font-semibold text-white truncate">{course.title}</h3>
                {course.certificate && <Award className="w-5 h-5 text-amber-400" />}
              </div>
              <p className="text-sm text-white/60">{course.instructor}</p>
              <p className="text-xs text-white/40 mb-3">{course.platform}</p>
              
              <div className="flex items-center justify-between text-xs text-white/50 mb-1">
                <span>{course.completedLessons} / {course.totalLessons} lessons</span>
                <span>{course.progress}%</span>
              </div>
              <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${course.progress}%` }}
                  className={cn(
                    'h-full rounded-full',
                    course.progress === 100 ? 'bg-emerald-500' : 'bg-violet-500'
                  )}
                />
              </div>
              
              <div className="flex flex-wrap gap-1 mt-3">
                {course.tags.map(tag => (
                  <span key={tag} className="px-2 py-0.5 rounded-full bg-white/5 text-xs text-white/50">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );

  const renderExperimentsTab = () => (
    <div className="space-y-4">
      {experiments.map((exp, index) => (
        <motion.div
          key={exp.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="p-5 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors"
        >
          <div className="flex items-start justify-between mb-3">
            <div>
              <h3 className="text-lg font-semibold text-white">{exp.title}</h3>
              <p className="text-sm text-white/60">{exp.description}</p>
            </div>
            <span className={cn(
              'px-3 py-1 rounded-full text-xs',
              exp.status === 'building' && 'bg-blue-500/20 text-blue-400',
              exp.status === 'prototyping' && 'bg-amber-500/20 text-amber-400',
              exp.status === 'completed' && 'bg-emerald-500/20 text-emerald-400',
              exp.status === 'abandoned' && 'bg-rose-500/20 text-rose-400',
              exp.status === 'idea' && 'bg-white/10 text-white/50',
            )}>
              {exp.status}
            </span>
          </div>
          
          <div className="flex flex-wrap gap-2 mb-3">
            {exp.tech.map(t => (
              <span key={t} className="px-2 py-1 rounded-lg bg-white/10 text-xs text-white/70">
                {t}
              </span>
            ))}
          </div>
          
          <div className="flex items-center gap-4 text-sm text-white/50 mb-3">
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {exp.hoursSpent} hours
            </span>
            <span>Started {new Date(exp.started).toLocaleDateString()}</span>
          </div>
          
          {exp.learnings.length > 0 && (
            <div className="space-y-1">
              <span className="text-xs text-white/40">Key Learnings:</span>
              {exp.learnings.map((learning, i) => (
                <div key={i} className="flex items-center gap-2 text-sm text-white/60">
                  <Lightbulb className="w-4 h-4 text-amber-400" />
                  {learning}
                </div>
              ))}
            </div>
          )}
          
          <div className="flex items-center gap-2 mt-4">
            {exp.githubUrl && (
              <a
                href={exp.githubUrl}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 text-sm text-white/60 hover:bg-white/10 hover:text-white transition-colors"
              >
                <Github className="w-4 h-4" />
                Code
              </a>
            )}
            {exp.demoUrl && (
              <a
                href={exp.demoUrl}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 text-sm text-white/60 hover:bg-white/10 hover:text-white transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                Demo
              </a>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  );

  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-white/10">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
            <Brain className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-white">Learning Lab</h1>
            <p className="text-xs text-white/50">{learningStreak.current} day streak · {books.filter(b => b.status === 'reading').length} books · {courses.filter(c => c.status === 'in-progress').length} courses</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-orange-500/20 text-orange-400">
            <Flame className="w-4 h-4" />
            <span className="text-sm font-medium">{learningStreak.current} day streak</span>
          </div>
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
            {activeTab === 'streak' && renderStreakTab()}
            {activeTab === 'roadmap' && renderRoadmapTab()}
            {activeTab === 'books' && renderBooksTab()}
            {activeTab === 'courses' && renderCoursesTab()}
            {activeTab === 'experiments' && renderExperimentsTab()}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Book Detail Modal */}
      <AnimatePresence>
        {selectedBook && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedBook(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-2xl border border-white/10 bg-slate-900/95 backdrop-blur-xl p-6"
            >
              <div className="flex gap-4">
                <div className="w-24 h-32 rounded-xl bg-gradient-to-br from-amber-500/20 to-orange-500/20 flex items-center justify-center text-5xl flex-shrink-0">
                  {selectedBook.cover}
                </div>
                <div className="flex-1">
                  <h2 className="text-xl font-semibold text-white mb-1">{selectedBook.title}</h2>
                  <p className="text-white/60 mb-2">{selectedBook.author}</p>
                  <div className="flex items-center gap-2 mb-4">
                    {selectedBook.status === 'reading' && <span className="px-2 py-0.5 rounded-full bg-blue-500/20 text-xs text-blue-400">Reading</span>}
                    {selectedBook.status === 'completed' && <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-xs text-emerald-400">Completed</span>}
                    {selectedBook.status === 'queued' && <span className="px-2 py-0.5 rounded-full bg-white/10 text-xs text-white/50">Queued</span>}
                  </div>
                  {selectedBook.rating && (
                    <div className="flex items-center gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={cn(
                            'w-5 h-5',
                            i < selectedBook.rating! ? 'text-amber-400 fill-amber-400' : 'text-white/20'
                          )}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>
              
              {selectedBook.notes && (
                <div className="mt-6">
                  <h3 className="text-sm font-medium text-white/50 mb-2">Notes</h3>
                  <p className="text-sm text-white/70 bg-white/5 rounded-xl p-4">{selectedBook.notes}</p>
                </div>
              )}
              
              <div className="flex items-center justify-end gap-2 mt-6">
                <button
                  onClick={() => setSelectedBook(null)}
                  className="px-4 py-2 rounded-lg bg-white/5 text-white/60 hover:bg-white/10 transition-colors"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default LearningLabApp;
