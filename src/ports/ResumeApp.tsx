/**
 * devOS Resume OS (Port 11000)
 * Interactive resume with timeline, skills visualization, and PDF export
 */

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText, Download, Share2, Printer, Mail, Phone, MapPin, Globe,
  Linkedin, Github, Twitter, ExternalLink, ChevronRight, ChevronDown,
  Briefcase, GraduationCap, Award, Star, Code2, Languages, Calendar,
  CheckCircle2, Circle, TrendingUp, Zap, Target, Users, Lightbulb,
  Palette, Cpu, Database, Layout, Smartphone, Cloud, Lock, Terminal,
  Copy, Check, Eye, EyeOff, Edit3, Save, X, Plus, Trash2, Move
} from 'lucide-react';
import { useOSStore } from '@/core/store';
import { cn } from '@/lib/utils';

// =============================================================================
// TYPES & INTERFACES
// =============================================================================

interface Experience {
  id: string;
  company: string;
  role: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string[];
  technologies: string[];
}

interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  location: string;
  startDate: string;
  endDate: string;
  gpa?: string;
  achievements: string[];
}

interface Skill {
  name: string;
  level: number;
  category: 'frontend' | 'backend' | 'design' | 'tools' | 'languages';
}

interface Certification {
  name: string;
  issuer: string;
  date: string;
  link?: string;
}

// =============================================================================
// RESUME DATA
// =============================================================================

const experiences: Experience[] = [
  {
    id: 'exp-1',
    company: 'TechCorp Industries',
    role: 'Senior Full-Stack Developer',
    location: 'San Francisco, CA',
    startDate: '2022-03',
    endDate: '',
    current: true,
    description: [
      'Led a team of 5 developers in building a microservices architecture serving 2M+ daily users',
      'Reduced application load time by 60% through implementation of advanced caching strategies',
      'Architected and deployed real-time data pipeline processing 10TB of data daily',
      'Mentored junior developers and established code review best practices',
      'Implemented CI/CD pipelines reducing deployment time from 4 hours to 15 minutes',
    ],
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Redis', 'Docker', 'Kubernetes'],
  },
  {
    id: 'exp-2',
    company: 'StartupXYZ',
    role: 'Full-Stack Developer',
    location: 'New York, NY',
    startDate: '2020-06',
    endDate: '2022-02',
    current: false,
    description: [
      'Built the entire frontend architecture from scratch using Next.js and TypeScript',
      'Developed RESTful APIs handling 500K+ requests per day with 99.9% uptime',
      'Implemented OAuth2 authentication system supporting Google, GitHub, and Twitter',
      'Created real-time notification system using WebSockets and Redis Pub/Sub',
      'Optimized database queries reducing average response time by 40%',
    ],
    technologies: ['Next.js', 'TypeScript', 'MongoDB', 'Express', 'Socket.io', 'AWS'],
  },
  {
    id: 'exp-3',
    company: 'Digital Agency Pro',
    role: 'Frontend Developer',
    location: 'Los Angeles, CA',
    startDate: '2019-01',
    endDate: '2020-05',
    current: false,
    description: [
      'Developed responsive web applications for 20+ clients across various industries',
      'Implemented complex animations and interactions using GSAP and Framer Motion',
      'Collaborated with designers to translate Figma designs into pixel-perfect code',
      'Optimized website performance achieving 95+ Lighthouse scores',
      'Integrated headless CMS solutions for content management',
    ],
    technologies: ['Vue.js', 'GSAP', 'Sass', 'WordPress', 'GraphQL', 'Netlify'],
  },
  {
    id: 'exp-4',
    company: 'Freelance',
    role: 'Web Developer',
    location: 'Remote',
    startDate: '2017-06',
    endDate: '2018-12',
    current: false,
    description: [
      'Delivered 30+ projects for clients worldwide with 100% satisfaction rate',
      'Built custom WordPress themes and plugins for e-commerce sites',
      'Developed progressive web apps with offline capabilities',
      'Implemented SEO strategies improving client search rankings by 200%',
    ],
    technologies: ['JavaScript', 'PHP', 'WordPress', 'jQuery', 'Bootstrap'],
  },
];

const education: Education[] = [
  {
    id: 'edu-1',
    institution: 'Stanford University',
    degree: 'Master of Science',
    field: 'Computer Science',
    location: 'Stanford, CA',
    startDate: '2018',
    endDate: '2020',
    gpa: '3.9/4.0',
    achievements: [
      'Dean\'s List all semesters',
      'Published research paper on distributed systems',
      'Teaching Assistant for Advanced Algorithms course',
    ],
  },
  {
    id: 'edu-2',
    institution: 'University of California, Berkeley',
    degree: 'Bachelor of Science',
    field: 'Computer Science',
    location: 'Berkeley, CA',
    startDate: '2014',
    endDate: '2018',
    gpa: '3.8/4.0',
    achievements: [
      'Graduated with Honors',
      'President of Web Development Club',
      'Won 1st place in Hackathon 2017',
    ],
  },
];

const skills: Skill[] = [
  { name: 'React/Next.js', level: 95, category: 'frontend' },
  { name: 'TypeScript', level: 92, category: 'frontend' },
  { name: 'Vue.js', level: 85, category: 'frontend' },
  { name: 'Tailwind CSS', level: 95, category: 'frontend' },
  { name: 'Node.js', level: 90, category: 'backend' },
  { name: 'Python', level: 85, category: 'backend' },
  { name: 'PostgreSQL', level: 88, category: 'backend' },
  { name: 'MongoDB', level: 82, category: 'backend' },
  { name: 'Docker', level: 80, category: 'tools' },
  { name: 'AWS', level: 78, category: 'tools' },
  { name: 'Git', level: 92, category: 'tools' },
  { name: 'Figma', level: 75, category: 'design' },
  { name: 'English', level: 100, category: 'languages' },
  { name: 'Spanish', level: 70, category: 'languages' },
];

const certifications: Certification[] = [
  { name: 'AWS Solutions Architect', issuer: 'Amazon Web Services', date: '2023', link: '#' },
  { name: 'Google Cloud Professional', issuer: 'Google', date: '2022', link: '#' },
  { name: 'MongoDB Certified Developer', issuer: 'MongoDB University', date: '2021', link: '#' },
];

// =============================================================================
// SKILL BAR COMPONENT
// =============================================================================

const SkillBar = ({ skill, delay = 0 }: { skill: Skill; delay?: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay }}
      className="space-y-1"
    >
      <div className="flex items-center justify-between">
        <span className="text-sm text-white/80">{skill.name}</span>
        <span className="text-xs text-white/50">{skill.level}%</span>
      </div>
      <div className="h-2 rounded-full bg-white/10 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${skill.level}%` }}
          transition={{ delay: delay + 0.2, duration: 0.8 }}
          className={cn(
            'h-full rounded-full',
            skill.category === 'frontend' && 'bg-gradient-to-r from-blue-500 to-cyan-500',
            skill.category === 'backend' && 'bg-gradient-to-r from-emerald-500 to-green-500',
            skill.category === 'design' && 'bg-gradient-to-r from-pink-500 to-rose-500',
            skill.category === 'tools' && 'bg-gradient-to-r from-amber-500 to-orange-500',
            skill.category === 'languages' && 'bg-gradient-to-r from-violet-500 to-purple-500'
          )}
        />
      </div>
    </motion.div>
  );
};

// =============================================================================
// EXPERIENCE CARD COMPONENT
// =============================================================================

const ExperienceCard = ({ experience, index }: { experience: Experience; index: number }) => {
  const [isExpanded, setIsExpanded] = useState(index === 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="relative"
    >
      {/* Timeline line */}
      <div className="absolute left-4 top-8 bottom-0 w-0.5 bg-white/10" />
      
      {/* Timeline dot */}
      <div className="absolute left-2 top-2 w-4 h-4 rounded-full bg-indigo-500 border-4 border-slate-900 z-10" />

      <div className="ml-12 pb-8">
        <div
          className="p-4 rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm cursor-pointer hover:bg-white/10 transition-colors"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-lg font-semibold text-white">{experience.role}</h3>
              <p className="text-indigo-400">{experience.company}</p>
              <div className="flex items-center gap-4 mt-2 text-sm text-white/50">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {experience.startDate} - {experience.current ? 'Present' : experience.endDate}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {experience.location}
                </span>
              </div>
            </div>
            <button className="p-1 rounded-lg hover:bg-white/10 transition-colors">
              {isExpanded ? (
                <ChevronDown className="w-5 h-5 text-white/50" />
              ) : (
                <ChevronRight className="w-5 h-5 text-white/50" />
              )}
            </button>
          </div>

          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="mt-4 pt-4 border-t border-white/10">
                  <ul className="space-y-2">
                    {experience.description.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-white/70">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {experience.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 rounded-lg bg-white/10 text-xs text-white/70"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};

// =============================================================================
// EDUCATION CARD COMPONENT
// =============================================================================

const EducationCard = ({ edu, index }: { edu: Education; index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="p-4 rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm"
    >
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500 to-purple-500 flex items-center justify-center flex-shrink-0">
          <GraduationCap className="w-6 h-6 text-white" />
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-white">{edu.institution}</h3>
          <p className="text-violet-400">
            {edu.degree} in {edu.field}
          </p>
          <div className="flex items-center gap-4 mt-2 text-sm text-white/50">
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {edu.startDate} - {edu.endDate}
            </span>
            <span className="flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              {edu.location}
            </span>
            {edu.gpa && (
              <span className="flex items-center gap-1">
                <Star className="w-3 h-3" />
                GPA: {edu.gpa}
              </span>
            )}
          </div>
          <ul className="mt-3 space-y-1">
            {edu.achievements.map((achievement, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-white/60">
                <Award className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
                <span>{achievement}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
};

// =============================================================================
// MAIN RESUME APP COMPONENT
// =============================================================================

export function ResumeApp() {
  const [activeTab, setActiveTab] = useState<'overview' | 'experience' | 'education' | 'skills'>('overview');
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const { theme } = useOSStore();

  const tabs = [
    { id: 'overview', label: 'Overview', icon: <FileText className="w-4 h-4" /> },
    { id: 'experience', label: 'Experience', icon: <Briefcase className="w-4 h-4" /> },
    { id: 'education', label: 'Education', icon: <GraduationCap className="w-4 h-4" /> },
    { id: 'skills', label: 'Skills', icon: <Code2 className="w-4 h-4" /> },
  ];

  const handleExportPDF = () => {
    setIsGeneratingPDF(true);
    setTimeout(() => {
      setIsGeneratingPDF(false);
      // In a real app, this would generate and download a PDF
      alert('PDF downloaded: resume.pdf');
    }, 2000);
  };

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Profile Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-6 rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm"
      >
        <div className="flex items-start gap-6">
          <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center text-3xl font-bold text-white">
            JD
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-white">John Doe</h1>
            <p className="text-lg text-indigo-400">Senior Full-Stack Developer</p>
            <p className="mt-2 text-white/60 max-w-2xl">
              Passionate software engineer with 6+ years of experience building scalable web applications.
              Specialized in React, Node.js, and cloud technologies. Proven track record of leading teams
              and delivering high-impact projects.
            </p>
            <div className="flex items-center gap-4 mt-4 flex-wrap">
              <a href="mailto:john@example.com" className="flex items-center gap-1.5 text-sm text-white/60 hover:text-white transition-colors">
                <Mail className="w-4 h-4" />
                john@example.com
              </a>
              <a href="tel:+1234567890" className="flex items-center gap-1.5 text-sm text-white/60 hover:text-white transition-colors">
                <Phone className="w-4 h-4" />
                +1 (234) 567-890
              </a>
              <span className="flex items-center gap-1.5 text-sm text-white/60">
                <MapPin className="w-4 h-4" />
                San Francisco, CA
              </span>
              <a href="https://johndoe.dev" className="flex items-center gap-1.5 text-sm text-white/60 hover:text-white transition-colors">
                <Globe className="w-4 h-4" />
                johndoe.dev
              </a>
            </div>
            <div className="flex items-center gap-3 mt-4">
              <a href="#" className="p-2 rounded-lg bg-white/5 text-white/60 hover:bg-white/10 hover:text-white transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-white/5 text-white/60 hover:bg-white/10 hover:text-white transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-white/5 text-white/60 hover:bg-white/10 hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Years Experience', value: '6+', icon: <Briefcase className="w-5 h-5" />, color: 'from-blue-500 to-cyan-500' },
          { label: 'Projects Delivered', value: '50+', icon: <Target className="w-5 h-5" />, color: 'from-emerald-500 to-green-500' },
          { label: 'Technologies', value: '30+', icon: <Code2 className="w-5 h-5" />, color: 'from-violet-500 to-purple-500' },
          { label: 'Happy Clients', value: '40+', icon: <Users className="w-5 h-5" />, color: 'from-pink-500 to-rose-500' },
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + index * 0.05 }}
            className="p-4 rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm"
          >
            <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center mb-3`}>
              <div className="text-white">{stat.icon}</div>
            </div>
            <p className="text-2xl font-bold text-white">{stat.value}</p>
            <p className="text-sm text-white/50">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Recent Experience Preview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="p-4 rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white">Recent Experience</h3>
          <button
            onClick={() => setActiveTab('experience')}
            className="text-sm text-indigo-400 hover:text-indigo-300 transition-colors"
          >
            View All
          </button>
        </div>
        <div className="space-y-3">
          {experiences.slice(0, 2).map((exp) => (
            <div key={exp.id} className="flex items-start gap-3 p-3 rounded-lg bg-white/5">
              <div className="w-10 h-10 rounded-lg bg-indigo-500/20 flex items-center justify-center flex-shrink-0">
                <Briefcase className="w-5 h-5 text-indigo-400" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-white">{exp.role}</p>
                <p className="text-sm text-white/60">{exp.company}</p>
                <p className="text-xs text-white/40 mt-1">
                  {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                </p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Top Skills Preview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="p-4 rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white">Top Skills</h3>
          <button
            onClick={() => setActiveTab('skills')}
            className="text-sm text-indigo-400 hover:text-indigo-300 transition-colors"
          >
            View All
          </button>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {skills.slice(0, 6).map((skill, index) => (
            <SkillBar key={skill.name} skill={skill} delay={index * 0.05} />
          ))}
        </div>
      </motion.div>
    </div>
  );

  const renderExperience = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-white">Work Experience</h2>
        <span className="text-sm text-white/50">{experiences.length} positions</span>
      </div>
      <div className="relative">
        {experiences.map((exp, index) => (
          <ExperienceCard key={exp.id} experience={exp} index={index} />
        ))}
      </div>
    </div>
  );

  const renderEducation = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-white">Education</h2>
        <span className="text-sm text-white/50">{education.length} degrees</span>
      </div>
      <div className="space-y-4">
        {education.map((edu, index) => (
          <EducationCard key={edu.id} edu={edu} index={index} />
        ))}
      </div>

      {/* Certifications */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-8"
      >
        <h3 className="text-lg font-semibold text-white mb-4">Certifications</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              className="p-4 rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-colors cursor-pointer group"
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center flex-shrink-0">
                  <Award className="w-5 h-5 text-amber-400" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-white group-hover:text-indigo-400 transition-colors">
                    {cert.name}
                  </p>
                  <p className="text-sm text-white/60">{cert.issuer}</p>
                  <p className="text-xs text-white/40 mt-1">{cert.date}</p>
                </div>
                <ExternalLink className="w-4 h-4 text-white/30 group-hover:text-white/60 transition-colors" />
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );

  const renderSkills = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-white">Skills & Expertise</h2>
        <span className="text-sm text-white/50">{skills.length} skills</span>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {['All', 'Frontend', 'Backend', 'Tools', 'Design', 'Languages'].map((cat) => (
          <button
            key={cat}
            className="px-3 py-1.5 rounded-lg bg-white/5 text-sm text-white/60 hover:bg-white/10 hover:text-white transition-colors"
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Frontend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm"
        >
          <div className="flex items-center gap-2 mb-4">
            <Layout className="w-5 h-5 text-blue-400" />
            <h3 className="font-semibold text-white">Frontend Development</h3>
          </div>
          <div className="space-y-3">
            {skills.filter((s) => s.category === 'frontend').map((skill, i) => (
              <SkillBar key={skill.name} skill={skill} delay={i * 0.05} />
            ))}
          </div>
        </motion.div>

        {/* Backend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="p-4 rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm"
        >
          <div className="flex items-center gap-2 mb-4">
            <Database className="w-5 h-5 text-emerald-400" />
            <h3 className="font-semibold text-white">Backend Development</h3>
          </div>
          <div className="space-y-3">
            {skills.filter((s) => s.category === 'backend').map((skill, i) => (
              <SkillBar key={skill.name} skill={skill} delay={i * 0.05} />
            ))}
          </div>
        </motion.div>

        {/* Tools */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="p-4 rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm"
        >
          <div className="flex items-center gap-2 mb-4">
            <Cpu className="w-5 h-5 text-amber-400" />
            <h3 className="font-semibold text-white">Tools & Platforms</h3>
          </div>
          <div className="space-y-3">
            {skills.filter((s) => s.category === 'tools').map((skill, i) => (
              <SkillBar key={skill.name} skill={skill} delay={i * 0.05} />
            ))}
          </div>
        </motion.div>

        {/* Languages */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="p-4 rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm"
        >
          <div className="flex items-center gap-2 mb-4">
            <Languages className="w-5 h-5 text-violet-400" />
            <h3 className="font-semibold text-white">Languages</h3>
          </div>
          <div className="space-y-3">
            {skills.filter((s) => s.category === 'languages').map((skill, i) => (
              <SkillBar key={skill.name} skill={skill} delay={i * 0.05} />
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-white/10">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
            <FileText className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-white">Resume OS</h1>
            <p className="text-xs text-white/50">Interactive resume builder</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleExportPDF}
            disabled={isGeneratingPDF}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-sm font-medium hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            {isGeneratingPDF ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                Export PDF
              </>
            )}
          </button>
          <button className="p-2 rounded-lg bg-white/5 text-white/60 hover:bg-white/10 transition-colors">
            <Share2 className="w-4 h-4" />
          </button>
          <button className="p-2 rounded-lg bg-white/5 text-white/60 hover:bg-white/10 transition-colors">
            <Printer className="w-4 h-4" />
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
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="max-w-4xl mx-auto"
          >
            {activeTab === 'overview' && renderOverview()}
            {activeTab === 'experience' && renderExperience()}
            {activeTab === 'education' && renderEducation()}
            {activeTab === 'skills' && renderSkills()}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export default ResumeApp;
