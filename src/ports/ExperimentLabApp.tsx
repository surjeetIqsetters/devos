/**
 * devOS Experiment Lab (Port 10000)
 * Interactive Three.js playgrounds and creative coding experiments
 */

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FlaskConical, Play, Pause, RotateCcw, Code, Settings, Share2,
  Download, Maximize2, Minimize2, ChevronLeft, ChevronRight,
  Sparkles, Zap, Box, Circle, Triangle, Hexagon, Grid3X3,
  Waves, Wind, Sun, Moon, Star, Palette, Sliders, Eye, EyeOff,
  Copy, Check, Info, X, RefreshCw, Save, FolderOpen, Plus
} from 'lucide-react';
import { useOSStore } from '@/core/store';
import { cn } from '@/lib/utils';

// =============================================================================
// TYPES & INTERFACES
// =============================================================================

type ExperimentType = 'particles' | 'waves' | 'cube' | 'fractal' | 'galaxy' | 'fluid' | 'terrain' | 'network' | 'audio' | 'shader';

interface Experiment {
  id: ExperimentType;
  name: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}

// =============================================================================
// EXPERIMENT DEFINITIONS
// =============================================================================

const experiments: Experiment[] = [
  {
    id: 'particles',
    name: 'Particle Field',
    description: 'Interactive particle system with mouse attraction',
    icon: <Sparkles className="w-5 h-5" />,
    color: '#6366F1',
  },
  {
    id: 'waves',
    name: 'Sine Waves',
    description: 'Animated sine wave interference patterns',
    icon: <Waves className="w-5 h-5" />,
    color: '#10B981',
  },
  {
    id: 'cube',
    name: 'Hypercube',
    description: 'Rotating 3D cube with wireframe overlay',
    icon: <Box className="w-5 h-5" />,
    color: '#F59E0B',
  },
  {
    id: 'fractal',
    name: 'Mandelbrot',
    description: 'Interactive Mandelbrot set explorer',
    icon: <Hexagon className="w-5 h-5" />,
    color: '#EC4899',
  },
  {
    id: 'galaxy',
    name: 'Galaxy',
    description: 'Spinning galaxy with thousands of stars',
    icon: <Star className="w-5 h-5" />,
    color: '#8B5CF6',
  },
  {
    id: 'fluid',
    name: 'Fluid Sim',
    description: 'Real-time fluid dynamics simulation',
    icon: <Wind className="w-5 h-5" />,
    color: '#00D8FF',
  },
  {
    id: 'terrain',
    name: 'Terrain',
    description: 'Procedural terrain generation',
    icon: <Grid3X3 className="w-5 h-5" />,
    color: '#22C55E',
  },
  {
    id: 'network',
    name: 'Network',
    description: 'Connected nodes forming dynamic networks',
    icon: <Zap className="w-5 h-5" />,
    color: '#EF4444',
  },
  {
    id: 'audio',
    name: 'Audio Viz',
    description: 'Audio-reactive visualizations',
    icon: <Sliders className="w-5 h-5" />,
    color: '#F97316',
  },
  {
    id: 'shader',
    name: 'Shader Art',
    description: 'GLSL shader art experiments',
    icon: <Palette className="w-5 h-5" />,
    color: '#A855F7',
  },
];

// =============================================================================
// PARTICLE FIELD EXPERIMENT
// =============================================================================

const ParticleField = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | null>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const particlesRef = useRef<Array<{
    x: number;
    y: number;
    vx: number;
    vy: number;
    radius: number;
    color: string;
  }>>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Initialize particles
    const particleCount = 100;
    const colors = ['#6366F1', '#8B5CF6', '#EC4899', '#10B981', '#F59E0B'];
    particlesRef.current = Array.from({ length: particleCount }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 2,
      vy: (Math.random() - 0.5) * 2,
      radius: Math.random() * 3 + 1,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };
    canvas.addEventListener('mousemove', handleMouseMove);

    const animate = () => {
      ctx.fillStyle = 'rgba(15, 23, 42, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particlesRef.current.forEach((p) => {
        // Mouse attraction
        const dx = mouseRef.current.x - p.x;
        const dy = mouseRef.current.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 200) {
          p.vx += dx * 0.0005;
          p.vy += dy * 0.0005;
        }

        // Update position
        p.x += p.vx;
        p.y += p.vy;

        // Friction
        p.vx *= 0.99;
        p.vy *= 0.99;

        // Bounce off walls
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();

        // Draw connections
        particlesRef.current.forEach((p2) => {
          const d = Math.sqrt(Math.pow(p.x - p2.x, 2) + Math.pow(p.y - p2.y, 2));
          if (d < 100) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(99, 102, 241, ${0.2 * (1 - d / 100)})`;
            ctx.stroke();
          }
        });
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('mousemove', handleMouseMove);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return <canvas ref={canvasRef} className="w-full h-full" />;
};

// =============================================================================
// SINE WAVES EXPERIMENT
// =============================================================================

const SineWaves = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | null>(null);
  const timeRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const animate = () => {
      timeRef.current += 0.02;
      ctx.fillStyle = 'rgba(15, 23, 42, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const waves = [
        { amplitude: 50, frequency: 0.01, speed: 1, color: '#6366F1' },
        { amplitude: 30, frequency: 0.02, speed: 1.5, color: '#8B5CF6' },
        { amplitude: 40, frequency: 0.015, speed: 0.8, color: '#EC4899' },
      ];

      waves.forEach((wave) => {
        ctx.beginPath();
        ctx.strokeStyle = wave.color;
        ctx.lineWidth = 2;

        for (let x = 0; x < canvas.width; x++) {
          const y =
            canvas.height / 2 +
            Math.sin(x * wave.frequency + timeRef.current * wave.speed) * wave.amplitude;
          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();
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

  return <canvas ref={canvasRef} className="w-full h-full" />;
};

// =============================================================================
// HYPERCUBE EXPERIMENT
// =============================================================================

const Hypercube = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | null>(null);
  const rotationRef = useRef({ x: 0, y: 0, z: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Cube vertices
    const vertices = [
      [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
      [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1],
    ];

    // Cube edges
    const edges = [
      [0, 1], [1, 2], [2, 3], [3, 0],
      [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7],
    ];

    const project = (x: number, y: number, z: number) => {
      const scale = 200 / (4 + z);
      return {
        x: canvas.width / 2 + x * scale,
        y: canvas.height / 2 + y * scale,
      };
    };

    const rotate = (x: number, y: number, z: number) => {
      // Rotate around X
      let y1 = y * Math.cos(rotationRef.current.x) - z * Math.sin(rotationRef.current.x);
      let z1 = y * Math.sin(rotationRef.current.x) + z * Math.cos(rotationRef.current.x);
      // Rotate around Y
      let x2 = x * Math.cos(rotationRef.current.y) - z1 * Math.sin(rotationRef.current.y);
      let z2 = x * Math.sin(rotationRef.current.y) + z1 * Math.cos(rotationRef.current.y);
      // Rotate around Z
      let x3 = x2 * Math.cos(rotationRef.current.z) - y1 * Math.sin(rotationRef.current.z);
      let y3 = x2 * Math.sin(rotationRef.current.z) + y1 * Math.cos(rotationRef.current.z);
      return [x3, y3, z2];
    };

    const animate = () => {
      rotationRef.current.x += 0.01;
      rotationRef.current.y += 0.015;
      rotationRef.current.z += 0.005;

      ctx.fillStyle = 'rgba(15, 23, 42, 0.2)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const projectedVertices = vertices.map((v) => {
        const [rx, ry, rz] = rotate(v[0], v[1], v[2]);
        return project(rx, ry, rz);
      });

      // Draw edges
      edges.forEach((edge, i) => {
        const v1 = projectedVertices[edge[0]];
        const v2 = projectedVertices[edge[1]];
        ctx.beginPath();
        ctx.moveTo(v1.x, v1.y);
        ctx.lineTo(v2.x, v2.y);
        ctx.strokeStyle = `hsl(${(i * 30 + rotationRef.current.x * 50) % 360}, 70%, 60%)`;
        ctx.lineWidth = 2;
        ctx.stroke();
      });

      // Draw vertices
      projectedVertices.forEach((v) => {
        ctx.beginPath();
        ctx.arc(v.x, v.y, 4, 0, Math.PI * 2);
        ctx.fillStyle = '#F59E0B';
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
  }, []);

  return <canvas ref={canvasRef} className="w-full h-full" />;
};

// =============================================================================
// MANDELBROT EXPERIMENT
// =============================================================================

const Mandelbrot = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const zoomRef = useRef(1);
  const offsetRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      draw();
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      const imageData = ctx.createImageData(canvas.width, canvas.height);
      const data = imageData.data;

      for (let y = 0; y < canvas.height; y++) {
        for (let x = 0; x < canvas.width; x++) {
          const zx = (x - canvas.width / 2) / (canvas.width / 4) / zoomRef.current + offsetRef.current.x;
          const zy = (y - canvas.height / 2) / (canvas.height / 4) / zoomRef.current + offsetRef.current.y;

          let cx = zx;
          let cy = zy;
          let i = 0;

          while (i < 100 && cx * cx + cy * cy < 4) {
            const temp = cx * cx - cy * cy + zx;
            cy = 2 * cx * cy + zy;
            cx = temp;
            i++;
          }

          const idx = (y * canvas.width + x) * 4;
          const color = i === 100 ? 0 : (i / 100) * 255;
          data[idx] = color * 0.4;
          data[idx + 1] = color * 0.2;
          data[idx + 2] = color * 0.8;
          data[idx + 3] = 255;
        }
      }

      ctx.putImageData(imageData, 0, 0);
    };

    const handleClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      offsetRef.current.x += (x - canvas.width / 2) / (canvas.width / 4) / zoomRef.current;
      offsetRef.current.y += (y - canvas.height / 2) / (canvas.height / 4) / zoomRef.current;
      zoomRef.current *= 2;
      draw();
    };

    canvas.addEventListener('click', handleClick);

    return () => {
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('click', handleClick);
    };
  }, []);

  return (
    <div className="relative w-full h-full">
      <canvas ref={canvasRef} className="w-full h-full cursor-zoom-in" />
      <div className="absolute bottom-4 left-4 px-3 py-1.5 rounded-lg bg-black/50 text-white text-xs">
        Click to zoom
      </div>
    </div>
  );
};

// =============================================================================
// GALAXY EXPERIMENT
// =============================================================================

const Galaxy = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | null>(null);
  const starsRef = useRef<Array<{
    angle: number;
    distance: number;
    speed: number;
    size: number;
    color: string;
  }>>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Initialize stars
    const starCount = 500;
    const colors = ['#FFFFFF', '#FFE4B5', '#FFD700', '#FF6B6B', '#87CEEB'];
    starsRef.current = Array.from({ length: starCount }, () => ({
      angle: Math.random() * Math.PI * 2,
      distance: Math.random() * 200 + 20,
      speed: (Math.random() * 0.01 + 0.002) * (Math.random() > 0.5 ? 1 : -1),
      size: Math.random() * 2 + 0.5,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));

    const animate = () => {
      ctx.fillStyle = 'rgba(15, 23, 42, 0.2)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;

      starsRef.current.forEach((star) => {
        star.angle += star.speed;

        const x = centerX + Math.cos(star.angle) * star.distance;
        const y = centerY + Math.sin(star.angle) * star.distance * 0.5;

        ctx.beginPath();
        ctx.arc(x, y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = star.color;
        ctx.fill();

        // Trail effect
        const trailX = centerX + Math.cos(star.angle - 0.1) * star.distance;
        const trailY = centerY + Math.sin(star.angle - 0.1) * star.distance * 0.5;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(trailX, trailY);
        ctx.strokeStyle = `${star.color}40`;
        ctx.lineWidth = star.size * 0.5;
        ctx.stroke();
      });

      // Draw center glow
      const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, 50);
      gradient.addColorStop(0, 'rgba(139, 92, 246, 0.5)');
      gradient.addColorStop(1, 'rgba(139, 92, 246, 0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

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

  return <canvas ref={canvasRef} className="w-full h-full" />;
};

// =============================================================================
// FLUID SIMULATION EXPERIMENT
// =============================================================================

const FluidSim = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | null>(null);
  const particlesRef = useRef<Array<{
    x: number;
    y: number;
    vx: number;
    vy: number;
    life: number;
  }>>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Add particles at mouse position
      for (let i = 0; i < 3; i++) {
        particlesRef.current.push({
          x: x + (Math.random() - 0.5) * 20,
          y: y + (Math.random() - 0.5) * 20,
          vx: (Math.random() - 0.5) * 4,
          vy: (Math.random() - 0.5) * 4,
          life: 1,
        });
      }
    };

    canvas.addEventListener('mousemove', handleMouseMove);

    const animate = () => {
      ctx.fillStyle = 'rgba(15, 23, 42, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particlesRef.current = particlesRef.current.filter((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.01;

        if (p.life <= 0) return false;

        ctx.beginPath();
        ctx.arc(p.x, p.y, 3 * p.life, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 216, 255, ${p.life})`;
        ctx.fill();

        return true;
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('mousemove', handleMouseMove);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <div className="relative w-full h-full">
      <canvas ref={canvasRef} className="w-full h-full" />
      <div className="absolute bottom-4 left-4 px-3 py-1.5 rounded-lg bg-black/50 text-white text-xs">
        Move mouse to create fluid
      </div>
    </div>
  );
};

// =============================================================================
// TERRAIN GENERATION EXPERIMENT
// =============================================================================

const Terrain = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const offsetRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Simple noise function
    const noise = (x: number) => {
      return Math.sin(x) + Math.sin(x * 2) * 0.5 + Math.sin(x * 4) * 0.25;
    };

    const animate = () => {
      offsetRef.current += 0.01;

      ctx.fillStyle = 'rgba(15, 23, 42, 0.3)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const layers = [
        { amplitude: 100, frequency: 0.005, speed: 1, color: '#1e3a5f', yOffset: 0.7 },
        { amplitude: 60, frequency: 0.01, speed: 1.5, color: '#2d5a3d', yOffset: 0.6 },
        { amplitude: 30, frequency: 0.02, speed: 2, color: '#4a7c59', yOffset: 0.55 },
      ];

      layers.forEach((layer) => {
        ctx.beginPath();
        ctx.fillStyle = layer.color;

        for (let x = 0; x <= canvas.width; x += 5) {
          const y =
            canvas.height * layer.yOffset +
            noise((x + offsetRef.current * 100 * layer.speed) * layer.frequency) * layer.amplitude;
          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }

        ctx.lineTo(canvas.width, canvas.height);
        ctx.lineTo(0, canvas.height);
        ctx.closePath();
        ctx.fill();
      });

      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="w-full h-full" />;
};

// =============================================================================
// NETWORK NODES EXPERIMENT
// =============================================================================

const Network = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | null>(null);
  const nodesRef = useRef<Array<{
    x: number;
    y: number;
    vx: number;
    vy: number;
    radius: number;
  }>>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Initialize nodes
    const nodeCount = 30;
    nodesRef.current = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 2,
      vy: (Math.random() - 0.5) * 2,
      radius: Math.random() * 3 + 2,
    }));

    const animate = () => {
      ctx.fillStyle = 'rgba(15, 23, 42, 0.2)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Update and draw nodes
      nodesRef.current.forEach((node) => {
        node.x += node.vx;
        node.y += node.vy;

        // Bounce off walls
        if (node.x < 0 || node.x > canvas.width) node.vx *= -1;
        if (node.y < 0 || node.y > canvas.height) node.vy *= -1;

        // Draw node
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = '#EF4444';
        ctx.fill();
      });

      // Draw connections
      nodesRef.current.forEach((node1, i) => {
        nodesRef.current.slice(i + 1).forEach((node2) => {
          const dist = Math.sqrt(
            Math.pow(node1.x - node2.x, 2) + Math.pow(node1.y - node2.y, 2)
          );
          if (dist < 150) {
            ctx.beginPath();
            ctx.moveTo(node1.x, node1.y);
            ctx.lineTo(node2.x, node2.y);
            ctx.strokeStyle = `rgba(239, 68, 68, ${0.5 * (1 - dist / 150)})`;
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

  return <canvas ref={canvasRef} className="w-full h-full" />;
};

// =============================================================================
// AUDIO VISUALIZER EXPERIMENT
// =============================================================================

const AudioViz = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const barCount = 64;

    const animate = () => {
      ctx.fillStyle = 'rgba(15, 23, 42, 0.3)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const barWidth = canvas.width / barCount;
      const centerY = canvas.height / 2;

      for (let i = 0; i < barCount; i++) {
        // Simulate audio data with sine waves
        const time = Date.now() * 0.002;
        const height =
          Math.abs(Math.sin(i * 0.2 + time) * Math.cos(i * 0.1 + time * 0.5)) *
          canvas.height *
          0.4;

        const x = i * barWidth;

        // Draw bar
        const gradient = ctx.createLinearGradient(0, centerY - height, 0, centerY + height);
        gradient.addColorStop(0, '#F97316');
        gradient.addColorStop(0.5, '#FBBF24');
        gradient.addColorStop(1, '#F97316');

        ctx.fillStyle = gradient;
        ctx.fillRect(x + 1, centerY - height, barWidth - 2, height * 2);
      }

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
    <div className="relative w-full h-full">
      <canvas ref={canvasRef} className="w-full h-full" />
      <div className="absolute bottom-4 left-4 px-3 py-1.5 rounded-lg bg-black/50 text-white text-xs">
        Simulated audio visualization
      </div>
    </div>
  );
};

// =============================================================================
// SHADER ART EXPERIMENT
// =============================================================================

const ShaderArt = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const timeRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const animate = () => {
      timeRef.current += 0.01;

      const imageData = ctx.createImageData(canvas.width, canvas.height);
      const data = imageData.data;

      for (let y = 0; y < canvas.height; y++) {
        for (let x = 0; x < canvas.width; x++) {
          const u = x / canvas.width;
          const v = y / canvas.height;

          // Simple shader-like effect
          const r = Math.sin(u * 10 + timeRef.current) * 0.5 + 0.5;
          const g = Math.sin(v * 10 + timeRef.current * 0.7) * 0.5 + 0.5;
          const b = Math.sin((u + v) * 5 + timeRef.current * 1.3) * 0.5 + 0.5;

          const idx = (y * canvas.width + x) * 4;
          data[idx] = r * 255 * 0.6;
          data[idx + 1] = g * 255 * 0.3;
          data[idx + 2] = b * 255 * 0.9;
          data[idx + 3] = 255;
        }
      }

      ctx.putImageData(imageData, 0, 0);
      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="w-full h-full" />;
};

// =============================================================================
// EXPERIMENT RENDERER
// =============================================================================

const ExperimentRenderer = ({ experimentId }: { experimentId: ExperimentType }) => {
  switch (experimentId) {
    case 'particles':
      return <ParticleField />;
    case 'waves':
      return <SineWaves />;
    case 'cube':
      return <Hypercube />;
    case 'fractal':
      return <Mandelbrot />;
    case 'galaxy':
      return <Galaxy />;
    case 'fluid':
      return <FluidSim />;
    case 'terrain':
      return <Terrain />;
    case 'network':
      return <Network />;
    case 'audio':
      return <AudioViz />;
    case 'shader':
      return <ShaderArt />;
    default:
      return <ParticleField />;
  }
};

// =============================================================================
// MAIN EXPERIMENT LAB APP COMPONENT
// =============================================================================

export function ExperimentLabApp() {
  const [activeExperiment, setActiveExperiment] = useState<ExperimentType>('particles');
  const [isPlaying, setIsPlaying] = useState(true);
  const [showCode, setShowCode] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [favorites, setFavorites] = useState<ExperimentType[]>([]);
  const { theme } = useOSStore();

  const activeExperimentData = experiments.find((e) => e.id === activeExperiment)!;

  const toggleFavorite = (id: ExperimentType) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  const codeSnippets: Record<ExperimentType, string> = {
    particles: `// Particle System
const particles = [];
for (let i = 0; i < 100; i++) {
  particles.push({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 2,
    vy: (Math.random() - 0.5) * 2,
  });
}

function animate() {
  particles.forEach(p => {
    p.x += p.vx;
    p.y += p.vy;
    
    // Mouse attraction
    const dx = mouse.x - p.x;
    const dy = mouse.y - p.y;
    p.vx += dx * 0.0005;
    p.vy += dy * 0.0005;
  });
}`,
    waves: `// Sine Wave Interference
function drawWave(t, amp, freq, speed, color) {
  ctx.beginPath();
  ctx.strokeStyle = color;
  
  for (let x = 0; x < width; x++) {
    const y = height/2 + 
      Math.sin(x * freq + t * speed) * amp;
    ctx.lineTo(x, y);
  }
  
  ctx.stroke();
}`,
    cube: `// 3D Cube Rotation
const vertices = [
  [-1,-1,-1], [1,-1,-1], [1,1,-1], [-1,1,-1],
  [-1,-1,1], [1,-1,1], [1,1,1], [-1,1,1]
];

function rotate(x, y, z, angleX, angleY) {
  // Rotate around X axis
  let y1 = y * cos(angleX) - z * sin(angleX);
  let z1 = y * sin(angleX) + z * cos(angleX);
  // Rotate around Y axis
  let x2 = x * cos(angleY) - z1 * sin(angleY);
  return [x2, y1, z1];
}`,
    fractal: `// Mandelbrot Set
for (let x = 0; x < width; x++) {
  for (let y = 0; y < height; y++) {
    let zx = (x - width/2) / scale;
    let zy = (y - height/2) / scale;
    let i = 0;
    
    while (i < maxIter && zx*zx + zy*zy < 4) {
      let tmp = zx*zx - zy*zy + cx;
      zy = 2*zx*zy + cy;
      zx = tmp;
      i++;
    }
    
    setPixel(x, y, color(i));
  }
}`,
    galaxy: `// Galaxy Simulation
const stars = [];
for (let i = 0; i < 1000; i++) {
  stars.push({
    angle: Math.random() * Math.PI * 2,
    distance: Math.random() * 200,
    speed: Math.random() * 0.01
  });
}

function animate() {
  stars.forEach(star => {
    star.angle += star.speed;
    const x = centerX + cos(star.angle) * star.distance;
    const y = centerY + sin(star.angle) * star.distance * 0.5;
    drawStar(x, y);
  });
}`,
    fluid: `// Fluid Particle System
particles.push({
  x: mouse.x + random(-10, 10),
  y: mouse.y + random(-10, 10),
  vx: random(-2, 2),
  vy: random(-2, 2),
  life: 1
});

particles = particles.filter(p => {
  p.x += p.vx;
  p.y += p.vy;
  p.life -= 0.01;
  drawParticle(p.x, p.y, p.life);
  return p.life > 0;
});`,
    terrain: `// Procedural Terrain
function noise(x) {
  return sin(x) + sin(x*2)*0.5 + sin(x*4)*0.25;
}

for (let x = 0; x < width; x++) {
  const y = height * 0.6 + 
    noise(x * 0.01 + offset) * 100;
  lineTo(x, y);
}`,
    network: `// Network Graph
nodes.forEach((node1, i) => {
  nodes.slice(i + 1).forEach(node2 => {
    const dist = distance(node1, node2);
    if (dist < 150) {
      drawLine(node1, node2, 1 - dist/150);
    }
  });
});`,
    audio: `// Audio Visualizer
const bars = 64;
for (let i = 0; i < bars; i++) {
  const height = getAudioData(i) * maxHeight;
  drawBar(i * barWidth, centerY - height/2, 
    barWidth, height);
}`,
    shader: `// Fragment Shader
void main() {
  vec2 uv = gl_FragCoord.xy / resolution;
  
  float r = sin(uv.x * 10.0 + time) * 0.5 + 0.5;
  float g = sin(uv.y * 10.0 + time * 0.7) * 0.5 + 0.5;
  float b = sin((uv.x + uv.y) * 5.0 + time * 1.3) * 0.5 + 0.5;
  
  gl_FragColor = vec4(r, g, b, 1.0);
}`,
  };

  return (
    <div className={cn(
      "flex flex-col bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800",
      isFullscreen ? "fixed inset-0 z-50" : "h-full"
    )}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-white/10">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-500 flex items-center justify-center">
            <FlaskConical className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-white">Experiment Lab</h1>
            <p className="text-xs text-white/50">Interactive creative coding playground</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className={cn(
              'p-2 rounded-lg transition-colors',
              isPlaying ? 'bg-emerald-500/20 text-emerald-400' : 'bg-white/5 text-white/60 hover:bg-white/10'
            )}
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setShowCode(!showCode)}
            className={cn(
              'p-2 rounded-lg transition-colors',
              showCode ? 'bg-indigo-500/20 text-indigo-400' : 'bg-white/5 text-white/60 hover:bg-white/10'
            )}
          >
            <Code className="w-4 h-4" />
          </button>
          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="p-2 rounded-lg bg-white/5 text-white/60 hover:bg-white/10 transition-colors"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <div className="w-64 border-r border-white/10 bg-white/5 overflow-y-auto">
          <div className="p-4">
            <h3 className="text-xs font-medium text-white/50 uppercase tracking-wider mb-3">
              Experiments
            </h3>
            <div className="space-y-1">
              {experiments.map((exp) => (
                <button
                  key={exp.id}
                  onClick={() => setActiveExperiment(exp.id)}
                  className={cn(
                    'w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-all',
                    activeExperiment === exp.id
                      ? 'bg-white/10 text-white'
                      : 'text-white/60 hover:bg-white/5 hover:text-white/80'
                  )}
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{ background: `${exp.color}20`, color: exp.color }}
                  >
                    {exp.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{exp.name}</p>
                    <p className="text-xs text-white/40 truncate">{exp.description}</p>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(exp.id);
                    }}
                    className={cn(
                      'p-1 rounded transition-colors',
                      favorites.includes(exp.id) ? 'text-amber-400' : 'text-white/20 hover:text-white/40'
                    )}
                  >
                    <Star className={cn('w-4 h-4', favorites.includes(exp.id) && 'fill-current')} />
                  </button>
                </button>
              ))}
            </div>
          </div>

          {favorites.length > 0 && (
            <div className="p-4 border-t border-white/10">
              <h3 className="text-xs font-medium text-white/50 uppercase tracking-wider mb-3">
                Favorites
              </h3>
              <div className="flex flex-wrap gap-2">
                {favorites.map((id) => {
                  const exp = experiments.find((e) => e.id === id)!;
                  return (
                    <button
                      key={id}
                      onClick={() => setActiveExperiment(id)}
                      className="px-3 py-1.5 rounded-lg bg-white/10 text-white text-xs hover:bg-white/20 transition-colors"
                    >
                      {exp.name}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Canvas Area */}
        <div className="flex-1 flex">
          <div className={cn('flex-1 relative', showCode && 'w-1/2')}>
            <div className="absolute inset-4 rounded-xl border border-white/10 bg-black overflow-hidden">
              <ExperimentRenderer experimentId={activeExperiment} />
            </div>
            <div className="absolute top-6 left-6 px-3 py-1.5 rounded-lg bg-black/50 backdrop-blur-sm">
              <div className="flex items-center gap-2">
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ background: activeExperimentData.color }}
                />
                <span className="text-white text-sm font-medium">{activeExperimentData.name}</span>
              </div>
            </div>
          </div>

          {/* Code Panel */}
          <AnimatePresence>
            {showCode && (
              <motion.div
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: '50%', opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                className="border-l border-white/10 bg-slate-950 overflow-hidden"
              >
                <div className="p-4 h-full overflow-auto">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-medium text-white">Source Code</h3>
                    <button className="p-1.5 rounded-lg bg-white/5 text-white/60 hover:bg-white/10 transition-colors">
                      <Copy className="w-4 h-4" />
                    </button>
                  </div>
                  <pre className="text-xs text-white/70 font-mono whitespace-pre-wrap">
                    {codeSnippets[activeExperiment]}
                  </pre>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

export default ExperimentLabApp;
