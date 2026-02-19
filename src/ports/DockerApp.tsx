/**
 * devOS Docker Dashboard (Port 2375)
 * Visual container management with 18+ containers
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Container, Box, Layers, Cpu, HardDrive, Activity, Play, Square,
  RotateCw, Trash2, Plus, Search, Filter, RefreshCw, Terminal,
  Settings, BarChart3, AlertCircle, CheckCircle, Clock, Globe,
  Database, Server, Shield, Zap, MoreHorizontal, ChevronDown,
  ChevronRight, Copy, ExternalLink, Download, Upload, Power
} from 'lucide-react';
import { useOSStore } from '@/core/store';
import { cn } from '@/lib/utils';

// =============================================================================
// TYPES & INTERFACES
// =============================================================================

interface ContainerData {
  id: string;
  name: string;
  image: string;
  status: 'running' | 'stopped' | 'paused' | 'restarting' | 'dead';
  state: string;
  created: string;
  ports: { host: number; container: number; protocol: string }[];
  cpu: number;
  memory: number;
  memoryLimit: number;
  networks: string[];
  volumes: string[];
  labels: Record<string, string>;
  health?: 'healthy' | 'unhealthy' | 'starting';
  restarts: number;
}

interface ImageData {
  id: string;
  repository: string;
  tag: string;
  size: number;
  created: string;
  containers: number;
}

interface NetworkData {
  id: string;
  name: string;
  driver: string;
  scope: string;
  containers: number;
  subnet?: string;
  gateway?: string;
}

interface VolumeData {
  name: string;
  driver: string;
  size: number;
  created: string;
  mountpoint: string;
  containers: number;
}

// =============================================================================
// MOCK DATA
// =============================================================================

const containers: ContainerData[] = [
  {
    id: 'a1b2c3d4e5f6',
    name: 'devos-frontend',
    image: 'devos/frontend:latest',
    status: 'running',
    state: 'Up 42 hours',
    created: '2026-02-17T10:30:00Z',
    ports: [{ host: 3000, container: 3000, protocol: 'tcp' }],
    cpu: 12.5,
    memory: 256,
    memoryLimit: 512,
    networks: ['devos-network'],
    volumes: ['devos-src', 'devos-node_modules'],
    labels: { 'app.type': 'frontend', 'env': 'production' },
    health: 'healthy',
    restarts: 0,
  },
  {
    id: 'b2c3d4e5f6a7',
    name: 'devos-api',
    image: 'devos/api:v2.1.0',
    status: 'running',
    state: 'Up 42 hours',
    created: '2026-02-17T10:30:00Z',
    ports: [{ host: 8080, container: 8080, protocol: 'tcp' }],
    cpu: 8.3,
    memory: 512,
    memoryLimit: 1024,
    networks: ['devos-network', 'database-network'],
    volumes: ['api-logs', 'api-tmp'],
    labels: { 'app.type': 'backend', 'env': 'production' },
    health: 'healthy',
    restarts: 1,
  },
  {
    id: 'c3d4e5f6a7b8',
    name: 'devos-worker',
    image: 'devos/worker:latest',
    status: 'running',
    state: 'Up 42 hours',
    created: '2026-02-17T10:31:00Z',
    ports: [],
    cpu: 15.7,
    memory: 384,
    memoryLimit: 768,
    networks: ['devos-network', 'redis-network'],
    volumes: ['worker-logs'],
    labels: { 'app.type': 'worker', 'env': 'production' },
    health: 'healthy',
    restarts: 0,
  },
  {
    id: 'd4e5f6a7b8c9',
    name: 'postgres-primary',
    image: 'postgres:15-alpine',
    status: 'running',
    state: 'Up 7 days',
    created: '2026-02-12T08:00:00Z',
    ports: [{ host: 5432, container: 5432, protocol: 'tcp' }],
    cpu: 5.2,
    memory: 1024,
    memoryLimit: 2048,
    networks: ['database-network'],
    volumes: ['postgres-data', 'postgres-backup'],
    labels: { 'app.type': 'database', 'db.type': 'postgresql' },
    health: 'healthy',
    restarts: 0,
  },
  {
    id: 'e5f6a7b8c9d0',
    name: 'postgres-replica',
    image: 'postgres:15-alpine',
    status: 'running',
    state: 'Up 7 days',
    created: '2026-02-12T08:05:00Z',
    ports: [{ host: 5433, container: 5432, protocol: 'tcp' }],
    cpu: 3.1,
    memory: 512,
    memoryLimit: 1024,
    networks: ['database-network'],
    volumes: ['postgres-replica-data'],
    labels: { 'app.type': 'database', 'db.type': 'postgresql', 'role': 'replica' },
    health: 'healthy',
    restarts: 0,
  },
  {
    id: 'f6a7b8c9d0e1',
    name: 'redis-cache',
    image: 'redis:7-alpine',
    status: 'running',
    state: 'Up 14 days',
    created: '2026-02-05T12:00:00Z',
    ports: [{ host: 6379, container: 6379, protocol: 'tcp' }],
    cpu: 2.8,
    memory: 128,
    memoryLimit: 256,
    networks: ['redis-network'],
    volumes: ['redis-data'],
    labels: { 'app.type': 'cache', 'cache.type': 'redis' },
    health: 'healthy',
    restarts: 0,
  },
  {
    id: 'a7b8c9d0e1f2',
    name: 'elasticsearch',
    image: 'elasticsearch:8.11.0',
    status: 'running',
    state: 'Up 3 days',
    created: '2026-02-16T09:00:00Z',
    ports: [{ host: 9200, container: 9200, protocol: 'tcp' }],
    cpu: 22.4,
    memory: 2048,
    memoryLimit: 4096,
    networks: ['search-network'],
    volumes: ['elasticsearch-data'],
    labels: { 'app.type': 'search', 'search.engine': 'elasticsearch' },
    health: 'healthy',
    restarts: 0,
  },
  {
    id: 'b8c9d0e1f2a3',
    name: 'nginx-lb',
    image: 'nginx:alpine',
    status: 'running',
    state: 'Up 30 days',
    created: '2026-01-20T00:00:00Z',
    ports: [
      { host: 80, container: 80, protocol: 'tcp' },
      { host: 443, container: 443, protocol: 'tcp' },
    ],
    cpu: 1.5,
    memory: 64,
    memoryLimit: 128,
    networks: ['devos-network', 'public-network'],
    volumes: ['nginx-config', 'nginx-ssl'],
    labels: { 'app.type': 'load-balancer', 'lb.type': 'nginx' },
    health: 'healthy',
    restarts: 0,
  },
  {
    id: 'c9d0e1f2a3b4',
    name: 'prometheus',
    image: 'prom/prometheus:latest',
    status: 'running',
    state: 'Up 21 days',
    created: '2026-01-29T15:00:00Z',
    ports: [{ host: 9090, container: 9090, protocol: 'tcp' }],
    cpu: 6.7,
    memory: 768,
    memoryLimit: 1024,
    networks: ['monitoring-network'],
    volumes: ['prometheus-data', 'prometheus-config'],
    labels: { 'app.type': 'monitoring', 'monitoring.type': 'metrics' },
    health: 'healthy',
    restarts: 0,
  },
  {
    id: 'd0e1f2a3b4c5',
    name: 'grafana',
    image: 'grafana/grafana:latest',
    status: 'running',
    state: 'Up 21 days',
    created: '2026-01-29T15:05:00Z',
    ports: [{ host: 3001, container: 3000, protocol: 'tcp' }],
    cpu: 4.2,
    memory: 256,
    memoryLimit: 512,
    networks: ['monitoring-network'],
    volumes: ['grafana-data'],
    labels: { 'app.type': 'monitoring', 'monitoring.type': 'visualization' },
    health: 'healthy',
    restarts: 0,
  },
  {
    id: 'e1f2a3b4c5d6',
    name: 'jaeger',
    image: 'jaegertracing/all-in-one:latest',
    status: 'running',
    state: 'Up 14 days',
    created: '2026-02-05T10:00:00Z',
    ports: [
      { host: 16686, container: 16686, protocol: 'tcp' },
      { host: 14268, container: 14268, protocol: 'tcp' },
    ],
    cpu: 7.8,
    memory: 512,
    memoryLimit: 1024,
    networks: ['monitoring-network'],
    volumes: ['jaeger-data'],
    labels: { 'app.type': 'monitoring', 'monitoring.type': 'tracing' },
    health: 'healthy',
    restarts: 0,
  },
  {
    id: 'f2a3b4c5d6e7',
    name: 'kafka',
    image: 'confluentinc/cp-kafka:latest',
    status: 'running',
    state: 'Up 5 days',
    created: '2026-02-14T08:00:00Z',
    ports: [{ host: 9092, container: 9092, protocol: 'tcp' }],
    cpu: 18.3,
    memory: 1536,
    memoryLimit: 2048,
    networks: ['messaging-network'],
    volumes: ['kafka-data'],
    labels: { 'app.type': 'messaging', 'messaging.type': 'kafka' },
    health: 'healthy',
    restarts: 0,
  },
  {
    id: 'a3b4c5d6e7f8',
    name: 'zookeeper',
    image: 'confluentinc/cp-zookeeper:latest',
    status: 'running',
    state: 'Up 5 days',
    created: '2026-02-14T07:55:00Z',
    ports: [{ host: 2181, container: 2181, protocol: 'tcp' }],
    cpu: 2.1,
    memory: 512,
    memoryLimit: 1024,
    networks: ['messaging-network'],
    volumes: ['zookeeper-data'],
    labels: { 'app.type': 'coordination', 'coordination.type': 'zookeeper' },
    health: 'healthy',
    restarts: 0,
  },
  {
    id: 'b4c5d6e7f8a9',
    name: 'minio',
    image: 'minio/minio:latest',
    status: 'running',
    state: 'Up 10 days',
    created: '2026-02-09T11:00:00Z',
    ports: [
      { host: 9000, container: 9000, protocol: 'tcp' },
      { host: 9001, container: 9001, protocol: 'tcp' },
    ],
    cpu: 5.4,
    memory: 1024,
    memoryLimit: 2048,
    networks: ['storage-network'],
    volumes: ['minio-data'],
    labels: { 'app.type': 'storage', 'storage.type': 's3' },
    health: 'healthy',
    restarts: 0,
  },
  {
    id: 'c5d6e7f8a9b0',
    name: 'vault',
    image: 'hashicorp/vault:latest',
    status: 'running',
    state: 'Up 2 days',
    created: '2026-02-17T14:00:00Z',
    ports: [{ host: 8200, container: 8200, protocol: 'tcp' }],
    cpu: 3.2,
    memory: 256,
    memoryLimit: 512,
    networks: ['security-network'],
    volumes: ['vault-data', 'vault-config'],
    labels: { 'app.type': 'security', 'security.type': 'secrets' },
    health: 'healthy',
    restarts: 0,
  },
  {
    id: 'd6e7f8a9b0c1',
    name: 'consul',
    image: 'hashicorp/consul:latest',
    status: 'running',
    state: 'Up 8 days',
    created: '2026-02-11T16:00:00Z',
    ports: [
      { host: 8500, container: 8500, protocol: 'tcp' },
      { host: 8300, container: 8300, protocol: 'tcp' },
    ],
    cpu: 4.8,
    memory: 384,
    memoryLimit: 512,
    networks: ['service-network'],
    volumes: ['consul-data'],
    labels: { 'app.type': 'service-discovery', 'discovery.type': 'consul' },
    health: 'healthy',
    restarts: 0,
  },
  {
    id: 'e7f8a9b0c1d2',
    name: 'gitlab-runner',
    image: 'gitlab/gitlab-runner:latest',
    status: 'stopped',
    state: 'Exited (0) 2 hours ago',
    created: '2026-02-19T06:00:00Z',
    ports: [],
    cpu: 0,
    memory: 0,
    memoryLimit: 2048,
    networks: ['ci-network'],
    volumes: ['gitlab-runner-config', '/var/run/docker.sock'],
    labels: { 'app.type': 'ci', 'ci.type': 'gitlab-runner' },
    restarts: 3,
  },
  {
    id: 'f8a9b0c1d2e3',
    name: 'test-container',
    image: 'alpine:latest',
    status: 'dead',
    state: 'Exited (137) 3 days ago',
    created: '2026-02-16T10:00:00Z',
    ports: [],
    cpu: 0,
    memory: 0,
    memoryLimit: 128,
    networks: [],
    volumes: [],
    labels: { 'app.type': 'test' },
    restarts: 5,
  },
];

const images: ImageData[] = [
  { id: 'img1', repository: 'devos/frontend', tag: 'latest', size: 450000000, created: '2026-02-17T10:00:00Z', containers: 1 },
  { id: 'img2', repository: 'devos/api', tag: 'v2.1.0', size: 380000000, created: '2026-02-15T08:00:00Z', containers: 1 },
  { id: 'img3', repository: 'devos/worker', tag: 'latest', size: 320000000, created: '2026-02-17T10:00:00Z', containers: 1 },
  { id: 'img4', repository: 'postgres', tag: '15-alpine', size: 250000000, created: '2026-01-01T00:00:00Z', containers: 2 },
  { id: 'img5', repository: 'redis', tag: '7-alpine', size: 45000000, created: '2026-01-01T00:00:00Z', containers: 1 },
  { id: 'img6', repository: 'elasticsearch', tag: '8.11.0', size: 1200000000, created: '2026-01-15T00:00:00Z', containers: 1 },
  { id: 'img7', repository: 'nginx', tag: 'alpine', size: 25000000, created: '2026-01-01T00:00:00Z', containers: 1 },
  { id: 'img8', repository: 'prom/prometheus', tag: 'latest', size: 280000000, created: '2026-01-20T00:00:00Z', containers: 1 },
  { id: 'img9', repository: 'grafana/grafana', tag: 'latest', size: 320000000, created: '2026-01-20T00:00:00Z', containers: 1 },
  { id: 'img10', repository: 'alpine', tag: 'latest', size: 7000000, created: '2026-01-01T00:00:00Z', containers: 0 },
];

const networks: NetworkData[] = [
  { id: 'net1', name: 'devos-network', driver: 'bridge', scope: 'local', containers: 4, subnet: '172.20.0.0/16', gateway: '172.20.0.1' },
  { id: 'net2', name: 'database-network', driver: 'bridge', scope: 'local', containers: 3, subnet: '172.21.0.0/16', gateway: '172.21.0.1' },
  { id: 'net3', name: 'redis-network', driver: 'bridge', scope: 'local', containers: 2, subnet: '172.22.0.0/16', gateway: '172.22.0.1' },
  { id: 'net4', name: 'monitoring-network', driver: 'bridge', scope: 'local', containers: 3, subnet: '172.23.0.0/16', gateway: '172.23.0.1' },
  { id: 'net5', name: 'messaging-network', driver: 'bridge', scope: 'local', containers: 2, subnet: '172.24.0.0/16', gateway: '172.24.0.1' },
  { id: 'net6', name: 'public-network', driver: 'bridge', scope: 'local', containers: 1 },
];

const volumes: VolumeData[] = [
  { name: 'postgres-data', driver: 'local', size: 5000000000, created: '2026-02-12T08:00:00Z', mountpoint: '/var/lib/docker/volumes/postgres-data/_data', containers: 1 },
  { name: 'redis-data', driver: 'local', size: 50000000, created: '2026-02-05T12:00:00Z', mountpoint: '/var/lib/docker/volumes/redis-data/_data', containers: 1 },
  { name: 'elasticsearch-data', driver: 'local', size: 10000000000, created: '2026-02-16T09:00:00Z', mountpoint: '/var/lib/docker/volumes/elasticsearch-data/_data', containers: 1 },
  { name: 'prometheus-data', driver: 'local', size: 2000000000, created: '2026-01-29T15:00:00Z', mountpoint: '/var/lib/docker/volumes/prometheus-data/_data', containers: 1 },
  { name: 'grafana-data', driver: 'local', size: 100000000, created: '2026-01-29T15:05:00Z', mountpoint: '/var/lib/docker/volumes/grafana-data/_data', containers: 1 },
  { name: 'minio-data', driver: 'local', size: 50000000000, created: '2026-02-09T11:00:00Z', mountpoint: '/var/lib/docker/volumes/minio-data/_data', containers: 1 },
  { name: 'kafka-data', driver: 'local', size: 10000000000, created: '2026-02-14T08:00:00Z', mountpoint: '/var/lib/docker/volumes/kafka-data/_data', containers: 1 },
];

// =============================================================================
// UTILITY FUNCTIONS
// =============================================================================

const formatBytes = (bytes: number): string => {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

const formatDuration = (dateString: string): string => {
  const date = new Date(dateString);
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  if (days === 0) return 'Today';
  if (days === 1) return 'Yesterday';
  if (days < 7) return `${days} days ago`;
  if (days < 30) return `${Math.floor(days / 7)} weeks ago`;
  return `${Math.floor(days / 30)} months ago`;
};

const getStatusColor = (status: ContainerData['status']): string => {
  switch (status) {
    case 'running': return 'text-emerald-400';
    case 'stopped': return 'text-slate-400';
    case 'paused': return 'text-amber-400';
    case 'restarting': return 'text-blue-400';
    case 'dead': return 'text-rose-400';
    default: return 'text-slate-400';
  }
};

const getStatusBg = (status: ContainerData['status']): string => {
  switch (status) {
    case 'running': return 'bg-emerald-500';
    case 'stopped': return 'bg-slate-500';
    case 'paused': return 'bg-amber-500';
    case 'restarting': return 'bg-blue-500';
    case 'dead': return 'bg-rose-500';
    default: return 'bg-slate-500';
  }
};

// =============================================================================
// MAIN DOCKER APP COMPONENT
// =============================================================================

export function DockerApp() {
  const [activeTab, setActiveTab] = useState<'containers' | 'images' | 'networks' | 'volumes'>('containers');
  const [selectedContainer, setSelectedContainer] = useState<ContainerData | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const { theme } = useOSStore();

  // Simulate live metrics updates
  const [containerMetrics, setContainerMetrics] = useState(containers);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setContainerMetrics(prev => prev.map(c => ({
        ...c,
        cpu: c.status === 'running' ? Math.max(0, c.cpu + (Math.random() - 0.5) * 5) : 0,
        memory: c.status === 'running' ? Math.max(0, c.memory + (Math.random() - 0.5) * 20) : 0,
      })));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const filteredContainers = containerMetrics.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         c.image.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || c.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const runningCount = containerMetrics.filter(c => c.status === 'running').length;
  const stoppedCount = containerMetrics.filter(c => c.status === 'stopped').length;
  const totalCpu = containerMetrics.reduce((sum, c) => sum + c.cpu, 0);
  const totalMemory = containerMetrics.reduce((sum, c) => sum + c.memory, 0);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 1000);
  };

  const renderContainersTab = () => (
    <div className="space-y-4">
      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 rounded-xl border border-white/10 bg-white/5"
        >
          <div className="flex items-center gap-2 mb-2">
            <Container className="w-4 h-4 text-emerald-400" />
            <span className="text-xs text-white/50">Running</span>
          </div>
          <p className="text-2xl font-bold text-white">{runningCount}</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="p-4 rounded-xl border border-white/10 bg-white/5"
        >
          <div className="flex items-center gap-2 mb-2">
            <Square className="w-4 h-4 text-slate-400" />
            <span className="text-xs text-white/50">Stopped</span>
          </div>
          <p className="text-2xl font-bold text-white">{stoppedCount}</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="p-4 rounded-xl border border-white/10 bg-white/5"
        >
          <div className="flex items-center gap-2 mb-2">
            <Cpu className="w-4 h-4 text-blue-400" />
            <span className="text-xs text-white/50">CPU Usage</span>
          </div>
          <p className="text-2xl font-bold text-white">{totalCpu.toFixed(1)}%</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="p-4 rounded-xl border border-white/10 bg-white/5"
        >
          <div className="flex items-center gap-2 mb-2">
            <HardDrive className="w-4 h-4 text-violet-400" />
            <span className="text-xs text-white/50">Memory</span>
          </div>
          <p className="text-2xl font-bold text-white">{formatBytes(totalMemory * 1024 * 1024)}</p>
        </motion.div>
      </div>

      {/* Container List */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="rounded-xl border border-white/10 bg-white/5 overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10 bg-white/5">
                <th className="text-left py-3 px-4 text-xs font-medium text-white/50">Status</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-white/50">Name</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-white/50">Image</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-white/50">Ports</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-white/50">CPU</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-white/50">Memory</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-white/50">State</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-white/50">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredContainers.map((container, index) => (
                <motion.tr
                  key={container.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer"
                  onClick={() => setSelectedContainer(container)}
                >
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <div className={cn('w-2 h-2 rounded-full', getStatusBg(container.status))} />
                      <span className={cn('text-xs capitalize', getStatusColor(container.status))}>
                        {container.status}
                      </span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-sm text-white font-medium">{container.name}</span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-sm text-white/60">{container.image}</span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex flex-wrap gap-1">
                      {container.ports.slice(0, 2).map((port, i) => (
                        <span key={i} className="px-2 py-0.5 rounded bg-white/10 text-xs text-white/60">
                          {port.host}:{port.container}
                        </span>
                      ))}
                      {container.ports.length > 2 && (
                        <span className="px-2 py-0.5 rounded bg-white/10 text-xs text-white/60">
                          +{container.ports.length - 2}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 rounded-full bg-white/10 overflow-hidden">
                        <motion.div
                          className="h-full bg-blue-500"
                          initial={{ width: 0 }}
                          animate={{ width: `${Math.min(container.cpu, 100)}%` }}
                        />
                      </div>
                      <span className="text-xs text-white/60 w-12">{container.cpu.toFixed(1)}%</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-xs text-white/60">
                      {formatBytes(container.memory * 1024 * 1024)} / {formatBytes(container.memoryLimit * 1024 * 1024)}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-xs text-white/50">{container.state}</span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-1">
                      <button className="p-1.5 rounded hover:bg-white/10 text-white/60 hover:text-white transition-colors">
                        <Play className="w-4 h-4" />
                      </button>
                      <button className="p-1.5 rounded hover:bg-white/10 text-white/60 hover:text-white transition-colors">
                        <Square className="w-4 h-4" />
                      </button>
                      <button className="p-1.5 rounded hover:bg-white/10 text-white/60 hover:text-white transition-colors">
                        <RotateCw className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );

  const renderImagesTab = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {images.map((image, index) => (
          <motion.div
            key={image.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
            className="p-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors"
          >
            <div className="flex items-center gap-2 mb-3">
              <Layers className="w-5 h-5 text-blue-400" />
              <span className="text-xs text-white/50">{image.containers} container{image.containers !== 1 ? 's' : ''}</span>
            </div>
            <p className="text-sm font-medium text-white truncate">{image.repository}</p>
            <p className="text-xs text-white/60">{image.tag}</p>
            <div className="mt-3 flex items-center justify-between">
              <span className="text-xs text-white/50">{formatBytes(image.size)}</span>
              <span className="text-xs text-white/40">{formatDuration(image.created)}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );

  const renderNetworksTab = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {networks.map((network, index) => (
          <motion.div
            key={network.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="p-4 rounded-xl border border-white/10 bg-white/5"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Globe className="w-5 h-5 text-violet-400" />
                <span className="font-medium text-white">{network.name}</span>
              </div>
              <span className="px-2 py-1 rounded bg-white/10 text-xs text-white/60">{network.driver}</span>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-white/50">Subnet</span>
                <span className="text-white/80">{network.subnet || 'N/A'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/50">Gateway</span>
                <span className="text-white/80">{network.gateway || 'N/A'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/50">Containers</span>
                <span className="text-white/80">{network.containers}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );

  const renderVolumesTab = () => (
    <div className="space-y-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="rounded-xl border border-white/10 bg-white/5 overflow-hidden"
      >
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/10 bg-white/5">
              <th className="text-left py-3 px-4 text-xs font-medium text-white/50">Name</th>
              <th className="text-left py-3 px-4 text-xs font-medium text-white/50">Driver</th>
              <th className="text-left py-3 px-4 text-xs font-medium text-white/50">Size</th>
              <th className="text-left py-3 px-4 text-xs font-medium text-white/50">Containers</th>
              <th className="text-left py-3 px-4 text-xs font-medium text-white/50">Created</th>
            </tr>
          </thead>
          <tbody>
            {volumes.map((volume, index) => (
              <motion.tr
                key={volume.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="border-b border-white/5 hover:bg-white/5 transition-colors"
              >
                <td className="py-3 px-4">
                  <div className="flex items-center gap-2">
                    <Database className="w-4 h-4 text-amber-400" />
                    <span className="text-sm text-white">{volume.name}</span>
                  </div>
                </td>
                <td className="py-3 px-4">
                  <span className="text-sm text-white/60">{volume.driver}</span>
                </td>
                <td className="py-3 px-4">
                  <span className="text-sm text-white/60">{formatBytes(volume.size)}</span>
                </td>
                <td className="py-3 px-4">
                  <span className="text-sm text-white/60">{volume.containers}</span>
                </td>
                <td className="py-3 px-4">
                  <span className="text-sm text-white/50">{formatDuration(volume.created)}</span>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </div>
  );

  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-white/10">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
            <Container className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-white">Docker Dashboard</h1>
            <p className="text-xs text-white/50">{containers.length} containers · {images.length} images · {networks.length} networks</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleRefresh}
            className={cn(
              'p-2 rounded-lg bg-white/5 text-white/60 hover:bg-white/10 transition-all',
              isRefreshing && 'animate-spin'
            )}
          >
            <RefreshCw className="w-4 h-4" />
          </button>
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-blue-500/20 text-blue-400 hover:bg-blue-500/30 transition-colors">
            <Plus className="w-4 h-4" />
            <span className="text-sm">New Container</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 p-2 border-b border-white/10">
        {[
          { id: 'containers', label: 'Containers', icon: Container },
          { id: 'images', label: 'Images', icon: Layers },
          { id: 'networks', label: 'Networks', icon: Globe },
          { id: 'volumes', label: 'Volumes', icon: Database },
        ].map((tab) => (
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

      {/* Filters */}
      {activeTab === 'containers' && (
        <div className="flex items-center gap-3 p-3 border-b border-white/10">
          <div className="relative flex-1 max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
            <input
              type="text"
              placeholder="Search containers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-lg bg-white/5 border border-white/10 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-blue-500/50"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-sm text-white focus:outline-none"
          >
            <option value="all">All Status</option>
            <option value="running">Running</option>
            <option value="stopped">Stopped</option>
            <option value="paused">Paused</option>
          </select>
        </div>
      )}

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
            {activeTab === 'containers' && renderContainersTab()}
            {activeTab === 'images' && renderImagesTab()}
            {activeTab === 'networks' && renderNetworksTab()}
            {activeTab === 'volumes' && renderVolumesTab()}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Container Detail Modal */}
      <AnimatePresence>
        {selectedContainer && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedContainer(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-2xl border border-white/10 bg-slate-900/95 backdrop-blur-xl p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className={cn('w-3 h-3 rounded-full', getStatusBg(selectedContainer.status))} />
                  <h2 className="text-xl font-semibold text-white">{selectedContainer.name}</h2>
                </div>
                <button
                  onClick={() => setSelectedContainer(null)}
                  className="p-2 rounded-lg hover:bg-white/10 text-white/50 hover:text-white transition-colors"
                >
                  ✕
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="p-3 rounded-lg bg-white/5">
                  <p className="text-xs text-white/50 mb-1">Image</p>
                  <p className="text-sm text-white">{selectedContainer.image}</p>
                </div>
                <div className="p-3 rounded-lg bg-white/5">
                  <p className="text-xs text-white/50 mb-1">ID</p>
                  <p className="text-sm text-white font-mono">{selectedContainer.id}</p>
                </div>
                <div className="p-3 rounded-lg bg-white/5">
                  <p className="text-xs text-white/50 mb-1">Created</p>
                  <p className="text-sm text-white">{new Date(selectedContainer.created).toLocaleString()}</p>
                </div>
                <div className="p-3 rounded-lg bg-white/5">
                  <p className="text-xs text-white/50 mb-1">Restarts</p>
                  <p className="text-sm text-white">{selectedContainer.restarts}</p>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <p className="text-xs text-white/50 mb-2">Ports</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedContainer.ports.map((port, i) => (
                      <span key={i} className="px-3 py-1.5 rounded-lg bg-white/10 text-sm text-white/80">
                        {port.host}:{port.container}/{port.protocol}
                      </span>
                    ))}
                    {selectedContainer.ports.length === 0 && (
                      <span className="text-sm text-white/40">No exposed ports</span>
                    )}
                  </div>
                </div>

                <div>
                  <p className="text-xs text-white/50 mb-2">Networks</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedContainer.networks.map((net) => (
                      <span key={net} className="px-3 py-1.5 rounded-lg bg-violet-500/20 text-sm text-violet-400">
                        {net}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs text-white/50 mb-2">Volumes</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedContainer.volumes.map((vol) => (
                      <span key={vol} className="px-3 py-1.5 rounded-lg bg-amber-500/20 text-sm text-amber-400">
                        {vol}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 mt-6">
                <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 transition-colors">
                  <Play className="w-4 h-4" />
                  Start
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-rose-500/20 text-rose-400 hover:bg-rose-500/30 transition-colors">
                  <Square className="w-4 h-4" />
                  Stop
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-blue-500/20 text-blue-400 hover:bg-blue-500/30 transition-colors">
                  <RotateCw className="w-4 h-4" />
                  Restart
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-white/5 text-white/60 hover:bg-white/10 transition-colors">
                  <Terminal className="w-4 h-4" />
                  Logs
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default DockerApp;
