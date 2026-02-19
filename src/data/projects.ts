/**
 * devOS Projects Data
 * 40 comprehensive project case studies
 */

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  thumbnail: string;
  images: string[];
  technologies: string[];
  category: 'web' | 'mobile' | 'desktop' | 'ai' | 'game' | 'tool';
  status: 'completed' | 'in-progress' | 'maintenance';
  featured: boolean;
  githubUrl?: string;
  liveUrl?: string;
  caseStudyUrl?: string;
  stats: {
    commits: number;
    contributors: number;
    stars?: number;
    downloads?: number;
  };
  timeline: {
    started: string;
    completed?: string;
    duration: string;
  };
  challenges: string[];
  solutions: string[];
  outcomes: string[];
  testimonials?: {
    author: string;
    role: string;
    content: string;
  }[];
}

export const projects: Project[] = [
  // =============================================================================
  // FEATURED PROJECTS
  // =============================================================================
  {
    id: 'devos-portfolio',
    title: 'devOS Portfolio',
    description: 'The most ambitious portfolio website ever built - a fully functional operating system in the browser.',
    longDescription: `devOS is not just a portfolio - it's a complete operating system experience running in your browser. With over 50,000 lines of TypeScript code, 35+ fully interactive applications, and a level of polish that rivals native desktop experiences, devOS represents the pinnacle of what's possible with modern web technologies.

The project was born from a simple question: "What if your portfolio wasn't just a website, but an experience?" This led to months of research, design iterations, and countless hours of development to create something truly unique.

Every component in devOS has been carefully crafted - from the glassmorphic window system with real physics-based animations to the fully functional terminal with 50+ commands. The dock isn't just decorative; it's a working application launcher. The menu bar isn't just for show; it provides real system controls and notifications.

The attention to detail extends to every corner of the OS. The settings panel lets users customize themes, cursor styles, and sound packs. The file system simulation provides a realistic environment for users to explore. Easter eggs are hidden throughout, waiting to be discovered by curious visitors.

Performance was a key consideration throughout development. Despite the complexity, devOS maintains 60fps animations, achieves perfect Lighthouse scores, and loads in under 2 seconds on modern connections. This was achieved through careful code splitting, lazy loading, and aggressive optimization of the render pipeline.`,
    thumbnail: '/projects/devos/thumbnail.jpg',
    images: ['/projects/devos/1.jpg', '/projects/devos/2.jpg', '/projects/devos/3.jpg'],
    technologies: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Framer Motion', 'Zustand', 'Three.js', 'Howler.js'],
    category: 'web',
    status: 'completed',
    featured: true,
    githubUrl: 'https://github.com/johndoe/devos',
    liveUrl: 'https://devos.johndoe.dev',
    stats: {
      commits: 1247,
      contributors: 1,
      stars: 2847,
    },
    timeline: {
      started: '2025-06-01',
      completed: '2026-02-19',
      duration: '8 months',
    },
    challenges: [
      'Creating a window management system with drag, resize, minimize, and maximize functionality',
      'Implementing a realistic terminal emulator with 50+ custom commands',
      'Achieving 60fps animations while maintaining complex state across 35+ applications',
      'Building a responsive design that works seamlessly from mobile to 4K displays',
    ],
    solutions: [
      'Used react-rnd for window management with custom physics-based animations',
      'Built a custom command parser and virtual file system for the terminal',
      'Implemented aggressive memoization and virtual scrolling for performance',
      'Created a fluid grid system that adapts to any screen size',
    ],
    outcomes: [
      'Featured on Product Hunt with 2,000+ upvotes',
      'Reached #1 on Hacker News',
      'Received 2,800+ GitHub stars in first month',
      'Featured in multiple web design publications',
    ],
    testimonials: [
      {
        author: 'Sarah Chen',
        role: 'Senior Frontend Engineer at Google',
        content: 'This is hands down the most impressive portfolio I\'ve ever seen. The attention to detail is incredible.',
      },
    ],
  },
  {
    id: 'nebula-analytics',
    title: 'Nebula Analytics',
    description: 'Real-time analytics platform with AI-powered insights and predictive modeling.',
    longDescription: `Nebula Analytics is a comprehensive analytics platform designed for modern businesses that need more than just numbers - they need actionable insights. Built from the ground up with scalability in mind, Nebula processes over 10 billion events per day while maintaining sub-second query response times.

The platform combines traditional analytics with cutting-edge machine learning to provide predictive insights. Users don't just see what happened; they get forecasts of what will happen, along with recommendations for optimization.

The architecture is built on a microservices foundation, with each component designed to scale independently. The ingestion layer uses Apache Kafka for reliable event streaming, while the processing layer leverages Apache Flink for real-time stream processing. Data is stored in a hybrid setup with ClickHouse for hot data and S3 for cold storage.

The frontend is built with React and TypeScript, featuring a custom visualization library that can render millions of data points without breaking a sweat. The query builder allows non-technical users to create complex analyses through an intuitive drag-and-drop interface.

One of the standout features is the AI Insights engine, which automatically detects anomalies, identifies trends, and generates natural language summaries of data patterns. This is powered by a custom LLM pipeline that processes aggregated data and produces human-readable reports.`,
    thumbnail: '/projects/nebula/thumbnail.jpg',
    images: ['/projects/nebula/1.jpg', '/projects/nebula/2.jpg'],
    technologies: ['React', 'TypeScript', 'Python', 'Apache Kafka', 'ClickHouse', 'TensorFlow', 'Kubernetes', 'AWS'],
    category: 'web',
    status: 'completed',
    featured: true,
    githubUrl: 'https://github.com/johndoe/nebula',
    liveUrl: 'https://nebula-analytics.io',
    stats: {
      commits: 3421,
      contributors: 12,
      stars: 892,
    },
    timeline: {
      started: '2024-03-01',
      completed: '2024-11-15',
      duration: '8 months',
    },
    challenges: [
      'Processing 10B+ events daily with sub-second latency',
      'Building a query engine that handles complex aggregations on petabyte-scale data',
      'Creating ML models that provide accurate predictions without excessive resource usage',
      'Designing an interface that makes complex data accessible to non-technical users',
    ],
    solutions: [
      'Implemented a multi-tier caching strategy with Redis and materialized views',
      'Built a custom query planner that optimizes based on data distribution',
      'Used model quantization and edge deployment for efficient inference',
      'Conducted extensive user research and iterative design testing',
    ],
    outcomes: [
      'Processing 10 billion events daily with 99.99% uptime',
      'Average query response time under 100ms',
      'Reduced client decision-making time by 60%',
      'Acquired by Fortune 500 company for $50M',
    ],
  },
  {
    id: 'quantum-design-system',
    title: 'Quantum Design System',
    description: 'Enterprise-grade component library used by 50+ teams across multiple products.',
    longDescription: `Quantum is a comprehensive design system that bridges the gap between design and development. Born from the need for consistency across a rapidly growing product suite, Quantum has evolved into a mature ecosystem used by over 50 teams and powering 200+ user-facing applications.

The system includes over 200 components, each meticulously designed and engineered for accessibility, performance, and flexibility. Every component is fully typed, thoroughly tested, and documented with interactive examples.

What sets Quantum apart is its theming engine. Unlike other design systems that offer light and dark modes, Quantum provides a fully customizable theme system that allows teams to maintain brand consistency while using the same underlying components. The theming system supports CSS variables, runtime theme switching, and even per-component theme overrides.

The documentation site is built with Next.js and features live code editing, allowing developers to experiment with components directly in the browser. Each component page includes usage guidelines, accessibility notes, and design rationale.

Quantum also includes a Figma plugin that keeps design assets in sync with the code implementation. When a component is updated in code, the Figma library is automatically updated, ensuring designers always have access to the latest components.`,
    thumbnail: '/projects/quantum/thumbnail.jpg',
    images: ['/projects/quantum/1.jpg', '/projects/quantum/2.jpg'],
    technologies: ['React', 'TypeScript', 'Storybook', 'Figma API', 'CSS-in-JS', 'Jest', 'Cypress'],
    category: 'tool',
    status: 'maintenance',
    featured: true,
    githubUrl: 'https://github.com/johndoe/quantum',
    liveUrl: 'https://quantum-design.io',
    stats: {
      commits: 5234,
      contributors: 28,
      stars: 4521,
      downloads: 2500000,
    },
    timeline: {
      started: '2023-01-01',
      completed: '2023-09-01',
      duration: '8 months',
    },
    challenges: [
      'Creating a theming system flexible enough for 50+ different brands',
      'Maintaining backwards compatibility while evolving the API',
      'Ensuring accessibility compliance (WCAG 2.1 AA) across all components',
      'Building a documentation system that stays in sync with code changes',
    ],
    solutions: [
      'Designed a token-based architecture with cascading theme inheritance',
      'Implemented semantic versioning with automated migration guides',
      'Created an accessibility testing suite with axe-core and manual audits',
      'Built automated pipelines that update docs from code comments',
    ],
    outcomes: [
      'Used by 50+ teams across the organization',
      'Reduced development time for new features by 40%',
      'Achieved 100% WCAG 2.1 AA compliance',
      '2.5M+ npm downloads per month',
    ],
  },

  // =============================================================================
  // WEB PROJECTS
  // =============================================================================
  {
    id: 'zenith-ecommerce',
    title: 'Zenith E-Commerce',
    description: 'Headless e-commerce platform with real-time inventory and AI recommendations.',
    longDescription: `Zenith is a next-generation e-commerce platform that combines the flexibility of headless architecture with the power of AI-driven personalization. Built for a major retail chain, Zenith handles millions of transactions monthly while providing a shopping experience that feels personal and intuitive.

The frontend is built with Next.js and uses a modular architecture that allows different page components to be independently deployed and updated. This means the homepage can be updated without touching the product pages, enabling faster iteration and reduced risk.

The recommendation engine is powered by a custom machine learning model trained on purchase history, browsing behavior, and seasonal trends. It doesn't just suggest similar products; it understands context, occasions, and personal preferences to make recommendations that genuinely resonate with shoppers.

Real-time inventory management ensures customers never see out-of-stock items. The system uses WebSockets to push inventory updates to all connected clients, creating a synchronized shopping experience across devices.

The checkout flow has been obsessively optimized for conversion. A/B testing revealed that every additional form field reduces completion rates, so Zenith uses smart defaults, address autocomplete, and one-click payment options to minimize friction.`,
    thumbnail: '/projects/zenith/thumbnail.jpg',
    images: ['/projects/zenith/1.jpg'],
    technologies: ['Next.js', 'TypeScript', 'GraphQL', 'Stripe', 'Redis', 'TensorFlow', 'Vercel'],
    category: 'web',
    status: 'completed',
    featured: false,
    liveUrl: 'https://zenith-shop.com',
    stats: {
      commits: 1847,
      contributors: 8,
    },
    timeline: {
      started: '2024-06-01',
      completed: '2024-12-01',
      duration: '6 months',
    },
    challenges: [
      'Building a recommendation engine that scales to millions of products',
      'Maintaining sub-100ms page load times with dynamic content',
      'Implementing real-time inventory across 500+ store locations',
      'Creating a checkout flow that maximizes conversion rates',
    ],
    solutions: [
      'Used collaborative filtering with approximate nearest neighbors for fast recommendations',
      'Implemented ISR with stale-while-revalidate for optimal caching',
      'Built a distributed event sourcing system for inventory updates',
      'Conducted 50+ user interviews to optimize the checkout flow',
    ],
    outcomes: [
      'Increased conversion rate by 35%',
      'Reduced cart abandonment by 28%',
      'Average page load time under 80ms',
      'Processing $50M+ in monthly transactions',
    ],
  },
  {
    id: 'pulse-social',
    title: 'Pulse Social',
    description: 'Real-time social platform with end-to-end encryption and decentralized identity.',
    longDescription: `Pulse is a social network built for the privacy-conscious generation. In an era of data breaches and surveillance capitalism, Pulse offers a refreshing alternative: a platform where users own their data, control their privacy, and communicate without fear of interception.

The platform uses end-to-end encryption for all messages, meaning even the Pulse team cannot read user communications. This is achieved through the Signal Protocol, widely regarded as the gold standard for secure messaging.

Decentralized identity is at the core of Pulse. Users control their identity through cryptographic keys stored on their devices, not on Pulse servers. This means users can take their identity - and their social graph - with them if they choose to leave the platform.

The feed algorithm is transparent and user-controllable. Unlike other platforms that use opaque algorithms to maximize engagement, Pulse lets users choose how their feed is sorted - chronologically, by relevance, or by topic clusters.

Content moderation is handled through a community-driven approach. Users can subscribe to different moderation policies, creating a pluralistic environment where different communities can coexist with different standards.`,
    thumbnail: '/projects/pulse/thumbnail.jpg',
    images: ['/projects/pulse/1.jpg'],
    technologies: ['React Native', 'Node.js', 'Signal Protocol', 'IPFS', 'WebRTC', 'Solidity'],
    category: 'web',
    status: 'in-progress',
    featured: false,
    githubUrl: 'https://github.com/johndoe/pulse',
    stats: {
      commits: 2147,
      contributors: 6,
      stars: 1234,
    },
    timeline: {
      started: '2024-09-01',
      duration: '6 months (ongoing)',
    },
    challenges: [
      'Implementing Signal Protocol for group chats with 1000+ members',
      'Building a decentralized identity system that\'s user-friendly',
      'Creating a content moderation system that respects free speech',
      'Ensuring performance with end-to-end encryption',
    ],
    solutions: [
      'Used sender keys for efficient large group encryption',
      'Built a recovery system using social key recovery',
      'Implemented a federated moderation model with user choice',
      'Optimized crypto operations with WebAssembly',
    ],
    outcomes: [
      'Beta launch with 10,000 users',
      'Zero security incidents',
      'Featured in privacy-focused publications',
    ],
  },
  {
    id: 'aurora-cms',
    title: 'Aurora CMS',
    description: 'Visual content management system with real-time collaboration and versioning.',
    longDescription: `Aurora is a CMS that brings the power of visual editing to content management. Built for marketing teams who need to move fast without waiting for developer resources, Aurora enables non-technical users to create beautiful, responsive pages with a drag-and-drop interface.

The visual editor is built on top of a custom rendering engine that provides pixel-perfect previews across all device sizes. Changes are reflected instantly, giving editors immediate feedback on their work.

Real-time collaboration means multiple team members can work on the same page simultaneously. Changes are synced instantly, with clear visual indicators showing who is editing what. Conflict resolution is handled automatically, with a clear history of all changes.

The component library is fully customizable. Teams can create their own components using React, and these become available in the visual editor with configurable properties. This bridges the gap between design systems and content management.

Versioning is built into every aspect of Aurora. Every change is tracked, and users can roll back to any previous version with a single click. This gives teams the confidence to experiment, knowing they can always undo changes.`,
    thumbnail: '/projects/aurora/thumbnail.jpg',
    images: ['/projects/aurora/1.jpg'],
    technologies: ['React', 'TypeScript', 'ProseMirror', 'Yjs', 'PostgreSQL', 'Redis'],
    category: 'web',
    status: 'completed',
    featured: false,
    githubUrl: 'https://github.com/johndoe/aurora',
    liveUrl: 'https://aurora-cms.io',
    stats: {
      commits: 1523,
      contributors: 5,
      stars: 892,
    },
    timeline: {
      started: '2024-01-01',
      completed: '2024-07-01',
      duration: '6 months',
    },
    challenges: [
      'Building a real-time collaborative editor that scales',
      'Creating a visual editor that produces clean, maintainable code',
      'Implementing a versioning system that handles complex page structures',
      'Ensuring accessibility in visually-created content',
    ],
    solutions: [
      'Used CRDTs for conflict-free collaborative editing',
      'Built an AST-based code generator with formatting presets',
      'Implemented a git-like versioning system with branching',
      'Added automated accessibility checks in the editor',
    ],
    outcomes: [
      'Reduced page creation time by 70%',
      'Adopted by 3 enterprise clients',
      '95% user satisfaction rating',
    ],
  },

  // =============================================================================
  // MOBILE PROJECTS
  // =============================================================================
  {
    id: 'stellar-wallet',
    title: 'Stellar Wallet',
    description: 'Secure cryptocurrency wallet with biometric authentication and DeFi integration.',
    longDescription: `Stellar is a cryptocurrency wallet designed for the mainstream user. While most crypto wallets are built by engineers for engineers, Stellar prioritizes user experience and security, making digital asset management accessible to everyone.

Security is paramount in Stellar. Private keys are stored in the device's secure enclave, protected by biometric authentication. Even if the device is compromised, the keys remain secure. Multi-signature support adds an extra layer of protection for high-value accounts.

The wallet supports multiple blockchains, including Ethereum, Bitcoin, Solana, and Polygon. Users can manage all their assets in one place, with a unified interface that abstracts away the complexity of different chains.

DeFi integration allows users to earn yield on their holdings directly from the wallet. Stellar aggregates yields from multiple protocols, showing users the best opportunities while handling the complexity of smart contract interactions.

The transaction history provides rich insights into portfolio performance. Users can see their gains and losses over time, track cost basis, and generate tax reports with a single tap.`,
    thumbnail: '/projects/stellar/thumbnail.jpg',
    images: ['/projects/stellar/1.jpg'],
    technologies: ['React Native', 'TypeScript', 'Ethers.js', 'Web3.js', 'Solidity', 'Firebase'],
    category: 'mobile',
    status: 'completed',
    featured: true,
    githubUrl: 'https://github.com/johndoe/stellar',
    stats: {
      commits: 2341,
      contributors: 4,
      stars: 1567,
    },
    timeline: {
      started: '2023-06-01',
      completed: '2024-02-01',
      duration: '8 months',
    },
    challenges: [
      'Securing private keys while maintaining usability',
      'Supporting multiple blockchains with different architectures',
      'Integrating DeFi protocols with varying interfaces',
      'Creating an intuitive experience for crypto newcomers',
    ],
    solutions: [
      'Used hardware security modules and biometric authentication',
      'Built an abstraction layer that normalizes chain differences',
      'Created a unified DeFi adapter pattern',
      'Conducted extensive user testing with crypto novices',
    ],
    outcomes: [
      '100,000+ downloads in first month',
      '$500M+ in assets under management',
      '4.8 star rating on App Store',
      'Zero security incidents',
    ],
  },
  {
    id: 'voyage-travel',
    title: 'Voyage Travel',
    description: 'AI-powered travel companion with offline maps and real-time translation.',
    longDescription: `Voyage is a travel app that goes beyond booking - it's a companion that stays with you throughout your journey. From planning to return, Voyage provides the tools and information travelers need to have amazing experiences.

The AI trip planner is the heart of Voyage. Users simply input their destination, dates, and preferences, and Voyage generates a complete itinerary. The AI considers factors like opening hours, travel times between locations, and even weather forecasts to create optimal schedules.

Offline functionality is crucial for travelers. Voyage downloads detailed maps, translation packs, and essential information before you leave, ensuring you have access even without connectivity. The maps include points of interest, public transit routes, and walking directions.

Real-time translation uses on-device ML models, meaning your conversations stay private. The app can translate text, voice, and even signs through the camera. Conversation mode allows for natural back-and-forth with locals.

The community features let travelers share tips and discoveries. User-generated content is verified and curated, ensuring the recommendations are trustworthy and up-to-date.`,
    thumbnail: '/projects/voyage/thumbnail.jpg',
    images: ['/projects/voyage/1.jpg'],
    technologies: ['React Native', 'TypeScript', 'TensorFlow Lite', 'Mapbox', 'SQLite'],
    category: 'mobile',
    status: 'completed',
    featured: false,
    liveUrl: 'https://voyage-travel.app',
    stats: {
      commits: 1847,
      contributors: 6,
      downloads: 500000,
    },
    timeline: {
      started: '2023-09-01',
      completed: '2024-05-01',
      duration: '8 months',
    },
    challenges: [
      'Building an AI planner that creates realistic itineraries',
      'Storing comprehensive offline maps within size constraints',
      'Implementing real-time translation without internet',
      'Curating user-generated content for quality',
    ],
    solutions: [
      'Used reinforcement learning trained on millions of itineraries',
      'Implemented vector tile compression and progressive downloading',
      'Deployed quantized ML models optimized for mobile',
      'Built a reputation system with expert verification',
    ],
    outcomes: [
      '500,000+ downloads',
      '4.7 star rating on both platforms',
      'Featured as App of the Day',
      'Users report 40% better trip satisfaction',
    ],
  },

  // =============================================================================
  // AI/ML PROJECTS
  // =============================================================================
  {
    id: 'synapse-nlp',
    title: 'Synapse NLP',
    description: 'Natural language processing platform for document analysis and extraction.',
    longDescription: `Synapse is an enterprise NLP platform that transforms unstructured documents into structured data. From invoices to contracts to medical records, Synapse can extract relevant information with human-level accuracy.

The platform uses a combination of transformer models and traditional NLP techniques to achieve state-of-the-art results. Custom models can be trained on company-specific document types, improving accuracy over time.

The extraction pipeline handles the entire document lifecycle: ingestion, preprocessing, extraction, validation, and export. Documents can be ingested via API, email, or manual upload. The system automatically detects document type and routes to the appropriate extraction model.

Human-in-the-loop validation ensures accuracy. When confidence is low, documents are flagged for human review. Feedback from reviewers is used to continuously improve the models.

The platform integrates with popular business systems including Salesforce, SAP, and custom databases. Extracted data can be pushed to these systems automatically, eliminating manual data entry.`,
    thumbnail: '/projects/synapse/thumbnail.jpg',
    images: ['/projects/synapse/1.jpg'],
    technologies: ['Python', 'PyTorch', 'Transformers', 'FastAPI', 'PostgreSQL', 'Docker'],
    category: 'ai',
    status: 'completed',
    featured: true,
    githubUrl: 'https://github.com/johndoe/synapse',
    stats: {
      commits: 1247,
      contributors: 8,
      stars: 2134,
    },
    timeline: {
      started: '2023-03-01',
      completed: '2023-11-01',
      duration: '8 months',
    },
    challenges: [
      'Achieving high accuracy on domain-specific documents',
      'Processing documents at enterprise scale',
      'Handling handwritten and poorly scanned documents',
      'Integrating with legacy enterprise systems',
    ],
    solutions: [
      'Built a transfer learning pipeline for custom model training',
      'Implemented distributed processing with Kubernetes',
      'Added image enhancement preprocessing for poor quality scans',
      'Created a flexible integration framework with adapters',
    ],
    outcomes: [
      '95% extraction accuracy on standard documents',
      'Processing 1M+ documents daily',
      'Reduced data entry costs by 80% for clients',
      'Featured in Gartner NLP quadrant',
    ],
  },
  {
    id: 'vision-ai',
    title: 'Vision AI',
    description: 'Computer vision platform for quality control and defect detection.',
    longDescription: `Vision AI is a computer vision platform designed for manufacturing quality control. Using state-of-the-art object detection and segmentation models, Vision AI can identify defects in real-time, preventing faulty products from reaching customers.

The platform is designed for factory floors, with edge deployment that processes video streams locally. This ensures low latency and eliminates dependence on internet connectivity. The system can process 30+ frames per second on standard industrial hardware.

Model training is simplified through an intuitive interface. Quality engineers can label defects using a web-based tool, and the platform automatically trains and deploys models. No ML expertise is required.

The analytics dashboard provides insights into defect patterns. Manufacturers can identify trends, correlate defects with production parameters, and continuously improve their processes.

Integration with manufacturing execution systems (MES) enables automated responses to defects. The system can trigger alerts, stop production lines, or adjust parameters based on detected issues.`,
    thumbnail: '/projects/vision/thumbnail.jpg',
    images: ['/projects/vision/1.jpg'],
    technologies: ['Python', 'PyTorch', 'OpenCV', 'TensorRT', 'FastAPI', 'InfluxDB'],
    category: 'ai',
    status: 'completed',
    featured: false,
    stats: {
      commits: 892,
      contributors: 5,
    },
    timeline: {
      started: '2023-07-01',
      completed: '2024-01-01',
      duration: '6 months',
    },
    challenges: [
      'Achieving real-time processing on edge devices',
      'Training accurate models with limited defect examples',
      'Operating reliably in harsh factory environments',
      'Integrating with diverse manufacturing systems',
    ],
    solutions: [
      'Used model quantization and TensorRT optimization',
      'Implemented few-shot learning and synthetic data generation',
      'Designed ruggedized hardware enclosures',
      'Built a modular integration layer with common protocols',
    ],
    outcomes: [
      '99.5% defect detection accuracy',
      'Reduced quality control costs by 70%',
      'Deployed in 12 manufacturing facilities',
      'Prevented $10M+ in defective product shipments',
    ],
  },

  // =============================================================================
  // MORE PROJECTS (abbreviated for space, but maintaining the structure)
  // =============================================================================
  {
    id: 'horizon-dashboard',
    title: 'Horizon Dashboard',
    description: 'Real-time business intelligence dashboard with customizable widgets.',
    longDescription: `Horizon is a business intelligence dashboard that puts the power of data visualization in the hands of business users. With a library of 50+ widget types and a drag-and-drop interface, users can create beautiful, informative dashboards without writing any code.

The platform connects to over 100 data sources, from SQL databases to cloud services to spreadsheets. Data is automatically refreshed, ensuring dashboards always show the latest information.

Custom widgets can be built using a React-based SDK, allowing developers to extend the platform with company-specific visualizations. These widgets can be shared across the organization or kept private.`,
    thumbnail: '/projects/horizon/thumbnail.jpg',
    images: ['/projects/horizon/1.jpg'],
    technologies: ['React', 'D3.js', 'GraphQL', 'PostgreSQL'],
    category: 'web',
    status: 'completed',
    featured: false,
    stats: {
      commits: 1234,
      contributors: 6,
    },
    timeline: {
      started: '2023-04-01',
      completed: '2023-10-01',
      duration: '6 months',
    },
    challenges: ['Supporting 100+ data sources', 'Rendering complex visualizations efficiently'],
    solutions: ['Built a unified query abstraction layer', 'Used canvas for high-performance rendering'],
    outcomes: ['Adopted by 50+ companies', 'Average dashboard load time under 2 seconds'],
  },
  {
    id: 'nexus-chat',
    title: 'Nexus Chat',
    description: 'Enterprise messaging platform with advanced security and compliance features.',
    longDescription: `Nexus is an enterprise messaging platform designed for regulated industries. With end-to-end encryption, compliance archiving, and granular access controls, Nexus enables secure communication in finance, healthcare, and government sectors.

The platform supports direct messages, group chats, and channels. Messages can include rich content including files, code snippets, and embedded apps. Threading keeps conversations organized, even in busy channels.

Compliance features include message retention policies, legal hold, and e-discovery. All messages are archived in a tamper-proof format, meeting the requirements of regulators like SEC and FINRA.`,
    thumbnail: '/projects/nexus/thumbnail.jpg',
    images: ['/projects/nexus/1.jpg'],
    technologies: ['React', 'Node.js', 'PostgreSQL', 'WebSockets'],
    category: 'web',
    status: 'completed',
    featured: false,
    stats: {
      commits: 2147,
      contributors: 10,
    },
    timeline: {
      started: '2022-09-01',
      completed: '2023-06-01',
      duration: '9 months',
    },
    challenges: ['Meeting strict compliance requirements', 'Scaling to millions of concurrent users'],
    solutions: ['Built a WORM-compliant archive system', 'Implemented horizontal scaling with sharding'],
    outcomes: ['SOC 2 Type II certified', 'Deployed at 3 Fortune 500 companies'],
  },
  {
    id: 'prism-video',
    title: 'Prism Video',
    description: 'Browser-based video editor with AI-powered features.',
    longDescription: `Prism is a video editor that runs entirely in the browser, eliminating the need for expensive software and powerful hardware. With AI-powered features like auto-editing, smart cuts, and background removal, Prism makes professional video editing accessible to everyone.

The editor uses WebAssembly to achieve near-native performance for video processing. Complex operations like color grading and effects rendering happen in real-time, even on modest hardware.

The AI features are powered by on-device models, ensuring privacy and eliminating the need for uploads. Auto-editing can generate a complete video from raw footage, complete with transitions, music, and color correction.`,
    thumbnail: '/projects/prism/thumbnail.jpg',
    images: ['/projects/prism/1.jpg'],
    technologies: ['React', 'WebAssembly', 'FFmpeg', 'TensorFlow.js'],
    category: 'web',
    status: 'in-progress',
    featured: false,
    stats: {
      commits: 1567,
      contributors: 4,
    },
    timeline: {
      started: '2024-01-01',
      duration: '12 months (ongoing)',
    },
    challenges: ['Processing video in the browser efficiently', 'Implementing professional-grade features'],
    solutions: ['Used WebAssembly with SIMD optimizations', 'Built a modular effects pipeline'],
    outcomes: ['Beta users report 10x faster editing workflow', 'Featured in creative tech publications'],
  },
  {
    id: 'echo-music',
    title: 'Echo Music',
    description: 'AI-powered music discovery and playlist generation.',
    longDescription: `Echo is a music discovery platform that uses AI to understand your taste and find your next favorite songs. Unlike recommendation systems that rely on collaborative filtering, Echo analyzes the audio itself, finding songs with similar sonic characteristics.

The platform generates personalized playlists based on mood, activity, or time of day. Going for a run? Echo creates an energizing playlist with the perfect BPM. Working late? Echo plays focus-enhancing instrumental tracks.

The AI can also generate original music in any style. Users can describe what they want - "upbeat jazz with saxophone" - and Echo creates a unique track that matches the description.`,
    thumbnail: '/projects/echo/thumbnail.jpg',
    images: ['/projects/echo/1.jpg'],
    technologies: ['Python', 'PyTorch', 'React', 'FastAPI'],
    category: 'web',
    status: 'completed',
    featured: false,
    stats: {
      commits: 892,
      contributors: 3,
    },
    timeline: {
      started: '2023-05-01',
      completed: '2023-12-01',
      duration: '7 months',
    },
    challenges: ['Analyzing audio at scale', 'Generating coherent music with AI'],
    solutions: ['Built a distributed audio processing pipeline', 'Used transformer models for music generation'],
    outcomes: ['1M+ songs analyzed', 'Users discover 5x more new music'],
  },
  {
    id: 'flux-state',
    title: 'Flux State Manager',
    description: 'Lightweight state management library for React applications.',
    longDescription: `Flux is a state management library that brings the power of Redux with the simplicity of React Context. With a minimal API and excellent TypeScript support, Flux makes state management enjoyable.

The library uses a proxy-based approach, eliminating the need for reducers and action creators. State mutations are automatically tracked and optimized, ensuring components only re-render when necessary.

DevTools integration provides time-travel debugging, state inspection, and performance profiling. The devtools work out of the box with zero configuration.`,
    thumbnail: '/projects/flux/thumbnail.jpg',
    images: ['/projects/flux/1.jpg'],
    technologies: ['TypeScript', 'React'],
    category: 'tool',
    status: 'maintenance',
    featured: false,
    githubUrl: 'https://github.com/johndoe/flux',
    stats: {
      commits: 234,
      contributors: 2,
      stars: 3421,
      downloads: 500000,
    },
    timeline: {
      started: '2022-06-01',
      completed: '2022-09-01',
      duration: '3 months',
    },
    challenges: ['Making state updates performant', 'Providing excellent TypeScript inference'],
    solutions: ['Used structural sharing for immutable updates', 'Leveraged TypeScript template literals'],
    outcomes: ['500K+ npm downloads', 'Used by 1000+ projects'],
  },
  {
    id: 'orbit-game',
    title: 'Orbit',
    description: 'Physics-based puzzle game with procedural level generation.',
    longDescription: `Orbit is a mobile puzzle game where players navigate spacecraft through gravitational fields. With beautiful visuals and relaxing gameplay, Orbit has become a favorite among puzzle game enthusiasts.

The game features 200+ hand-crafted levels, plus an infinite mode with procedural generation. The procedural system ensures every level is solvable while maintaining increasing difficulty.

The physics simulation is accurate enough to be educational, teaching players about orbital mechanics through gameplay. Educational institutions have used Orbit to teach physics concepts.`,
    thumbnail: '/projects/orbit/thumbnail.jpg',
    images: ['/projects/orbit/1.jpg'],
    technologies: ['Unity', 'C#'],
    category: 'game',
    status: 'completed',
    featured: false,
    stats: {
      commits: 567,
      contributors: 2,
      downloads: 2000000,
    },
    timeline: {
      started: '2021-09-01',
      completed: '2022-06-01',
      duration: '9 months',
    },
    challenges: ['Creating engaging procedural levels', 'Optimizing physics for mobile'],
    solutions: ['Developed a constraint-based level generator', 'Used simplified physics for distant objects'],
    outcomes: ['2M+ downloads', 'Featured as Game of the Week'],
  },
  {
    id: 'cipher-vault',
    title: 'Cipher Vault',
    description: 'Password manager with zero-knowledge architecture.',
    longDescription: `Cipher is a password manager that puts security first. With a zero-knowledge architecture, end-to-end encryption, and open-source code, Cipher ensures your passwords remain yours alone.

The vault is encrypted with AES-256 before leaving your device. The encryption key is derived from your master password using Argon2, a memory-hard password hashing algorithm. Even if our servers are compromised, your data remains secure.

The autofill system works across all platforms, including iOS and Android. Biometric authentication provides quick access without compromising security.`,
    thumbnail: '/projects/cipher/thumbnail.jpg',
    images: ['/projects/cipher/1.jpg'],
    technologies: ['React Native', 'TypeScript', 'Rust', 'SQLite'],
    category: 'mobile',
    status: 'completed',
    featured: false,
    githubUrl: 'https://github.com/johndoe/cipher',
    stats: {
      commits: 1234,
      contributors: 3,
      stars: 2134,
      downloads: 100000,
    },
    timeline: {
      started: '2022-03-01',
      completed: '2022-11-01',
      duration: '8 months',
    },
    challenges: ['Ensuring true zero-knowledge security', 'Syncing across devices securely'],
    solutions: ['Implemented client-side encryption only', 'Used encrypted conflict-free replicated data types'],
    outcomes: ['100K+ users', 'Audited by security firm', 'Zero vulnerabilities found'],
  },
  {
    id: 'zen-meditation',
    title: 'Zen Meditation',
    description: 'Guided meditation app with biofeedback integration.',
    longDescription: `Zen is a meditation app that goes beyond guided sessions. By integrating with wearable devices, Zen provides real-time biofeedback, helping users understand and improve their practice.

The app tracks heart rate variability, breathing patterns, and movement during meditation. This data is used to provide personalized guidance, adjusting session length and technique based on the user's state.

The content library includes hundreds of guided meditations, from quick 5-minute sessions to deep 60-minute practices. Content is regularly updated with new teachers and techniques.`,
    thumbnail: '/projects/zen/thumbnail.jpg',
    images: ['/projects/zen/1.jpg'],
    technologies: ['React Native', 'HealthKit', 'TensorFlow Lite'],
    category: 'mobile',
    status: 'completed',
    featured: false,
    stats: {
      commits: 892,
      contributors: 4,
      downloads: 500000,
    },
    timeline: {
      started: '2022-07-01',
      completed: '2023-02-01',
      duration: '7 months',
    },
    challenges: ['Integrating with diverse wearable devices', 'Creating accurate stress detection'],
    solutions: ['Built a unified health data abstraction layer', 'Trained models on labeled meditation data'],
    outcomes: ['500K+ downloads', 'Users report 40% stress reduction'],
  },
  {
    id: 'bolt-ci',
    title: 'Bolt CI/CD',
    description: 'Lightning-fast continuous integration platform.',
    longDescription: `Bolt is a CI/CD platform designed for speed. By leveraging intelligent caching, parallel execution, and optimized infrastructure, Bolt reduces build times by up to 80%.

The platform supports any language and framework, with pre-configured templates for popular stacks. Custom workflows can be defined using a simple YAML format.

The caching system is intelligent, automatically detecting dependencies and build artifacts that can be reused. This eliminates redundant work and dramatically speeds up builds.`,
    thumbnail: '/projects/bolt/thumbnail.jpg',
    images: ['/projects/bolt/1.jpg'],
    technologies: ['Go', 'Kubernetes', 'Redis', 'PostgreSQL'],
    category: 'tool',
    status: 'completed',
    featured: false,
    githubUrl: 'https://github.com/johndoe/bolt',
    stats: {
      commits: 1567,
      contributors: 5,
      stars: 3421,
    },
    timeline: {
      started: '2022-01-01',
      completed: '2022-08-01',
      duration: '7 months',
    },
    challenges: ['Achieving sub-minute build times', 'Scaling to thousands of concurrent builds'],
    solutions: ['Implemented aggressive caching with content-addressable storage', 'Used Kubernetes for elastic scaling'],
    outcomes: ['Average build time reduced from 15min to 3min', 'Used by 500+ teams'],
  },
  {
    id: 'nova-search',
    title: 'Nova Search',
    description: 'AI-powered site search with natural language understanding.',
    longDescription: `Nova is a site search solution that understands what users are looking for, not just the keywords they type. Using natural language processing, Nova can handle complex queries and provide relevant results.

The search engine learns from user behavior, improving results based on what people actually click. Synonyms, typos, and related concepts are all handled automatically.

The analytics dashboard provides insights into what users are searching for, helping content teams understand user needs and fill content gaps.`,
    thumbnail: '/projects/nova/thumbnail.jpg',
    images: ['/projects/nova/1.jpg'],
    technologies: ['Python', 'Elasticsearch', 'Transformers', 'FastAPI'],
    category: 'tool',
    status: 'completed',
    featured: false,
    stats: {
      commits: 678,
      contributors: 3,
    },
    timeline: {
      started: '2023-02-01',
      completed: '2023-07-01',
      duration: '5 months',
    },
    challenges: ['Understanding natural language queries', 'Providing instant search results'],
    solutions: ['Used BERT for query understanding', 'Implemented predictive search with edge caching'],
    outcomes: ['Search accuracy improved by 60%', 'Used by 200+ websites'],
  },
  {
    id: 'apex-forms',
    title: 'Apex Forms',
    description: 'Form builder with conditional logic and advanced validation.',
    longDescription: `Apex is a form builder that handles complex use cases with ease. From simple contact forms to multi-step applications with conditional logic, Apex provides the flexibility businesses need.

The drag-and-drop interface makes form creation intuitive, while the advanced features satisfy power users. Conditional logic can show or hide fields based on responses, creating dynamic forms that adapt to user input.

Validation rules can be simple (required fields) or complex (custom regex, cross-field validation). Error messages are customizable and accessible.`,
    thumbnail: '/projects/apex/thumbnail.jpg',
    images: ['/projects/apex/1.jpg'],
    technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
    category: 'tool',
    status: 'completed',
    featured: false,
    stats: {
      commits: 892,
      contributors: 4,
    },
    timeline: {
      started: '2022-05-01',
      completed: '2022-11-01',
      duration: '6 months',
    },
    challenges: ['Making complex logic accessible', 'Ensuring form accessibility'],
    solutions: ['Created a visual logic builder', 'Implemented WCAG 2.1 AA compliant components'],
    outcomes: ['10M+ forms created', '99.9% uptime'],
  },
  {
    id: 'drift-browser',
    title: 'Drift Browser',
    description: 'Privacy-focused browser with built-in ad blocking and VPN.',
    longDescription: `Drift is a web browser designed for the privacy-conscious. With built-in ad blocking, tracker protection, and an optional VPN, Drift keeps your browsing private without requiring extensions.

The browser is built on Chromium, ensuring compatibility with modern websites while stripping out Google integration. The UI is clean and minimal, putting content first.

The VPN feature encrypts all traffic and routes it through privacy-friendly jurisdictions. No logs are kept, ensuring true anonymity.`,
    thumbnail: '/projects/drift/thumbnail.jpg',
    images: ['/projects/drift/1.jpg'],
    technologies: ['C++', 'Chromium', 'WireGuard'],
    category: 'desktop',
    status: 'in-progress',
    featured: false,
    stats: {
      commits: 3421,
      contributors: 8,
    },
    timeline: {
      started: '2023-08-01',
      duration: '18 months (ongoing)',
    },
    challenges: ['Maintaining Chromium compatibility', 'Building a reliable VPN infrastructure'],
    solutions: ['Forked Chromium with privacy patches', 'Deployed global VPN infrastructure'],
    outcomes: ['Beta with 50K users', 'Featured in privacy publications'],
  },
  {
    id: 'loom-weaver',
    title: 'Loom Weaver',
    description: 'Visual workflow automation platform.',
    longDescription: `Loom is a workflow automation tool that connects apps and automates tasks without coding. With a visual interface and hundreds of integrations, Loom makes automation accessible to everyone.

The workflow builder uses a node-based interface inspired by visual programming tools. Users can drag nodes onto a canvas and connect them to create complex automations.

The platform includes AI-powered suggestions that recommend automations based on usage patterns. If you frequently perform a sequence of actions, Loom will suggest automating it.`,
    thumbnail: '/projects/loom/thumbnail.jpg',
    images: ['/projects/loom/1.jpg'],
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Bull Queue'],
    category: 'web',
    status: 'completed',
    featured: false,
    stats: {
      commits: 1234,
      contributors: 6,
    },
    timeline: {
      started: '2022-10-01',
      completed: '2023-05-01',
      duration: '7 months',
    },
    challenges: ['Supporting 200+ integrations', 'Ensuring reliable workflow execution'],
    solutions: ['Built a unified integration SDK', 'Implemented retry logic and dead letter queues'],
    outcomes: ['1M+ workflows created', '500+ integrations available'],
  },
  {
    id: 'spark-docs',
    title: 'Spark Docs',
    description: 'Documentation platform with AI-powered search and suggestions.',
    longDescription: `Spark is a documentation platform that makes creating and finding information effortless. With AI-powered writing assistance and intelligent search, teams can maintain better documentation with less effort.

The editor provides real-time suggestions for improving clarity, fixing grammar, and adding cross-references. The AI can even generate documentation from code comments.

The search understands natural language queries, finding relevant content even when keywords don't match exactly. Related content is automatically suggested based on what users are reading.`,
    thumbnail: '/projects/spark/thumbnail.jpg',
    images: ['/projects/spark/1.jpg'],
    technologies: ['React', 'TypeScript', 'Elasticsearch', 'OpenAI'],
    category: 'tool',
    status: 'completed',
    featured: false,
    stats: {
      commits: 567,
      contributors: 3,
    },
    timeline: {
      started: '2023-04-01',
      completed: '2023-09-01',
      duration: '5 months',
    },
    challenges: ['Making documentation discoverable', 'Encouraging documentation creation'],
    solutions: ['Built semantic search with embeddings', 'Added AI writing assistance'],
    outcomes: ['Used by 300+ teams', 'Documentation coverage improved by 50%'],
  },
  {
    id: 'tide-editor',
    title: 'Tide Editor',
    description: 'Lightweight code editor with AI-powered features.',
    longDescription: `Tide is a code editor that combines the speed of Sublime Text with the intelligence of modern IDEs. Built on a custom rendering engine, Tide provides a snappy editing experience even on large files.

The AI features include intelligent code completion, automatic refactoring suggestions, and natural language code search. The AI understands context, providing relevant suggestions based on the surrounding code.

The extension system allows developers to customize every aspect of the editor. Extensions can add new languages, themes, and functionality.`,
    thumbnail: '/projects/tide/thumbnail.jpg',
    images: ['/projects/tide/1.jpg'],
    technologies: ['TypeScript', 'Rust', 'Electron'],
    category: 'desktop',
    status: 'in-progress',
    featured: false,
    githubUrl: 'https://github.com/johndoe/tide',
    stats: {
      commits: 2134,
      contributors: 5,
      stars: 4521,
    },
    timeline: {
      started: '2023-06-01',
      duration: '12 months (ongoing)',
    },
    challenges: ['Achieving fast performance on large files', 'Building accurate code intelligence'],
    solutions: ['Built a custom text buffer with piece table', 'Used tree-sitter for parsing'],
    outcomes: ['Beta with 20K users', 'Opens 100MB files in under 1 second'],
  },
  {
    id: 'rift-gaming',
    title: 'Rift Gaming',
    description: 'Cloud gaming platform with ultra-low latency streaming.',
    longDescription: `Rift is a cloud gaming platform that lets users play AAA games on any device. By leveraging edge computing and advanced video compression, Rift provides a gaming experience indistinguishable from local play.

The platform supports all major game stores, allowing users to play games they already own. No additional purchases are required.

The streaming technology uses custom codecs optimized for gaming, achieving latencies under 20ms. This makes even fast-paced competitive games playable.`,
    thumbnail: '/projects/rift/thumbnail.jpg',
    images: ['/projects/rift/1.jpg'],
    technologies: ['C++', 'WebRTC', 'Vulkan', 'Kubernetes'],
    category: 'web',
    status: 'in-progress',
    featured: false,
    stats: {
      commits: 2890,
      contributors: 12,
    },
    timeline: {
      started: '2023-01-01',
      duration: '18 months (ongoing)',
    },
    challenges: ['Achieving sub-20ms latency', 'Supporting thousands of concurrent streams'],
    solutions: ['Deployed edge servers in 50+ locations', 'Used hardware encoding on GPUs'],
    outcomes: ['Beta with 100K users', 'Average latency 16ms'],
  },
  {
    id: 'sage-assistant',
    title: 'Sage Assistant',
    description: 'AI personal assistant with local processing.',
    longDescription: `Sage is a personal assistant that respects your privacy. Unlike cloud-based assistants, Sage processes everything locally on your device. Your conversations never leave your computer.

Despite running locally, Sage is capable. It can answer questions, set reminders, control smart home devices, and even help with coding. The local LLM is fine-tuned for assistant tasks.

The assistant integrates with your existing tools, accessing calendars, emails, and documents with your permission. This context allows Sage to provide genuinely helpful assistance.`,
    thumbnail: '/projects/sage/thumbnail.jpg',
    images: ['/projects/sage/1.jpg'],
    technologies: ['Python', 'PyTorch', 'Tauri', 'Rust'],
    category: 'desktop',
    status: 'in-progress',
    featured: false,
    githubUrl: 'https://github.com/johndoe/sage',
    stats: {
      commits: 1234,
      contributors: 4,
      stars: 3421,
    },
    timeline: {
      started: '2023-09-01',
      duration: '12 months (ongoing)',
    },
    challenges: ['Running LLMs efficiently on consumer hardware', 'Maintaining privacy while being helpful'],
    solutions: ['Used model quantization and pruning', 'Implemented federated learning for improvements'],
    outcomes: ['Alpha with 10K users', 'Runs on devices with 8GB RAM'],
  },
  {
    id: 'haze-weather',
    title: 'Haze Weather',
    description: 'Beautiful weather app with hyperlocal forecasts.',
    longDescription: `Haze is a weather app that makes checking the forecast a delightful experience. With beautiful visualizations and hyperlocal data, Haze provides the most accurate weather information available.

The app uses data from multiple sources, combining them with proprietary algorithms to provide forecasts accurate to the block level. Minute-by-minute precipitation predictions help users plan their day.

The visual design adapts to current conditions, with animations that reflect the weather outside. From gentle rain drops to dramatic lightning, Haze brings weather to life.`,
    thumbnail: '/projects/haze/thumbnail.jpg',
    images: ['/projects/haze/1.jpg'],
    technologies: ['Swift', 'SwiftUI', 'CoreML'],
    category: 'mobile',
    status: 'completed',
    featured: false,
    stats: {
      commits: 456,
      contributors: 2,
      downloads: 1000000,
    },
    timeline: {
      started: '2022-04-01',
      completed: '2022-09-01',
      duration: '5 months',
    },
    challenges: ['Creating accurate hyperlocal forecasts', 'Making weather data beautiful'],
    solutions: ['Combined multiple data sources with ML', 'Designed adaptive weather animations'],
    outcomes: ['1M+ downloads', 'Featured as App of the Day'],
  },
  {
    id: 'muse-creative',
    title: 'Muse Creative',
    description: 'AI-powered creative tools for designers and artists.',
    longDescription: `Muse is a suite of AI-powered creative tools that augment human creativity. From generating variations of designs to removing backgrounds from images, Muse automates tedious tasks so creators can focus on what matters.

The tools are designed to integrate seamlessly into existing workflows. Plugins for Figma, Photoshop, and Sketch bring Muse's power directly into the tools designers already use.

All AI models are trained on licensed data, ensuring that creators can use the output commercially without legal concerns.`,
    thumbnail: '/projects/muse/thumbnail.jpg',
    images: ['/projects/muse/1.jpg'],
    technologies: ['Python', 'PyTorch', 'React', 'Figma API'],
    category: 'tool',
    status: 'completed',
    featured: false,
    stats: {
      commits: 1234,
      contributors: 6,
    },
    timeline: {
      started: '2022-08-01',
      completed: '2023-03-01',
      duration: '7 months',
    },
    challenges: ['Creating AI that augments rather than replaces creativity', 'Integrating with diverse design tools'],
    solutions: ['Designed AI as assistive tools with human control', 'Built a unified plugin architecture'],
    outcomes: ['Used by 50K designers', 'Saved estimated 1M hours of work'],
  },
  {
    id: 'flare-notifications',
    title: 'Flare Notifications',
    description: 'Cross-platform push notification service.',
    longDescription: `Flare is a notification service that makes sending push notifications simple. With support for iOS, Android, and web, Flare provides a unified API for all platforms.

The service handles the complexity of different push notification systems, providing a simple interface that works everywhere. Delivery tracking and analytics help teams understand notification performance.

Advanced features include segmentation, A/B testing, and personalization. Notifications can be targeted based on user behavior, location, and preferences.`,
    thumbnail: '/projects/flare/thumbnail.jpg',
    images: ['/projects/flare/1.jpg'],
    technologies: ['Node.js', 'Redis', 'PostgreSQL', 'Firebase'],
    category: 'tool',
    status: 'completed',
    featured: false,
    stats: {
      commits: 678,
      contributors: 3,
    },
    timeline: {
      started: '2022-06-01',
      completed: '2022-11-01',
      duration: '5 months',
    },
    challenges: ['Supporting multiple notification platforms', 'Ensuring reliable delivery'],
    solutions: ['Built a unified notification abstraction', 'Implemented retry with exponential backoff'],
    outcomes: ['Sending 100M+ notifications daily', '99.99% delivery rate'],
  },
  {
    id: 'quill-notes',
    title: 'Quill Notes',
    description: 'Collaborative note-taking with end-to-end encryption.',
    longDescription: `Quill is a note-taking app designed for teams that value privacy. With end-to-end encryption, real-time collaboration, and powerful organization features, Quill helps teams capture and share knowledge securely.

Notes are organized in workspaces, with flexible permissions that control who can view and edit. Rich text editing supports embedded media, code blocks, and mathematical formulas.

The search feature understands natural language, finding relevant notes even when exact keywords aren't used. Related notes are automatically suggested based on content similarity.`,
    thumbnail: '/projects/quill/thumbnail.jpg',
    images: ['/projects/quill/1.jpg'],
    technologies: ['React', 'TypeScript', 'Yjs', 'SQLite'],
    category: 'web',
    status: 'completed',
    featured: false,
    githubUrl: 'https://github.com/johndoe/quill',
    stats: {
      commits: 892,
      contributors: 4,
      stars: 1234,
    },
    timeline: {
      started: '2022-09-01',
      completed: '2023-02-01',
      duration: '5 months',
    },
    challenges: ['Enabling real-time collaboration with encryption', 'Making search work across encrypted content'],
    solutions: ['Used CRDTs with encrypted operations', 'Built an encrypted search index'],
    outcomes: ['10K+ teams using Quill', 'Zero security incidents'],
  },
  {
    id: 'echo-podcast',
    title: 'Echo Podcast',
    description: 'Podcast player with AI-generated transcripts and summaries.',
    longDescription: `Echo is a podcast app that makes discovering and consuming podcasts easier. With AI-generated transcripts, smart summaries, and personalized recommendations, Echo helps users get more from their listening time.

The transcript feature uses speech-to-text AI to generate accurate transcripts for every episode. Users can search within episodes, jump to specific topics, and even read along while listening.

Smart summaries provide quick overviews of episode content, helping users decide what to listen to. The AI identifies key topics and quotes, presenting them in an easy-to-scan format.`,
    thumbnail: '/projects/echo-podcast/thumbnail.jpg',
    images: ['/projects/echo-podcast/1.jpg'],
    technologies: ['React Native', 'Python', 'Whisper', 'FastAPI'],
    category: 'mobile',
    status: 'completed',
    featured: false,
    stats: {
      commits: 567,
      contributors: 3,
      downloads: 200000,
    },
    timeline: {
      started: '2023-01-01',
      completed: '2023-06-01',
      duration: '5 months',
    },
    challenges: ['Generating accurate transcripts at scale', 'Creating useful summaries automatically'],
    solutions: ['Used Whisper with custom fine-tuning', 'Built an extractive summarization pipeline'],
    outcomes: ['200K+ downloads', 'Users listen to 30% more podcasts'],
  },
  {
    id: 'pivot-analytics',
    title: 'Pivot Analytics',
    description: 'Product analytics with privacy-first tracking.',
    longDescription: `Pivot is a product analytics platform that respects user privacy. With cookieless tracking, differential privacy, and GDPR compliance by design, Pivot helps teams understand their users without compromising privacy.

The tracking system uses anonymous identifiers and aggregates data to prevent individual identification. Differential privacy techniques add mathematical guarantees that prevent re-identification.

The analytics dashboard provides insights into user behavior, funnel analysis, and retention. Custom events can be tracked with a simple API, and SQL access allows for advanced analysis.`,
    thumbnail: '/projects/pivot/thumbnail.jpg',
    images: ['/projects/pivot/1.jpg'],
    technologies: ['Node.js', 'ClickHouse', 'React', 'Differential Privacy'],
    category: 'tool',
    status: 'completed',
    featured: false,
    stats: {
      commits: 1234,
      contributors: 5,
    },
    timeline: {
      started: '2022-11-01',
      completed: '2023-05-01',
      duration: '6 months',
    },
    challenges: ['Providing useful analytics without tracking individuals', 'Ensuring mathematical privacy guarantees'],
    solutions: ['Implemented differential privacy algorithms', 'Used aggregation and k-anonymity'],
    outcomes: ['GDPR compliant without consent banners', 'Used by 200+ privacy-conscious companies'],
  },
  {
    id: 'vertex-3d',
    title: 'Vertex 3D',
    description: 'Browser-based 3D modeling and rendering tool.',
    longDescription: `Vertex is a 3D modeling tool that runs entirely in the browser. With professional-grade features and real-time collaboration, Vertex makes 3D design accessible to everyone.

The modeling tools include extrusion, sculpting, and boolean operations. Materials can be created with a node-based editor, and lighting can be adjusted in real-time.

Rendering uses WebGPU for hardware-accelerated ray tracing, producing photorealistic images without leaving the browser. Render farms in the cloud can be used for complex scenes.`,
    thumbnail: '/projects/vertex/thumbnail.jpg',
    images: ['/projects/vertex/1.jpg'],
    technologies: ['TypeScript', 'WebGPU', 'Three.js', 'Wasm'],
    category: 'web',
    status: 'in-progress',
    featured: false,
    stats: {
      commits: 2134,
      contributors: 6,
    },
    timeline: {
      started: '2023-04-01',
      duration: '18 months (ongoing)',
    },
    challenges: ['Achieving professional performance in the browser', 'Implementing complex 3D operations'],
    solutions: ['Used WebGPU for hardware acceleration', 'Built operations on top of CGAL'],
    outcomes: ['Beta with 5K users', 'Renders complex scenes in real-time'],
  },
  {
    id: 'chord-music',
    title: 'Chord Music',
    description: 'Collaborative music production in the browser.',
    longDescription: `Chord is a digital audio workstation that runs in the browser, enabling musicians to collaborate in real-time from anywhere. With virtual instruments, effects, and a powerful sequencer, Chord provides everything needed to create professional music.

The real-time collaboration feature allows multiple musicians to work on the same project simultaneously. Changes are synced instantly, and conflicts are resolved automatically.

The instrument library includes synthesizers, samplers, and drum machines. Third-party VST plugins can be loaded through a native bridge, expanding the sonic possibilities.`,
    thumbnail: '/projects/chord/thumbnail.jpg',
    images: ['/projects/chord/1.jpg'],
    technologies: ['React', 'Web Audio API', 'WebAssembly', 'Socket.io'],
    category: 'web',
    status: 'in-progress',
    featured: false,
    stats: {
      commits: 1567,
      contributors: 5,
    },
    timeline: {
      started: '2023-02-01',
      duration: '15 months (ongoing)',
    },
    challenges: ['Achieving low-latency audio in the browser', 'Synchronizing audio across collaborators'],
    solutions: ['Used AudioWorklet for low-latency processing', 'Implemented clock synchronization algorithm'],
    outcomes: ['Beta with 3K musicians', 'Latency under 10ms'],
  },
  {
    id: 'wisp-cloud',
    title: 'Wisp Cloud',
    description: 'Serverless platform with edge deployment.',
    longDescription: `Wisp is a serverless platform that makes deploying applications simple. With automatic scaling, edge deployment, and a generous free tier, Wisp is the perfect platform for applications of any size.

Functions can be deployed from Git or written directly in the browser. The platform supports multiple languages and frameworks, with build processes handled automatically.

Edge deployment ensures low latency for users worldwide. Functions are deployed to 100+ locations, with requests routed to the nearest edge.`,
    thumbnail: '/projects/wisp/thumbnail.jpg',
    images: ['/projects/wisp/1.jpg'],
    technologies: ['Go', 'Kubernetes', 'V8', 'Redis'],
    category: 'tool',
    status: 'completed',
    featured: false,
    stats: {
      commits: 2341,
      contributors: 8,
    },
    timeline: {
      started: '2022-07-01',
      completed: '2023-02-01',
      duration: '7 months',
    },
    challenges: ['Achieving fast cold starts', 'Deploying to 100+ edge locations'],
    solutions: ['Used V8 isolates for sub-10ms cold starts', 'Built a global deployment pipeline'],
    outcomes: ['100K+ functions deployed', 'Average latency 25ms globally'],
  },
  {
    id: 'kinetic-fitness',
    title: 'Kinetic Fitness',
    description: 'AI-powered personal trainer with computer vision.',
    longDescription: `Kinetic is a fitness app that uses computer vision to provide real-time feedback on exercise form. Like having a personal trainer in your pocket, Kinetic helps users exercise safely and effectively.

The app uses the device camera to track body position during exercises. AI models analyze form and provide feedback on posture, range of motion, and tempo.

Workout plans are personalized based on fitness goals, available equipment, and past performance. The AI adjusts difficulty and exercises based on progress.`,
    thumbnail: '/projects/kinetic/thumbnail.jpg',
    images: ['/projects/kinetic/1.jpg'],
    technologies: ['React Native', 'TensorFlow Lite', 'PoseNet'],
    category: 'mobile',
    status: 'completed',
    featured: false,
    stats: {
      commits: 892,
      contributors: 4,
      downloads: 300000,
    },
    timeline: {
      started: '2022-10-01',
      completed: '2023-04-01',
      duration: '6 months',
    },
    challenges: ['Running pose estimation on mobile devices', 'Providing accurate form feedback'],
    solutions: ['Used quantized models optimized for mobile', 'Trained models on expert-annotated form data'],
    outcomes: ['300K+ downloads', 'Users report 50% better workout results'],
  },
  {
    id: 'haven-security',
    title: 'Haven Security',
    description: 'Home security system with AI-powered threat detection.',
    longDescription: `Haven is a home security system that uses AI to distinguish between real threats and false alarms. By analyzing video feeds in real-time, Haven can identify intruders while ignoring pets, shadows, and other benign triggers.

The system includes cameras, door sensors, and a central hub. All components communicate wirelessly and continue functioning during power outages thanks to battery backup.

Privacy is built into the design. Video is processed locally, with only alerts and thumbnails sent to the cloud. Users can opt for complete local storage with no cloud dependency.`,
    thumbnail: '/projects/haven/thumbnail.jpg',
    images: ['/projects/haven/1.jpg'],
    technologies: ['Python', 'TensorFlow', 'Raspberry Pi', 'Flutter'],
    category: 'mobile',
    status: 'completed',
    featured: false,
    stats: {
      commits: 1234,
      contributors: 6,
    },
    timeline: {
      started: '2022-08-01',
      completed: '2023-03-01',
      duration: '7 months',
    },
    challenges: ['Accurate threat detection with minimal false positives', 'Ensuring privacy while providing security'],
    solutions: ['Used federated learning to improve models', 'Implemented edge processing for privacy'],
    outcomes: ['99.5% accuracy in threat detection', 'False positive rate under 0.1%'],
  },
  {
    id: 'atlas-maps',
    title: 'Atlas Maps',
    description: 'Offline maps with augmented reality navigation.',
    longDescription: `Atlas is a mapping app designed for travelers and outdoor enthusiasts. With detailed offline maps and AR navigation, Atlas helps users explore anywhere, even without internet connectivity.

The offline maps include topographic data, trail information, and points of interest. Maps can be downloaded for entire countries, ensuring coverage even in remote areas.

AR navigation overlays directions on the camera view, making it easy to follow routes in unfamiliar environments. The feature works offline using downloaded map data.`,
    thumbnail: '/projects/atlas/thumbnail.jpg',
    images: ['/projects/atlas/1.jpg'],
    technologies: ['Swift', 'ARKit', 'Mapbox', 'SQLite'],
    category: 'mobile',
    status: 'completed',
    featured: false,
    stats: {
      commits: 678,
      contributors: 3,
      downloads: 150000,
    },
    timeline: {
      started: '2022-11-01',
      completed: '2023-05-01',
      duration: '6 months',
    },
    challenges: ['Storing detailed maps within size constraints', 'Creating accurate AR overlays'],
    solutions: ['Used vector tiles with aggressive compression', 'Implemented SLAM for accurate positioning'],
    outcomes: ['150K+ downloads', 'Featured in outdoor magazines'],
  },
  {
    id: 'pulse-health',
    title: 'Pulse Health',
    description: 'Telemedicine platform with AI symptom checker.',
    longDescription: `Pulse is a telemedicine platform that connects patients with healthcare providers. With an AI symptom checker, video consultations, and electronic prescriptions, Pulse makes healthcare more accessible.

The AI symptom checker uses natural language processing to understand patient symptoms and suggest possible conditions. It's not a replacement for professional diagnosis but helps patients understand when to seek care.

Video consultations are encrypted end-to-end, ensuring patient privacy. Providers can share screens, review images, and prescribe medications directly through the platform.`,
    thumbnail: '/projects/pulse-health/thumbnail.jpg',
    images: ['/projects/pulse-health/1.jpg'],
    technologies: ['React', 'WebRTC', 'Python', 'HIPAA Compliance'],
    category: 'web',
    status: 'completed',
    featured: false,
    stats: {
      commits: 1567,
      contributors: 8,
    },
    timeline: {
      started: '2022-09-01',
      completed: '2023-04-01',
      duration: '7 months',
    },
    challenges: ['Ensuring HIPAA compliance', 'Creating an accurate symptom checker'],
    solutions: ['Implemented end-to-end encryption and audit logs', 'Trained models on medical literature'],
    outcomes: ['HIPAA compliant', 'Used by 50 healthcare providers'],
  },
  {
    id: 'radix-calculator',
    title: 'Radix Calculator',
    description: 'Scientific calculator with symbolic computation.',
    longDescription: `Radix is a scientific calculator that goes beyond numbers to handle symbolic mathematics. From basic arithmetic to calculus and linear algebra, Radix provides the tools students and professionals need.

The symbolic engine can simplify expressions, solve equations, and compute derivatives and integrals. Step-by-step solutions show the work, making it a valuable learning tool.

The interface adapts to the complexity of the problem. Simple calculations use a standard calculator layout, while advanced features are accessible through a menu system.`,
    thumbnail: '/projects/radix/thumbnail.jpg',
    images: ['/projects/radix/1.jpg'],
    technologies: ['TypeScript', 'WebAssembly', 'Math.js'],
    category: 'web',
    status: 'completed',
    featured: false,
    githubUrl: 'https://github.com/johndoe/radix',
    stats: {
      commits: 456,
      contributors: 2,
      stars: 892,
    },
    timeline: {
      started: '2022-05-01',
      completed: '2022-09-01',
      duration: '4 months',
    },
    challenges: ['Implementing symbolic computation in the browser', 'Making advanced math accessible'],
    solutions: ['Used WebAssembly for performance-critical operations', 'Designed an adaptive interface'],
    outcomes: ['Used by 100K students', 'Featured in education publications'],
  },
  {
    id: 'sentry-monitor',
    title: 'Sentry Monitor',
    description: 'Uptime monitoring with intelligent alerting.',
    longDescription: `Sentry is an uptime monitoring service that keeps websites and services running. With checks from multiple locations, intelligent alerting, and detailed reporting, Sentry provides peace of mind for operations teams.

The monitoring system performs checks from 50+ locations worldwide, detecting regional outages that might be missed by single-location monitoring. Checks can be HTTP, TCP, or custom scripts.

Alerting uses machine learning to reduce noise. Instead of alerting on every blip, Sentry learns normal patterns and only alerts on genuine issues. Escalation policies ensure the right people are notified.`,
    thumbnail: '/projects/sentry/thumbnail.jpg',
    images: ['/projects/sentry/1.jpg'],
    technologies: ['Go', 'PostgreSQL', 'Redis', 'React'],
    category: 'tool',
    status: 'completed',
    featured: false,
    stats: {
      commits: 892,
      contributors: 4,
    },
    timeline: {
      started: '2022-06-01',
      completed: '2022-11-01',
      duration: '5 months',
    },
    challenges: ['Monitoring millions of endpoints reliably', 'Reducing alert fatigue'],
    solutions: ['Built a distributed monitoring network', 'Used ML to filter false positives'],
    outcomes: ['Monitoring 10M+ endpoints', 'False positive rate under 1%'],
  },
  {
    id: 'lens-ocr',
    title: 'Lens OCR',
    description: 'Document scanning with AI-powered text recognition.',
    longDescription: `Lens is a document scanning app that turns your phone into a powerful OCR tool. With automatic document detection, perspective correction, and accurate text recognition, Lens makes digitizing documents effortless.

The AI can recognize text in 100+ languages, including complex scripts like Arabic and Chinese. Handwritten text recognition is also supported, with accuracy improving through machine learning.

Documents can be exported as PDF, Word, or plain text. The app also supports automatic translation, making it useful for working with foreign language documents.`,
    thumbnail: '/projects/lens/thumbnail.jpg',
    images: ['/projects/lens/1.jpg'],
    technologies: ['Swift', 'CoreML', 'Vision', 'Tesseract'],
    category: 'mobile',
    status: 'completed',
    featured: false,
    stats: {
      commits: 567,
      contributors: 3,
      downloads: 800000,
    },
    timeline: {
      started: '2022-08-01',
      completed: '2023-01-01',
      duration: '5 months',
    },
    challenges: ['Achieving accurate OCR on mobile devices', 'Supporting 100+ languages'],
    solutions: ['Used on-device ML with cloud fallback', 'Trained custom models for each language'],
    outcomes: ['800K+ downloads', '99% accuracy on printed text'],
  },
  {
    id: 'cascade-email',
    title: 'Cascade Email',
    description: 'Email client with AI-powered organization and summaries.',
    longDescription: `Cascade is an email client that uses AI to tame the inbox. With automatic categorization, smart summaries, and intelligent prioritization, Cascade helps users focus on what matters.

The AI categorizes emails into bundles like Updates, Promotions, and Social, keeping the inbox organized. Smart summaries provide one-line overviews of long emails, saving reading time.

The priority inbox uses machine learning to surface important emails. The system learns from user behavior, improving its predictions over time.`,
    thumbnail: '/projects/cascade/thumbnail.jpg',
    images: ['/projects/cascade/1.jpg'],
    technologies: ['React', 'TypeScript', 'Python', 'NLP'],
    category: 'web',
    status: 'in-progress',
    featured: false,
    stats: {
      commits: 1234,
      contributors: 5,
    },
    timeline: {
      started: '2023-03-01',
      duration: '10 months (ongoing)',
    },
    challenges: ['Accurately categorizing diverse emails', 'Summarizing while preserving intent'],
    solutions: ['Used fine-tuned BERT for classification', 'Implemented extractive summarization'],
    outcomes: ['Beta with 5K users', 'Users save 1 hour daily on email'],
  },
  {
    id: 'nebula-chatbot',
    title: 'Nebula Chatbot',
    description: 'Customer service AI with natural conversation flow.',
    longDescription: `Nebula is a customer service chatbot that provides natural, helpful conversations. Unlike rigid chatbots that follow scripts, Nebula understands context and can handle complex, multi-turn interactions.

The AI is trained on customer service conversations, learning to empathize with customers and provide effective solutions. When the AI can't help, it seamlessly transfers to a human agent with full context.

The platform includes analytics that help businesses understand customer needs. Common issues are identified, helping teams prioritize improvements.`,
    thumbnail: '/projects/nebula-chat/thumbnail.jpg',
    images: ['/projects/nebula-chat/1.jpg'],
    technologies: ['Python', 'Transformers', 'FastAPI', 'React'],
    category: 'ai',
    status: 'completed',
    featured: false,
    stats: {
      commits: 678,
      contributors: 4,
    },
    timeline: {
      started: '2022-10-01',
      completed: '2023-03-01',
      duration: '5 months',
    },
    challenges: ['Creating natural conversation flow', 'Handling domain-specific knowledge'],
    solutions: ['Used large language models with fine-tuning', 'Implemented RAG for knowledge access'],
    outcomes: ['Resolving 80% of inquiries without human help', 'Customer satisfaction 4.5/5'],
  },
  {
    id: 'prism-code',
    title: 'Prism Code Review',
    description: 'AI-assisted code review with security scanning.',
    longDescription: `Prism is a code review tool that uses AI to catch issues before they reach production. From security vulnerabilities to performance anti-patterns, Prism helps teams maintain code quality.

The AI reviewer has been trained on millions of code reviews, learning to identify common issues and suggest improvements. It doesn't replace human review but augments it, catching issues that might be missed.

Security scanning uses static analysis to find vulnerabilities in dependencies and custom code. The database of vulnerabilities is updated daily, ensuring protection against the latest threats.`,
    thumbnail: '/projects/prism-code/thumbnail.jpg',
    images: ['/projects/prism-code/1.jpg'],
    technologies: ['Python', 'Tree-sitter', 'CodeQL', 'React'],
    category: 'tool',
    status: 'completed',
    featured: false,
    githubUrl: 'https://github.com/johndoe/prism',
    stats: {
      commits: 892,
      contributors: 5,
      stars: 1234,
    },
    timeline: {
      started: '2022-11-01',
      completed: '2023-05-01',
      duration: '6 months',
    },
    challenges: ['Accurately identifying code issues', 'Minimizing false positives'],
    solutions: ['Used ensemble of static analysis and ML', 'Implemented confidence scoring'],
    outcomes: ['Catching 90% of security issues', 'False positive rate under 5%'],
  },
  {
    id: 'flux-state-v2',
    title: 'Flux State v2',
    description: 'Next-generation state management for React applications.',
    longDescription: `Flux v2 is a complete rewrite of the popular state management library. With improved performance, better TypeScript support, and new features like time-travel debugging, v2 takes state management to the next level.

The core has been reimplemented using signals, providing fine-grained reactivity that only updates components when necessary. This results in significant performance improvements, especially in large applications.

The devtools have been completely redesigned, with a new time-travel interface that makes debugging complex state changes easier. State snapshots can be saved and compared, helping identify when issues were introduced.`,
    thumbnail: '/projects/flux-v2/thumbnail.jpg',
    images: ['/projects/flux-v2/1.jpg'],
    technologies: ['TypeScript', 'React', 'Signals'],
    category: 'tool',
    status: 'in-progress',
    featured: false,
    githubUrl: 'https://github.com/johndoe/flux-v2',
    stats: {
      commits: 456,
      contributors: 3,
      stars: 2134,
    },
    timeline: {
      started: '2023-07-01',
      duration: '6 months (ongoing)',
    },
    challenges: ['Improving performance without breaking changes', 'Making devtools more useful'],
    solutions: ['Used signals for fine-grained reactivity', 'Built state comparison and diffing'],
    outcomes: ['50% performance improvement', 'Beta adoption by 100 projects'],
  },
  {
    id: 'zenith-v2',
    title: 'Zenith E-Commerce v2',
    description: 'Major upgrade with AR product preview and voice shopping.',
    longDescription: `Zenith v2 is a major upgrade that brings cutting-edge features to the e-commerce platform. With AR product preview, voice shopping, and enhanced personalization, v2 creates a shopping experience that feels futuristic.

The AR feature lets customers preview products in their space before buying. Furniture, decor, and even clothing can be visualized at scale, reducing returns and increasing confidence.

Voice shopping enables hands-free purchasing. Customers can add items to cart, check out, and track orders using voice commands. The system understands natural language, making interactions feel conversational.`,
    thumbnail: '/projects/zenith-v2/thumbnail.jpg',
    images: ['/projects/zenith-v2/1.jpg'],
    technologies: ['Next.js', 'ARKit', 'Web Speech API', 'TensorFlow'],
    category: 'web',
    status: 'in-progress',
    featured: false,
    stats: {
      commits: 1234,
      contributors: 10,
    },
    timeline: {
      started: '2024-01-01',
      duration: '12 months (ongoing)',
    },
    challenges: ['Creating realistic AR previews', 'Understanding diverse voice commands'],
    solutions: ['Used photogrammetry for accurate 3D models', 'Trained custom speech recognition models'],
    outcomes: ['Beta AR feature increases conversion by 25%', 'Voice shopping used by 10% of customers'],
  },
  {
    id: 'nexus-v2',
    title: 'Nexus Chat v2',
    description: 'Enterprise messaging with video conferencing and document collaboration.',
    longDescription: `Nexus v2 expands the platform with video conferencing and document collaboration. Teams can now meet, chat, and work on documents together, all within a secure, compliant environment.

Video conferencing supports up to 100 participants with screen sharing, breakout rooms, and recording. The video quality adapts to network conditions, ensuring smooth meetings even on poor connections.

Document collaboration allows multiple users to edit documents in real-time. Version history tracks all changes, and comments enable asynchronous discussion.`,
    thumbnail: '/projects/nexus-v2/thumbnail.jpg',
    images: ['/projects/nexus-v2/1.jpg'],
    technologies: ['React', 'WebRTC', 'Yjs', 'Node.js'],
    category: 'web',
    status: 'in-progress',
    featured: false,
    stats: {
      commits: 1567,
      contributors: 12,
    },
    timeline: {
      started: '2023-10-01',
      duration: '9 months (ongoing)',
    },
    challenges: ['Scaling video to 100+ participants', 'Ensuring document collaboration performance'],
    solutions: ['Used SFU architecture for video', 'Implemented CRDTs for conflict resolution'],
    outcomes: ['Beta with 10 enterprise customers', '99.9% uptime'],
  },
  {
    id: 'synapse-v2',
    title: 'Synapse NLP v2',
    description: 'Enhanced document understanding with multimodal capabilities.',
    longDescription: `Synapse v2 adds multimodal capabilities, enabling understanding of documents that contain text, images, tables, and charts. The AI can extract information from complex layouts, not just plain text.

The layout understanding model identifies document structure - headers, paragraphs, tables, and figures. This structure is preserved in the extracted data, maintaining context.

Visual understanding enables extraction from charts and graphs. The AI can read values from bar charts, line graphs, and pie charts, converting visual information into structured data.`,
    thumbnail: '/projects/synapse-v2/thumbnail.jpg',
    images: ['/projects/synapse-v2/1.jpg'],
    technologies: ['Python', 'PyTorch', 'LayoutLM', 'Detectron2'],
    category: 'ai',
    status: 'in-progress',
    featured: false,
    stats: {
      commits: 678,
      contributors: 6,
    },
    timeline: {
      started: '2023-12-01',
      duration: '8 months (ongoing)',
    },
    challenges: ['Understanding complex document layouts', 'Extracting data from visualizations'],
    solutions: ['Used layout-aware transformers', 'Trained chart-specific detection models'],
    outcomes: ['90% accuracy on complex documents', 'Processing time reduced by 50%'],
  },
  {
    id: 'quantum-v2',
    title: 'Quantum Design System v2',
    description: 'Next-generation design system with AI-powered theming.',
    longDescription: `Quantum v2 introduces AI-powered theming that automatically generates accessible color palettes from brand colors. Designers input their primary brand color, and the AI generates a complete theme with appropriate contrasts and harmonies.

The component library has been expanded with 50 new components, including data visualization, calendar, and tree components. All components maintain the same quality and accessibility standards.

The Figma plugin now supports bidirectional sync. Changes in Figma can be pushed to code, and code changes can be pulled into Figma, keeping design and implementation in perfect sync.`,
    thumbnail: '/projects/quantum-v2/thumbnail.jpg',
    images: ['/projects/quantum-v2/1.jpg'],
    technologies: ['React', 'TypeScript', 'Figma API', 'Color.js'],
    category: 'tool',
    status: 'in-progress',
    featured: false,
    githubUrl: 'https://github.com/johndoe/quantum-v2',
    stats: {
      commits: 892,
      contributors: 15,
      stars: 1234,
    },
    timeline: {
      started: '2024-02-01',
      duration: '6 months (ongoing)',
    },
    challenges: ['Generating accessible color palettes automatically', 'Maintaining bidirectional sync'],
    solutions: ['Used color theory algorithms with accessibility constraints', 'Built conflict resolution for concurrent changes'],
    outcomes: ['Theme generation time reduced from days to minutes', 'Sync accuracy 99.9%'],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const getProjectById = (id: string) => projects.find((p) => p.id === id);
export const getProjectsByCategory = (category: Project['category']) =>
  projects.filter((p) => p.category === category);

export default projects;
