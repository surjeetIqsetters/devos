/**
 * devOS Analytics Dashboard (Port 8000)
 * Real-time visitor analytics with charts, stats, and 3D globe visualization
 */

import { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import {
  Users, Eye, MousePointer, Clock, Globe, TrendingUp, TrendingDown,
  Monitor, Smartphone, Tablet, Chrome, ArrowUpRight,
  MapPin, Activity, Zap, Target, BarChart3, PieChart as PieChartIcon,
  Calendar, RefreshCw, Download, Share2, Filter, MoreHorizontal
} from 'lucide-react';
import { useOSStore } from '@/core/store';
import { cn } from '@/lib/utils';

// =============================================================================
// TYPES & INTERFACES
// =============================================================================

interface VisitorStats {
  totalVisitors: number;
  uniqueVisitors: number;
  pageViews: number;
  avgSessionDuration: number;
  bounceRate: number;
  liveVisitors: number;
}

interface TimeSeriesData {
  time: string;
  visitors: number;
  pageViews: number;
  uniqueVisitors: number;
}

interface CountryData {
  country: string;
  visitors: number;
  percentage: number;
  flag: string;
}

interface DeviceData {
  device: string;
  visitors: number;
  percentage: number;
  icon: React.ReactNode;
}

interface BrowserData {
  browser: string;
  visitors: number;
  percentage: number;
  color: string;
}

interface PageData {
  page: string;
  views: number;
  avgTime: string;
  bounceRate: number;
}

interface ReferrerData {
  source: string;
  visitors: number;
  percentage: number;
}

// =============================================================================
// MOCK DATA GENERATORS
// =============================================================================

const generateTimeSeriesData = (hours: number): TimeSeriesData[] => {
  const data: TimeSeriesData[] = [];
  const now = new Date();
  
  for (let i = hours; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 60 * 60 * 1000);
    data.push({
      time: time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      visitors: Math.floor(Math.random() * 150) + 50,
      pageViews: Math.floor(Math.random() * 300) + 100,
      uniqueVisitors: Math.floor(Math.random() * 120) + 40,
    });
  }
  return data;
};

const countryData: CountryData[] = [
  { country: 'United States', visitors: 4523, percentage: 32.5, flag: '🇺🇸' },
  { country: 'United Kingdom', visitors: 2341, percentage: 16.8, flag: '🇬🇧' },
  { country: 'Germany', visitors: 1876, percentage: 13.5, flag: '🇩🇪' },
  { country: 'France', visitors: 1234, percentage: 8.9, flag: '🇫🇷' },
  { country: 'Canada', visitors: 987, percentage: 7.1, flag: '🇨🇦' },
  { country: 'Australia', visitors: 765, percentage: 5.5, flag: '🇦🇺' },
  { country: 'Japan', visitors: 654, percentage: 4.7, flag: '🇯🇵' },
  { country: 'Brazil', visitors: 543, percentage: 3.9, flag: '🇧🇷' },
  { country: 'India', visitors: 432, percentage: 3.1, flag: '🇮🇳' },
  { country: 'Netherlands', visitors: 321, percentage: 2.3, flag: '🇳🇱' },
  { country: 'Others', visitors: 324, percentage: 2.3, flag: '🌍' },
];

const deviceData: DeviceData[] = [
  { device: 'Desktop', visitors: 8234, percentage: 58.2, icon: <Monitor className="w-4 h-4" /> },
  { device: 'Mobile', visitors: 4521, percentage: 31.9, icon: <Smartphone className="w-4 h-4" /> },
  { device: 'Tablet', visitors: 1402, percentage: 9.9, icon: <Tablet className="w-4 h-4" /> },
];

const browserData: BrowserData[] = [
  { browser: 'Chrome', visitors: 7234, percentage: 51.1, color: '#4285F4' },
  { browser: 'Safari', visitors: 3421, percentage: 24.2, color: '#00D8FF' },
  { browser: 'Firefox', visitors: 1876, percentage: 13.3, color: '#FF7139' },
  { browser: 'Edge', visitors: 987, percentage: 7.0, color: '#0078D7' },
  { browser: 'Others', visitors: 639, percentage: 4.5, color: '#94A3B8' },
];

const pageData: PageData[] = [
  { page: '/', views: 12453, avgTime: '2:34', bounceRate: 32.1 },
  { page: '/projects', views: 8234, avgTime: '4:12', bounceRate: 28.5 },
  { page: '/about', views: 6543, avgTime: '3:45', bounceRate: 35.2 },
  { page: '/blog', views: 5432, avgTime: '5:23', bounceRate: 25.8 },
  { page: '/contact', views: 3210, avgTime: '1:56', bounceRate: 42.1 },
  { page: '/experience', views: 2876, avgTime: '3:12', bounceRate: 31.5 },
  { page: '/tech-stack', views: 2345, avgTime: '2:48', bounceRate: 38.9 },
  { page: '/timeline', views: 1876, avgTime: '4:05', bounceRate: 29.3 },
];

const referrerData: ReferrerData[] = [
  { source: 'Direct', visitors: 5234, percentage: 37.0 },
  { source: 'Google', visitors: 4234, percentage: 29.9 },
  { source: 'GitHub', visitors: 1876, percentage: 13.3 },
  { source: 'Twitter/X', visitors: 1234, percentage: 8.7 },
  { source: 'LinkedIn', visitors: 876, percentage: 6.2 },
  { source: 'Reddit', visitors: 543, percentage: 3.8 },
  { source: 'Others', visitors: 160, percentage: 1.1 },
];

// =============================================================================
// GLOBE COMPONENT
// =============================================================================

const GlobeVisualization = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | null>(null);
  const rotationRef = useRef(0);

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

    // Globe parameters
    const centerX = canvas.offsetWidth / 2;
    const centerY = canvas.offsetHeight / 2;
    const radius = Math.min(centerX, centerY) - 20;

    // Generate random connection points
    const points: { lat: number; lon: number; active: boolean }[] = [];
    for (let i = 0; i < 50; i++) {
      points.push({
        lat: (Math.random() - 0.5) * 180,
        lon: (Math.random() - 0.5) * 360,
        active: Math.random() > 0.5,
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);
      rotationRef.current += 0.002;

      // Draw globe outline
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(99, 102, 241, 0.3)';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Draw latitude lines
      for (let i = 1; i < 4; i++) {
        const r = radius * Math.sin((i * Math.PI) / 4);
        const y = centerY - radius * Math.cos((i * Math.PI) / 4);
        ctx.beginPath();
        ctx.ellipse(centerX, y, r, r * 0.3, 0, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(99, 102, 241, 0.15)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Draw longitude lines
      for (let i = 0; i < 6; i++) {
        const angle = (i * Math.PI) / 3 + rotationRef.current;
        ctx.beginPath();
        ctx.ellipse(
          centerX,
          centerY,
          radius * Math.abs(Math.cos(angle)),
          radius,
          0,
          0,
          Math.PI * 2
        );
        ctx.strokeStyle = 'rgba(99, 102, 241, 0.15)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Draw points
      points.forEach((point, index) => {
        const phi = ((90 - point.lat) * Math.PI) / 180;
        const theta = ((point.lon + rotationRef.current * 50) * Math.PI) / 180;

        const x = centerX + radius * Math.sin(phi) * Math.cos(theta) * 0.9;
        const y = centerY + radius * Math.cos(phi) * 0.5;
        const z = Math.sin(phi) * Math.sin(theta);

        if (z > 0) {
          const pulse = Math.sin(Date.now() / 500 + index) * 0.5 + 0.5;
          ctx.beginPath();
          ctx.arc(x, y, point.active ? 3 + pulse * 2 : 2, 0, Math.PI * 2);
          ctx.fillStyle = point.active
            ? `rgba(99, 102, 241, ${0.6 + pulse * 0.4})`
            : 'rgba(148, 163, 184, 0.5)';
          ctx.fill();

          // Glow effect for active points
          if (point.active) {
            ctx.beginPath();
            ctx.arc(x, y, 8 + pulse * 4, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(99, 102, 241, ${0.1 * pulse})`;
            ctx.fill();
          }
        }
      });

      // Draw connections between nearby points
      points.forEach((p1, i) => {
        points.slice(i + 1).forEach((p2, j) => {
          const phi1 = ((90 - p1.lat) * Math.PI) / 180;
          const theta1 = ((p1.lon + rotationRef.current * 50) * Math.PI) / 180;
          const phi2 = ((90 - p2.lat) * Math.PI) / 180;
          const theta2 = ((p2.lon + rotationRef.current * 50) * Math.PI) / 180;

          const x1 = centerX + radius * Math.sin(phi1) * Math.cos(theta1) * 0.9;
          const y1 = centerY + radius * Math.cos(phi1) * 0.5;
          const z1 = Math.sin(phi1) * Math.sin(theta1);

          const x2 = centerX + radius * Math.sin(phi2) * Math.cos(theta2) * 0.9;
          const y2 = centerY + radius * Math.cos(phi2) * 0.5;
          const z2 = Math.sin(phi2) * Math.sin(theta2);

          const distance = Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));

          if (z1 > 0 && z2 > 0 && distance < 60 && p1.active && p2.active) {
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.strokeStyle = `rgba(99, 102, 241, ${0.2 * (1 - distance / 60)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        });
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
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full"
      style={{ width: '100%', height: '100%' }}
    />
  );
};

// =============================================================================
// STAT CARD COMPONENT
// =============================================================================

interface StatCardProps {
  title: string;
  value: string | number;
  change: number;
  icon: React.ReactNode;
  color: string;
  delay?: number;
}

const StatCard = ({ title, value, change, icon, color, delay = 0 }: StatCardProps) => {
  const isPositive = change >= 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      className="relative overflow-hidden rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm"
    >
      <div
        className="absolute inset-x-0 top-0 h-1"
        style={{ background: color }}
      />
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs text-white/50">{title}</p>
          <p className="mt-1 text-2xl font-bold text-white">{value}</p>
          <div className="mt-2 flex items-center gap-1">
            {isPositive ? (
              <TrendingUp className="w-3 h-3 text-emerald-400" />
            ) : (
              <TrendingDown className="w-3 h-3 text-rose-400" />
            )}
            <span
              className={cn(
                'text-xs font-medium',
                isPositive ? 'text-emerald-400' : 'text-rose-400'
              )}
            >
              {isPositive ? '+' : ''}
              {change}%
            </span>
            <span className="text-xs text-white/40">vs last week</span>
          </div>
        </div>
        <div
          className="rounded-lg p-2"
          style={{ background: `${color}20` }}
        >
          <div style={{ color }}>{icon}</div>
        </div>
      </div>
    </motion.div>
  );
};

// =============================================================================
// TABS COMPONENT
// =============================================================================

type TabType = 'overview' | 'realtime' | 'audience' | 'behavior' | 'acquisition';

const tabs: { id: TabType; label: string; icon: React.ReactNode }[] = [
  { id: 'overview', label: 'Overview', icon: <BarChart3 className="w-4 h-4" /> },
  { id: 'realtime', label: 'Realtime', icon: <Activity className="w-4 h-4" /> },
  { id: 'audience', label: 'Audience', icon: <Users className="w-4 h-4" /> },
  { id: 'behavior', label: 'Behavior', icon: <MousePointer className="w-4 h-4" /> },
  { id: 'acquisition', label: 'Acquisition', icon: <Target className="w-4 h-4" /> },
];

// =============================================================================
// MAIN ANALYTICS APP COMPONENT
// =============================================================================

export function AnalyticsApp() {
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [timeRange, setTimeRange] = useState<'24h' | '7d' | '30d' | '90d'>('7d');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [timeSeriesData, setTimeSeriesData] = useState<TimeSeriesData[]>([]);
  const { theme } = useOSStore();

  // Generate time series data on mount
  useEffect(() => {
    setTimeSeriesData(generateTimeSeriesData(24));
  }, []);

  // Simulate live data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setTimeSeriesData((prev) => {
        const newData = [...prev.slice(1)];
        const lastTime = new Date();
        newData.push({
          time: lastTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
          visitors: Math.floor(Math.random() * 150) + 50,
          pageViews: Math.floor(Math.random() * 300) + 100,
          uniqueVisitors: Math.floor(Math.random() * 120) + 40,
        });
        return newData;
      });
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setTimeSeriesData(generateTimeSeriesData(24));
      setIsRefreshing(false);
    }, 1000);
  };

  const stats: VisitorStats = {
    totalVisitors: 14157,
    uniqueVisitors: 8934,
    pageViews: 45231,
    avgSessionDuration: 245,
    bounceRate: 31.2,
    liveVisitors: 42,
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const renderOverviewTab = () => (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Visitors"
          value={stats.totalVisitors.toLocaleString()}
          change={12.5}
          icon={<Users className="w-5 h-5" />}
          color="#6366F1"
          delay={0}
        />
        <StatCard
          title="Page Views"
          value={stats.pageViews.toLocaleString()}
          change={8.3}
          icon={<Eye className="w-5 h-5" />}
          color="#10B981"
          delay={0.1}
        />
        <StatCard
          title="Avg. Session"
          value={formatDuration(stats.avgSessionDuration)}
          change={-2.1}
          icon={<Clock className="w-5 h-5" />}
          color="#F59E0B"
          delay={0.2}
        />
        <StatCard
          title="Bounce Rate"
          value={`${stats.bounceRate}%`}
          change={-5.4}
          icon={<Zap className="w-5 h-5" />}
          color="#EC4899"
          delay={0.3}
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Traffic Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2 rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-white">Traffic Overview</h3>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-indigo-500" />
                <span className="text-xs text-white/60">Visitors</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-emerald-500" />
                <span className="text-xs text-white/60">Page Views</span>
              </div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={timeSeriesData}>
              <defs>
                <linearGradient id="colorVisitors" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366F1" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorPageViews" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis
                dataKey="time"
                stroke="rgba(255,255,255,0.3)"
                fontSize={10}
                tickLine={false}
              />
              <YAxis stroke="rgba(255,255,255,0.3)" fontSize={10} tickLine={false} />
              <Tooltip
                contentStyle={{
                  background: 'rgba(15, 23, 42, 0.95)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '8px',
                }}
                labelStyle={{ color: 'rgba(255,255,255,0.6)' }}
              />
              <Area
                type="monotone"
                dataKey="visitors"
                stroke="#6366F1"
                fillOpacity={1}
                fill="url(#colorVisitors)"
                strokeWidth={2}
              />
              <Area
                type="monotone"
                dataKey="pageViews"
                stroke="#10B981"
                fillOpacity={1}
                fill="url(#colorPageViews)"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Device Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm"
        >
          <h3 className="text-sm font-medium text-white mb-4">Device Distribution</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={deviceData}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                paddingAngle={5}
                dataKey="visitors"
              >
                {deviceData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={['#6366F1', '#10B981', '#F59E0B'][index]}
                  />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: 'rgba(15, 23, 42, 0.95)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '8px',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-2 space-y-2">
            {deviceData.map((device, index) => (
              <div key={device.device} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ background: ['#6366F1', '#10B981', '#F59E0B'][index] }}
                  />
                  <span className="text-xs text-white/70">{device.device}</span>
                </div>
                <span className="text-xs text-white/50">{device.percentage}%</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Browser & Top Pages */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Browser Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm"
        >
          <h3 className="text-sm font-medium text-white mb-4">Browser Breakdown</h3>
          <div className="space-y-3">
            {browserData.map((browser) => (
              <div key={browser.browser} className="flex items-center gap-3">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ background: `${browser.color}20` }}
                >
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ background: browser.color }}
                  />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-white/80">{browser.browser}</span>
                    <span className="text-xs text-white/50">
                      {browser.visitors.toLocaleString()} ({browser.percentage}%)
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${browser.percentage}%` }}
                      transition={{ duration: 0.8, delay: 0.7 }}
                      className="h-full rounded-full"
                      style={{ background: browser.color }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Top Pages */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm"
        >
          <h3 className="text-sm font-medium text-white mb-4">Top Pages</h3>
          <div className="space-y-2">
            {pageData.map((page, index) => (
              <div
                key={page.page}
                className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 transition-colors"
              >
                <span className="w-6 h-6 rounded bg-white/10 flex items-center justify-center text-xs text-white/50">
                  {index + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-white/80 truncate">{page.page}</p>
                  <div className="flex items-center gap-3 text-xs text-white/40">
                    <span>{page.views.toLocaleString()} views</span>
                    <span>·</span>
                    <span>{page.avgTime} avg</span>
                  </div>
                </div>
                <div className="text-right">
                  <span
                    className={cn(
                      'text-xs',
                      page.bounceRate < 30
                        ? 'text-emerald-400'
                        : page.bounceRate < 40
                        ? 'text-amber-400'
                        : 'text-rose-400'
                    )}
                  >
                    {page.bounceRate}% bounce
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );

  const renderRealtimeTab = () => (
    <div className="space-y-6">
      {/* Live Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4"
        >
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs text-emerald-400">Live Now</span>
          </div>
          <p className="text-3xl font-bold text-white">{stats.liveVisitors}</p>
          <p className="text-xs text-white/50 mt-1">Active visitors</p>
        </motion.div>
        <StatCard
          title="Page Views/min"
          value="234"
          change={15.2}
          icon={<Eye className="w-5 h-5" />}
          color="#10B981"
          delay={0.1}
        />
        <StatCard
          title="Avg. Session"
          value="3:45"
          change={5.3}
          icon={<Clock className="w-5 h-5" />}
          color="#F59E0B"
          delay={0.2}
        />
        <StatCard
          title="Conversions"
          value="12"
          change={8.7}
          icon={<Target className="w-5 h-5" />}
          color="#EC4899"
          delay={0.3}
        />
      </div>

      {/* Globe & Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 3D Globe */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm h-[400px]"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-white">Live Visitor Map</h3>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs text-white/50">{stats.liveVisitors} online</span>
            </div>
          </div>
          <div className="h-[320px]">
            <GlobeVisualization />
          </div>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm h-[400px] overflow-hidden"
        >
          <h3 className="text-sm font-medium text-white mb-4">Recent Activity</h3>
          <div className="space-y-3 overflow-y-auto h-[340px] pr-2">
            {Array.from({ length: 15 }).map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + i * 0.05 }}
                className="flex items-center gap-3 p-2 rounded-lg bg-white/5"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-xs text-white font-medium">
                  {String.fromCharCode(65 + Math.floor(Math.random() * 26))}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-white/80 truncate">
                    Visitor from {countryData[i % countryData.length].country}
                  </p>
                  <p className="text-xs text-white/50">
                    Viewed {pageData[i % pageData.length].page} · {Math.floor(Math.random() * 60)}s ago
                  </p>
                </div>
                <div
                  className="w-6 h-6 rounded flex items-center justify-center text-sm"
                  title={countryData[i % countryData.length].country}
                >
                  {countryData[i % countryData.length].flag}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );

  const renderAudienceTab = () => (
    <div className="space-y-6">
      {/* Geographic Distribution */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm"
      >
        <h3 className="text-sm font-medium text-white mb-4">Geographic Distribution</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-3">
            {countryData.map((country, index) => (
              <div key={country.country} className="flex items-center gap-3">
                <span className="text-lg">{country.flag}</span>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-white/80">{country.country}</span>
                    <span className="text-xs text-white/50">
                      {country.visitors.toLocaleString()} ({country.percentage}%)
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${country.percentage}%` }}
                      transition={{ duration: 0.8, delay: index * 0.05 }}
                      className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="h-[300px]">
            <GlobeVisualization />
          </div>
        </div>
      </motion.div>

      {/* Device & Browser */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm"
        >
          <h3 className="text-sm font-medium text-white mb-4">Device Types</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={deviceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="device" stroke="rgba(255,255,255,0.3)" fontSize={12} />
              <YAxis stroke="rgba(255,255,255,0.3)" fontSize={10} />
              <Tooltip
                contentStyle={{
                  background: 'rgba(15, 23, 42, 0.95)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '8px',
                }}
              />
              <Bar dataKey="visitors" fill="#6366F1" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm"
        >
          <h3 className="text-sm font-medium text-white mb-4">Browser Usage</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={browserData}
                cx="50%"
                cy="50%"
                outerRadius={80}
                dataKey="visitors"
                label={({ browser, percentage }) => `${browser} ${percentage}%`}
                labelLine={false}
              >
                {browserData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: 'rgba(15, 23, 42, 0.95)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '8px',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </div>
    </div>
  );

  const renderBehaviorTab = () => (
    <div className="space-y-6">
      {/* Page Performance */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm"
      >
        <h3 className="text-sm font-medium text-white mb-4">Page Performance</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left py-2 px-3 text-xs font-medium text-white/50">Page</th>
                <th className="text-right py-2 px-3 text-xs font-medium text-white/50">Views</th>
                <th className="text-right py-2 px-3 text-xs font-medium text-white/50">Avg. Time</th>
                <th className="text-right py-2 px-3 text-xs font-medium text-white/50">Bounce Rate</th>
                <th className="text-right py-2 px-3 text-xs font-medium text-white/50">Trend</th>
              </tr>
            </thead>
            <tbody>
              {pageData.map((page) => (
                <tr key={page.page} className="border-b border-white/5 hover:bg-white/5">
                  <td className="py-3 px-3">
                    <span className="text-sm text-white/80">{page.page}</span>
                  </td>
                  <td className="py-3 px-3 text-right">
                    <span className="text-sm text-white/70">{page.views.toLocaleString()}</span>
                  </td>
                  <td className="py-3 px-3 text-right">
                    <span className="text-sm text-white/70">{page.avgTime}</span>
                  </td>
                  <td className="py-3 px-3 text-right">
                    <span
                      className={cn(
                        'text-sm',
                        page.bounceRate < 30
                          ? 'text-emerald-400'
                          : page.bounceRate < 40
                          ? 'text-amber-400'
                          : 'text-rose-400'
                      )}
                    >
                      {page.bounceRate}%
                    </span>
                  </td>
                  <td className="py-3 px-3 text-right">
                    {Math.random() > 0.5 ? (
                      <TrendingUp className="w-4 h-4 text-emerald-400 inline" />
                    ) : (
                      <TrendingDown className="w-4 h-4 text-rose-400 inline" />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* User Flow */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm"
      >
        <h3 className="text-sm font-medium text-white mb-4">User Flow</h3>
        <div className="flex items-center justify-between">
          {['Landing', 'Browse', 'Engage', 'Convert'].map((step, index) => (
            <div key={step} className="flex items-center">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center mb-2">
                  <span className="text-lg font-bold text-white">
                    {100 - index * 20}%
                  </span>
                </div>
                <span className="text-xs text-white/70">{step}</span>
              </div>
              {index < 3 && (
                <ArrowUpRight className="w-6 h-6 text-white/30 mx-4" />
              )}
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );

  const renderAcquisitionTab = () => (
    <div className="space-y-6">
      {/* Traffic Sources */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm"
        >
          <h3 className="text-sm font-medium text-white mb-4">Traffic Sources</h3>
          <div className="space-y-3">
            {referrerData.map((source) => (
              <div key={source.source} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center">
                  {source.source === 'Direct' && <Globe className="w-5 h-5 text-white/60" />}
                  {source.source === 'Google' && <span className="text-lg">🔍</span>}
                  {source.source === 'GitHub' && <span className="text-lg">🐙</span>}
                  {source.source === 'Twitter/X' && <span className="text-lg">🐦</span>}
                  {source.source === 'LinkedIn' && <span className="text-lg">💼</span>}
                  {source.source === 'Reddit' && <span className="text-lg">🔴</span>}
                  {source.source === 'Others' && <MoreHorizontal className="w-5 h-5 text-white/60" />}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-white/80">{source.source}</span>
                    <span className="text-xs text-white/50">
                      {source.visitors.toLocaleString()} ({source.percentage}%)
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${source.percentage}%` }}
                      transition={{ duration: 0.8 }}
                      className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm"
        >
          <h3 className="text-sm font-medium text-white mb-4">Source Breakdown</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={referrerData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="visitors"
              >
                {referrerData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={[
                      '#6366F1',
                      '#10B981',
                      '#F59E0B',
                      '#EC4899',
                      '#8B5CF6',
                      '#EF4444',
                      '#94A3B8',
                    ][index]}
                  />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: 'rgba(15, 23, 42, 0.95)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '8px',
                }}
              />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-white/10">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
            <BarChart3 className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-white">Analytics Dashboard</h1>
            <p className="text-xs text-white/50">Real-time visitor insights</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Time Range Selector */}
          <div className="flex items-center bg-white/5 rounded-lg p-1">
            {(['24h', '7d', '30d', '90d'] as const).map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={cn(
                  'px-3 py-1.5 rounded-md text-xs font-medium transition-all',
                  timeRange === range
                    ? 'bg-white/10 text-white'
                    : 'text-white/50 hover:text-white/70'
                )}
              >
                {range}
              </button>
            ))}
          </div>

          {/* Refresh Button */}
          <button
            onClick={handleRefresh}
            className={cn(
              'p-2 rounded-lg bg-white/5 text-white/60 hover:text-white hover:bg-white/10 transition-all',
              isRefreshing && 'animate-spin'
            )}
          >
            <RefreshCw className="w-4 h-4" />
          </button>

          {/* Export Button */}
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 text-white/60 hover:text-white hover:bg-white/10 transition-all">
            <Download className="w-4 h-4" />
            <span className="text-xs">Export</span>
          </button>

          {/* Share Button */}
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-indigo-500/20 text-indigo-400 hover:bg-indigo-500/30 transition-all">
            <Share2 className="w-4 h-4" />
            <span className="text-xs">Share</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 p-2 border-b border-white/10 overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap',
              activeTab === tab.id
                ? 'bg-white/10 text-white'
                : 'text-white/50 hover:text-white/70 hover:bg-white/5'
            )}
          >
            {tab.icon}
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
            {activeTab === 'realtime' && renderRealtimeTab()}
            {activeTab === 'audience' && renderAudienceTab()}
            {activeTab === 'behavior' && renderBehaviorTab()}
            {activeTab === 'acquisition' && renderAcquisitionTab()}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export default AnalyticsApp;
