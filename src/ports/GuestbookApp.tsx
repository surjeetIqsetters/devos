/**
 * devOS Guestbook (Port 9000)
 * Interactive guestbook with world map of signatures and confetti effects
 */

import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MessageSquare, Send, MapPin, Globe, Heart, Star, Sparkles,
  User, Calendar, Flag, X, Filter, Search, RefreshCw, Download,
  Share2, ThumbsUp, MessageCircle, MoreHorizontal, CheckCircle2
} from 'lucide-react';
import { useOSStore } from '@/core/store';
import { cn } from '@/lib/utils';

// =============================================================================
// TYPES & INTERFACES
// =============================================================================

interface GuestbookEntry {
  id: string;
  name: string;
  message: string;
  country: string;
  flag: string;
  coordinates: { lat: number; lng: number };
  timestamp: Date;
  likes: number;
  isLiked: boolean;
  avatar?: string;
  website?: string;
  tags: string[];
}

interface ConfettiParticle {
  id: number;
  x: number;
  y: number;
  color: string;
  size: number;
  rotation: number;
  velocityX: number;
  velocityY: number;
}

// =============================================================================
// MOCK DATA
// =============================================================================

const initialEntries: GuestbookEntry[] = [
  {
    id: '1',
    name: 'Alex Chen',
    message: 'Absolutely incredible portfolio! The attention to detail is mind-blowing. Love the OS concept! 🚀',
    country: 'San Francisco, USA',
    flag: '🇺🇸',
    coordinates: { lat: 37.7749, lng: -122.4194 },
    timestamp: new Date(Date.now() - 1000 * 60 * 5),
    likes: 24,
    isLiked: false,
    tags: ['inspiring', 'portfolio'],
  },
  {
    id: '2',
    name: 'Maria Santos',
    message: 'This is the most creative developer portfolio I\'ve ever seen. The terminal commands are so fun!',
    country: 'Lisbon, Portugal',
    flag: '🇵🇹',
    coordinates: { lat: 38.7223, lng: -9.1393 },
    timestamp: new Date(Date.now() - 1000 * 60 * 30),
    likes: 18,
    isLiked: true,
    tags: ['creative', 'fun'],
  },
  {
    id: '3',
    name: 'Hans Müller',
    message: 'The glassmorphism design is executed perfectly. Great work on the animations!',
    country: 'Berlin, Germany',
    flag: '🇩🇪',
    coordinates: { lat: 52.5200, lng: 13.4050 },
    timestamp: new Date(Date.now() - 1000 * 60 * 60),
    likes: 32,
    isLiked: false,
    tags: ['design', 'animation'],
  },
  {
    id: '4',
    name: 'Yuki Tanaka',
    message: '凄い！本当に素晴らしい作品です。日本から応援しています！',
    country: 'Tokyo, Japan',
    flag: '🇯🇵',
    coordinates: { lat: 35.6762, lng: 139.6503 },
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
    likes: 45,
    isLiked: false,
    tags: ['amazing', 'japan'],
  },
  {
    id: '5',
    name: 'Emma Wilson',
    message: 'Found this through Twitter. The devOS concept is genius! Bookmarked for inspiration.',
    country: 'London, UK',
    flag: '🇬🇧',
    coordinates: { lat: 51.5074, lng: -0.1278 },
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 3),
    likes: 27,
    isLiked: true,
    tags: ['twitter', 'inspiration'],
  },
  {
    id: '6',
    name: 'Lucas Silva',
    message: 'Muito bom! Adorei a experiência do usuário. Parabéns pelo trabalho! 🇧🇷',
    country: 'São Paulo, Brazil',
    flag: '🇧🇷',
    coordinates: { lat: -23.5505, lng: -46.6333 },
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4),
    likes: 19,
    isLiked: false,
    tags: ['brazil', 'ux'],
  },
  {
    id: '7',
    name: 'Sophie Dubois',
    message: 'Le design est magnifique! J\'adore l\'interface en verre. Bravo! 👏',
    country: 'Paris, France',
    flag: '🇫🇷',
    coordinates: { lat: 48.8566, lng: 2.3522 },
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5),
    likes: 21,
    isLiked: false,
    tags: ['france', 'design'],
  },
  {
    id: '8',
    name: 'Raj Patel',
    message: 'The tech stack showcase is so well done. Learned about some new tools!',
    country: 'Mumbai, India',
    flag: '🇮🇳',
    coordinates: { lat: 19.0760, lng: 72.8777 },
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 6),
    likes: 15,
    isLiked: false,
    tags: ['tech', 'learning'],
  },
  {
    id: '9',
    name: 'Oliver Andersen',
    message: 'Clean code, beautiful design, smooth animations. Everything a portfolio should be!',
    country: 'Copenhagen, Denmark',
    flag: '🇩🇰',
    coordinates: { lat: 55.6761, lng: 12.5683 },
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 8),
    likes: 33,
    isLiked: true,
    tags: ['clean', 'perfect'],
  },
  {
    id: '10',
    name: 'Zhang Wei',
    message: '非常棒的创意！操作系统风格的个人网站太酷了。期待更多作品！',
    country: 'Shanghai, China',
    flag: '🇨🇳',
    coordinates: { lat: 31.2304, lng: 121.4737 },
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 12),
    likes: 28,
    isLiked: false,
    tags: ['china', 'creative'],
  },
  {
    id: '11',
    name: 'Isabella Rossi',
    message: 'Che portfolio incredibile! Il concetto di devOS è semplicemente geniale! 🇮🇹',
    country: 'Rome, Italy',
    flag: '🇮🇹',
    coordinates: { lat: 41.9028, lng: 12.4964 },
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 16),
    likes: 22,
    isLiked: false,
    tags: ['italy', 'amazing'],
  },
  {
    id: '12',
    name: 'Kim Min-jae',
    message: '정말 멋진 포트폴리오입니다! 디자인과 기능 모두 훌륭해요. 🇰🇷',
    country: 'Seoul, South Korea',
    flag: '🇰🇷',
    coordinates: { lat: 37.5665, lng: 126.9780 },
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 20),
    likes: 36,
    isLiked: true,
    tags: ['korea', 'awesome'],
  },
];

const countries = [
  { name: 'United States', flag: '🇺🇸', lat: 37.0902, lng: -95.7129 },
  { name: 'United Kingdom', flag: '🇬🇧', lat: 55.3781, lng: -3.4360 },
  { name: 'Germany', flag: '🇩🇪', lat: 51.1657, lng: 10.4515 },
  { name: 'France', flag: '🇫🇷', lat: 46.2276, lng: 2.2137 },
  { name: 'Japan', flag: '🇯🇵', lat: 36.2048, lng: 138.2529 },
  { name: 'Brazil', flag: '🇧🇷', lat: -14.2350, lng: -51.9253 },
  { name: 'Canada', flag: '🇨🇦', lat: 56.1304, lng: -106.3468 },
  { name: 'Australia', flag: '🇦🇺', lat: -25.2744, lng: 133.7751 },
  { name: 'India', flag: '🇮🇳', lat: 20.5937, lng: 78.9629 },
  { name: 'China', flag: '🇨🇳', lat: 35.8617, lng: 104.1954 },
  { name: 'South Korea', flag: '🇰🇷', lat: 35.9078, lng: 127.7669 },
  { name: 'Italy', flag: '🇮🇹', lat: 41.8719, lng: 12.5674 },
  { name: 'Spain', flag: '🇪🇸', lat: 40.4637, lng: -3.7492 },
  { name: 'Netherlands', flag: '🇳🇱', lat: 52.1326, lng: 5.2913 },
  { name: 'Sweden', flag: '🇸🇪', lat: 60.1282, lng: 18.6435 },
  { name: 'Singapore', flag: '🇸🇬', lat: 1.3521, lng: 103.8198 },
];

const suggestedMessages = [
  'Love the devOS concept! 🚀',
  'Amazing portfolio design! ✨',
  'The terminal is so cool! 💻',
  'Incredible attention to detail! 🎨',
  'Best portfolio I\'ve seen! 🔥',
  'The animations are so smooth! ⚡',
];

// =============================================================================
// CONFETTI COMPONENT
// =============================================================================

const Confetti = ({ trigger }: { trigger: number }) => {
  const [particles, setParticles] = useState<ConfettiParticle[]>([]);
  const animationRef = useRef<number | null>(null);

  const colors = ['#6366F1', '#10B981', '#F59E0B', '#EC4899', '#8B5CF6', '#EF4444', '#00D8FF'];

  useEffect(() => {
    if (trigger === 0) return;

    const newParticles: ConfettiParticle[] = Array.from({ length: 100 }, (_, i) => ({
      id: i,
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: Math.random() * 8 + 4,
      rotation: Math.random() * 360,
      velocityX: (Math.random() - 0.5) * 20,
      velocityY: (Math.random() - 0.5) * 20 - 10,
    }));

    setParticles(newParticles);

    const animate = () => {
      setParticles((prev) =>
        prev
          .map((p) => ({
            ...p,
            x: p.x + p.velocityX,
            y: p.y + p.velocityY,
            velocityY: p.velocityY + 0.5,
            rotation: p.rotation + 10,
          }))
          .filter((p) => p.y < window.innerHeight + 100)
      );
      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [trigger]);

  if (particles.length === 0) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 2 }}
          className="absolute"
          style={{
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            transform: `rotate(${p.rotation}deg)`,
          }}
        />
      ))}
    </div>
  );
};

// =============================================================================
// WORLD MAP COMPONENT
// =============================================================================

const WorldMap = ({ entries, onCountryClick }: { entries: GuestbookEntry[]; onCountryClick: (country: string) => void }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | null>(null);
  const pulseRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth * 2;
      canvas.height = canvas.offsetHeight * 2;
      ctx.scale(2, 2);
    };
    resize();
    window.addEventListener('resize', resize);

    // Simplified world map dots
    const mapDots: { x: number; y: number; active: boolean }[] = [];
    const rows = 30;
    const cols = 60;

    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const x = (col / cols) * canvas.offsetWidth;
        const y = (row / rows) * canvas.offsetHeight;
        
        // Create continent-like shapes using noise
        const noise = Math.sin(row * 0.3) * Math.cos(col * 0.2) + Math.sin(row * 0.5 + col * 0.3);
        if (noise > 0.2) {
          mapDots.push({ x, y, active: false });
        }
      }
    }

    // Mark active locations
    entries.forEach((entry) => {
      const mapX = ((entry.coordinates.lng + 180) / 360) * canvas.offsetWidth;
      const mapY = ((90 - entry.coordinates.lat) / 180) * canvas.offsetHeight;
      
      mapDots.forEach((dot) => {
        const dist = Math.sqrt(Math.pow(dot.x - mapX, 2) + Math.pow(dot.y - mapY, 2));
        if (dist < 30) {
          dot.active = true;
        }
      });
    });

    const animate = () => {
      pulseRef.current += 0.05;
      ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);

      // Draw map dots
      mapDots.forEach((dot) => {
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, dot.active ? 2 : 1, 0, Math.PI * 2);
        ctx.fillStyle = dot.active ? 'rgba(99, 102, 241, 0.8)' : 'rgba(99, 102, 241, 0.2)';
        ctx.fill();
      });

      // Draw entry points with pulse
      entries.forEach((entry, index) => {
        const x = ((entry.coordinates.lng + 180) / 360) * canvas.offsetWidth;
        const y = ((90 - entry.coordinates.lat) / 180) * canvas.offsetHeight;

        // Pulse effect
        const pulse = Math.sin(pulseRef.current + index) * 0.5 + 0.5;
        
        ctx.beginPath();
        ctx.arc(x, y, 6 + pulse * 4, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(99, 102, 241, ${0.2 * pulse})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fillStyle = '#6366F1';
        ctx.fill();

        // Glow
        ctx.beginPath();
        ctx.arc(x, y, 8, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(99, 102, 241, 0.3)';
        ctx.fill();
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [entries]);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full cursor-crosshair"
      style={{ width: '100%', height: '100%' }}
    />
  );
};

// =============================================================================
// ENTRY CARD COMPONENT
// =============================================================================

const EntryCard = ({
  entry,
  onLike,
}: {
  entry: GuestbookEntry;
  onLike: (id: string) => void;
}) => {
  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (minutes < 1) return 'just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return date.toLocaleDateString();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-4 rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-colors"
    >
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-medium flex-shrink-0">
          {entry.name.charAt(0).toUpperCase()}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-medium text-white">{entry.name}</span>
            <span className="text-lg">{entry.flag}</span>
            <span className="text-xs text-white/50">{entry.country}</span>
            <span className="text-xs text-white/30">·</span>
            <span className="text-xs text-white/50">{formatTime(entry.timestamp)}</span>
          </div>
          <p className="mt-2 text-sm text-white/80 leading-relaxed">{entry.message}</p>
          <div className="mt-3 flex items-center gap-4">
            <button
              onClick={() => onLike(entry.id)}
              className={cn(
                'flex items-center gap-1.5 text-xs transition-colors',
                entry.isLiked ? 'text-rose-400' : 'text-white/50 hover:text-white/70'
              )}
            >
              <Heart className={cn('w-4 h-4', entry.isLiked && 'fill-current')} />
              <span>{entry.likes}</span>
            </button>
            <button className="flex items-center gap-1.5 text-xs text-white/50 hover:text-white/70 transition-colors">
              <MessageCircle className="w-4 h-4" />
              <span>Reply</span>
            </button>
            <button className="flex items-center gap-1.5 text-xs text-white/50 hover:text-white/70 transition-colors">
              <Share2 className="w-4 h-4" />
              <span>Share</span>
            </button>
          </div>
          {entry.tags.length > 0 && (
            <div className="mt-3 flex items-center gap-2 flex-wrap">
              {entry.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 rounded-full text-xs bg-white/10 text-white/60"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

// =============================================================================
// MAIN GUESTBOOK APP COMPONENT
// =============================================================================

export function GuestbookApp() {
  const [entries, setEntries] = useState<GuestbookEntry[]>(initialEntries);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [selectedCountry, setSelectedCountry] = useState(countries[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [confettiTrigger, setConfettiTrigger] = useState(0);
  const [activeView, setActiveView] = useState<'list' | 'map'>('list');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const { theme } = useOSStore();

  const allTags = useMemo(() => {
    const tags = new Set<string>();
    entries.forEach((entry) => entry.tags.forEach((tag) => tags.add(tag)));
    return Array.from(tags);
  }, [entries]);

  const filteredEntries = useMemo(() => {
    return entries.filter((entry) => {
      const matchesSearch =
        searchQuery === '' ||
        entry.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        entry.message.toLowerCase().includes(searchQuery.toLowerCase()) ||
        entry.country.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesTag = selectedTag === null || entry.tags.includes(selectedTag);
      return matchesSearch && matchesTag;
    });
  }, [entries, searchQuery, selectedTag]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    const newEntry: GuestbookEntry = {
      id: Date.now().toString(),
      name: name.trim(),
      message: message.trim(),
      country: selectedCountry.name,
      flag: selectedCountry.flag,
      coordinates: { lat: selectedCountry.lat, lng: selectedCountry.lng },
      timestamp: new Date(),
      likes: 0,
      isLiked: false,
      tags: ['guest'],
    };

    setEntries([newEntry, ...entries]);
    setName('');
    setMessage('');
    setShowForm(false);
    setConfettiTrigger((prev) => prev + 1);
  };

  const handleLike = (id: string) => {
    setEntries((prev) =>
      prev.map((entry) =>
        entry.id === id
          ? {
              ...entry,
              likes: entry.isLiked ? entry.likes - 1 : entry.likes + 1,
              isLiked: !entry.isLiked,
            }
          : entry
      )
    );
  };

  const totalLikes = entries.reduce((sum, entry) => sum + entry.likes, 0);
  const uniqueCountries = new Set(entries.map((e) => e.country)).size;

  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800">
      <Confetti trigger={confettiTrigger} />

      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-white/10">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center">
            <MessageSquare className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-white">Guestbook</h1>
            <p className="text-xs text-white/50">
              {entries.length} signatures from {uniqueCountries} countries
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* View Toggle */}
          <div className="flex items-center bg-white/5 rounded-lg p-1">
            <button
              onClick={() => setActiveView('list')}
              className={cn(
                'px-3 py-1.5 rounded-md text-xs font-medium transition-all',
                activeView === 'list'
                  ? 'bg-white/10 text-white'
                  : 'text-white/50 hover:text-white/70'
              )}
            >
              List
            </button>
            <button
              onClick={() => setActiveView('map')}
              className={cn(
                'px-3 py-1.5 rounded-md text-xs font-medium transition-all',
                activeView === 'map'
                  ? 'bg-white/10 text-white'
                  : 'text-white/50 hover:text-white/70'
              )}
            >
              Map
            </button>
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
            <input
              type="text"
              placeholder="Search entries..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-4 py-2 rounded-lg bg-white/5 border border-white/10 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-indigo-500/50 w-48"
            />
          </div>

          {/* Sign Button */}
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-pink-500 to-rose-500 text-white text-sm font-medium hover:opacity-90 transition-opacity"
          >
            <Sparkles className="w-4 h-4" />
            Sign Guestbook
          </button>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="flex items-center gap-6 px-4 py-3 border-b border-white/10 bg-white/5">
        <div className="flex items-center gap-2">
          <MessageSquare className="w-4 h-4 text-indigo-400" />
          <span className="text-sm text-white/70">
            <span className="font-semibold text-white">{entries.length}</span> signatures
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4 text-emerald-400" />
          <span className="text-sm text-white/70">
            <span className="font-semibold text-white">{uniqueCountries}</span> countries
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Heart className="w-4 h-4 text-rose-400" />
          <span className="text-sm text-white/70">
            <span className="font-semibold text-white">{totalLikes}</span> likes
          </span>
        </div>
      </div>

      {/* Tags Filter */}
      {allTags.length > 0 && (
        <div className="flex items-center gap-2 px-4 py-2 border-b border-white/10 overflow-x-auto">
          <Filter className="w-4 h-4 text-white/40 flex-shrink-0" />
          <button
            onClick={() => setSelectedTag(null)}
            className={cn(
              'px-3 py-1 rounded-full text-xs transition-all whitespace-nowrap',
              selectedTag === null
                ? 'bg-indigo-500 text-white'
                : 'bg-white/10 text-white/60 hover:bg-white/20'
            )}
          >
            All
          </button>
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag === selectedTag ? null : tag)}
              className={cn(
                'px-3 py-1 rounded-full text-xs transition-all whitespace-nowrap',
                selectedTag === tag
                  ? 'bg-indigo-500 text-white'
                  : 'bg-white/10 text-white/60 hover:bg-white/20'
              )}
            >
              #{tag}
            </button>
          ))}
        </div>
      )}

      {/* Content */}
      <div className="flex-1 overflow-hidden">
        {activeView === 'list' ? (
          <div className="h-full overflow-auto p-4">
            <div className="max-w-3xl mx-auto space-y-4">
              <AnimatePresence mode="popLayout">
                {filteredEntries.map((entry) => (
                  <EntryCard key={entry.id} entry={entry} onLike={handleLike} />
                ))}
              </AnimatePresence>
              {filteredEntries.length === 0 && (
                <div className="text-center py-12">
                  <MessageSquare className="w-12 h-12 text-white/20 mx-auto mb-4" />
                  <p className="text-white/50">No entries found</p>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="h-full p-4">
            <div className="h-full rounded-xl border border-white/10 bg-white/5 overflow-hidden">
              <WorldMap entries={entries} onCountryClick={() => {}} />
            </div>
          </div>
        )}
      </div>

      {/* Sign Form Modal */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowForm(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-2xl border border-white/10 bg-slate-900/95 backdrop-blur-xl p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-white">Sign Guestbook</h2>
                    <p className="text-xs text-white/50">Leave your mark on devOS</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowForm(false)}
                  className="p-2 rounded-lg hover:bg-white/10 text-white/50 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm text-white/70 mb-2">Your Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:border-pink-500/50"
                    maxLength={50}
                  />
                </div>

                <div>
                  <label className="block text-sm text-white/70 mb-2">Your Location</label>
                  <select
                    value={selectedCountry.name}
                    onChange={(e) =>
                      setSelectedCountry(countries.find((c) => c.name === e.target.value) || countries[0])
                    }
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-pink-500/50"
                  >
                    {countries.map((country) => (
                      <option key={country.name} value={country.name}>
                        {country.flag} {country.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-white/70 mb-2">Your Message</label>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your thoughts..."
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:border-pink-500/50 resize-none"
                    maxLength={500}
                  />
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      {suggestedMessages.slice(0, 3).map((msg) => (
                        <button
                          key={msg}
                          type="button"
                          onClick={() => setMessage(msg)}
                          className="px-2 py-1 rounded-lg bg-white/5 text-xs text-white/50 hover:bg-white/10 hover:text-white/70 transition-colors"
                        >
                          {msg}
                        </button>
                      ))}
                    </div>
                    <span className="text-xs text-white/40">{message.length}/500</span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={!name.trim() || !message.trim()}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-pink-500 to-rose-500 text-white font-medium hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Sign Guestbook
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default GuestbookApp;
