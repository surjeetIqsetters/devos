/**
 * devOS Virtual File System
 * Complete Unix-like file system simulation
 */

export type FileType = 'file' | 'directory' | 'symlink';

export interface FileSystemNode {
  name: string;
  type: FileType;
  content?: string;
  children?: FileSystemNode[];
  target?: string; // for symlinks
  size?: number;
  permissions: string;
  owner: string;
  group: string;
  created: Date;
  modified: Date;
}

export const fs: FileSystemNode = {
  name: '',
  type: 'directory',
  permissions: 'rwxr-xr-x',
  owner: 'root',
  group: 'root',
  created: new Date('2023-01-01'),
  modified: new Date('2026-02-19'),
  children: [
    {
      name: 'bin',
      type: 'directory',
      permissions: 'rwxr-xr-x',
      owner: 'root',
      group: 'root',
      created: new Date('2023-01-01'),
      modified: new Date('2026-02-19'),
      children: [
        { name: 'ls', type: 'file', content: '#!/bin/sh\n# List directory contents', size: 1337, permissions: 'rwxr-xr-x', owner: 'root', group: 'root', created: new Date('2023-01-01'), modified: new Date('2026-02-19') },
        { name: 'cd', type: 'file', content: '#!/bin/sh\n# Change directory', size: 420, permissions: 'rwxr-xr-x', owner: 'root', group: 'root', created: new Date('2023-01-01'), modified: new Date('2026-02-19') },
        { name: 'cat', type: 'file', content: '#!/bin/sh\n# Concatenate files', size: 808, permissions: 'rwxr-xr-x', owner: 'root', group: 'root', created: new Date('2023-01-01'), modified: new Date('2026-02-19') },
        { name: 'echo', type: 'file', content: '#!/bin/sh\n# Display text', size: 256, permissions: 'rwxr-xr-x', owner: 'root', group: 'root', created: new Date('2023-01-01'), modified: new Date('2026-02-19') },
        { name: 'grep', type: 'file', content: '#!/bin/sh\n# Search text', size: 2048, permissions: 'rwxr-xr-x', owner: 'root', group: 'root', created: new Date('2023-01-01'), modified: new Date('2026-02-19') },
        { name: 'node', type: 'file', content: '#!/bin/sh\n# Node.js runtime', size: 50000000, permissions: 'rwxr-xr-x', owner: 'root', group: 'root', created: new Date('2023-01-01'), modified: new Date('2026-02-19') },
        { name: 'python', type: 'file', content: '#!/bin/sh\n# Python interpreter', size: 15000000, permissions: 'rwxr-xr-x', owner: 'root', group: 'root', created: new Date('2023-01-01'), modified: new Date('2026-02-19') },
        { name: 'git', type: 'file', content: '#!/bin/sh\n# Git version control', size: 8000000, permissions: 'rwxr-xr-x', owner: 'root', group: 'root', created: new Date('2023-01-01'), modified: new Date('2026-02-19') },
        { name: 'docker', type: 'file', content: '#!/bin/sh\n# Docker container runtime', size: 50000000, permissions: 'rwxr-xr-x', owner: 'root', group: 'root', created: new Date('2023-01-01'), modified: new Date('2026-02-19') },
        { name: 'vim', type: 'file', content: '#!/bin/sh\n# Vi IMproved', size: 3000000, permissions: 'rwxr-xr-x', owner: 'root', group: 'root', created: new Date('2023-01-01'), modified: new Date('2026-02-19') },
      ],
    },
    {
      name: 'boot',
      type: 'directory',
      permissions: 'rwxr-xr-x',
      owner: 'root',
      group: 'root',
      created: new Date('2023-01-01'),
      modified: new Date('2026-02-19'),
      children: [
        { name: 'grub', type: 'directory', permissions: 'rwxr-xr-x', owner: 'root', group: 'root', created: new Date('2023-01-01'), modified: new Date('2026-02-19'), children: [] },
        { name: 'vmlinuz-6.0.0-devOS', type: 'file', content: '[KERNEL IMAGE]', size: 15000000, permissions: 'rw-r--r--', owner: 'root', group: 'root', created: new Date('2023-01-01'), modified: new Date('2026-02-19') },
        { name: 'initrd.img-6.0.0-devOS', type: 'file', content: '[INITRAMFS]', size: 50000000, permissions: 'rw-r--r--', owner: 'root', group: 'root', created: new Date('2023-01-01'), modified: new Date('2026-02-19') },
      ],
    },
    {
      name: 'dev',
      type: 'directory',
      permissions: 'rwxr-xr-x',
      owner: 'root',
      group: 'root',
      created: new Date('2023-01-01'),
      modified: new Date('2026-02-19'),
      children: [
        { name: 'null', type: 'file', content: '[DEVICE]', size: 0, permissions: 'rw-rw-rw-', owner: 'root', group: 'root', created: new Date('2023-01-01'), modified: new Date('2026-02-19') },
        { name: 'zero', type: 'file', content: '[DEVICE]', size: 0, permissions: 'rw-rw-rw-', owner: 'root', group: 'root', created: new Date('2023-01-01'), modified: new Date('2026-02-19') },
        { name: 'random', type: 'file', content: '[DEVICE]', size: 0, permissions: 'rw-rw-rw-', owner: 'root', group: 'root', created: new Date('2023-01-01'), modified: new Date('2026-02-19') },
        { name: 'urandom', type: 'file', content: '[DEVICE]', size: 0, permissions: 'rw-rw-rw-', owner: 'root', group: 'root', created: new Date('2023-01-01'), modified: new Date('2026-02-19') },
        { name: 'tty', type: 'file', content: '[DEVICE]', size: 0, permissions: 'rw-rw-rw-', owner: 'root', group: 'tty', created: new Date('2023-01-01'), modified: new Date('2026-02-19') },
        { name: 'console', type: 'file', content: '[DEVICE]', size: 0, permissions: 'rw-r--r--', owner: 'root', group: 'root', created: new Date('2023-01-01'), modified: new Date('2026-02-19') },
      ],
    },
    {
      name: 'etc',
      type: 'directory',
      permissions: 'rwxr-xr-x',
      owner: 'root',
      group: 'root',
      created: new Date('2023-01-01'),
      modified: new Date('2026-02-19'),
      children: [
        {
          name: 'hostname',
          type: 'file',
          content: 'devOS',
          size: 5,
          permissions: 'rw-r--r--',
          owner: 'root',
          group: 'root',
          created: new Date('2023-01-01'),
          modified: new Date('2026-02-19'),
        },
        {
          name: 'hosts',
          type: 'file',
          content: `127.0.0.1       localhost
127.0.1.1       devOS
::1             localhost ip6-localhost ip6-loopback
ff02::1         ip6-allnodes
ff02::2         ip6-allrouters`,
          size: 156,
          permissions: 'rw-r--r--',
          owner: 'root',
          group: 'root',
          created: new Date('2023-01-01'),
          modified: new Date('2026-02-19'),
        },
        {
          name: 'os-release',
          type: 'file',
          content: `PRETTY_NAME="devOS 6.0"
NAME="devOS"
VERSION_ID="6.0"
VERSION="6.0 (Genesis)"
ID=devos
HOME_URL="https://devos.dev"
SUPPORT_URL="https://devos.dev/support"
BUG_REPORT_URL="https://github.com/devos/devos/issues"`,
          size: 210,
          permissions: 'rw-r--r--',
          owner: 'root',
          group: 'root',
          created: new Date('2023-01-01'),
          modified: new Date('2026-02-19'),
        },
        {
          name: 'passwd',
          type: 'file',
          content: `root:x:0:0:root:/root:/bin/bash
daemon:x:1:1:daemon:/usr/sbin:/usr/sbin/nologin
bin:x:2:2:bin:/bin:/usr/sbin/nologin
sys:x:3:3:sys:/dev:/usr/sbin/nologin
sync:x:4:65534:sync:/bin:/bin/sync
developer:x:1000:1000:Developer,,,:/home/developer:/bin/bash`,
          size: 280,
          permissions: 'rw-r--r--',
          owner: 'root',
          group: 'root',
          created: new Date('2023-01-01'),
          modified: new Date('2026-02-19'),
        },
        {
          name: 'motd',
          type: 'file',
          content: `
Welcome to devOS 6.0 (Genesis)

 * Documentation:  https://docs.devos.dev
 * Management:     https://dashboard.devos.dev
 * Support:        https://support.devos.dev

Type 'help' to see available commands.
`,
          size: 180,
          permissions: 'rw-r--r--',
          owner: 'root',
          group: 'root',
          created: new Date('2023-01-01'),
          modified: new Date('2026-02-19'),
        },
      ],
    },
    {
      name: 'home',
      type: 'directory',
      permissions: 'rwxr-xr-x',
      owner: 'root',
      group: 'root',
      created: new Date('2023-01-01'),
      modified: new Date('2026-02-19'),
      children: [
        {
          name: 'developer',
          type: 'directory',
          permissions: 'rwxr-xr-x',
          owner: 'developer',
          group: 'developer',
          created: new Date('2023-01-01'),
          modified: new Date('2026-02-19'),
          children: [
            {
              name: 'Documents',
              type: 'directory',
              permissions: 'rwxr-xr-x',
              owner: 'developer',
              group: 'developer',
              created: new Date('2023-01-01'),
              modified: new Date('2026-02-19'),
              children: [
                {
                  name: 'resume.md',
                  type: 'file',
                  content: `# John Doe

## Senior Full-Stack Developer

Passionate software engineer with 6+ years of experience building scalable web applications.

### Skills
- React, TypeScript, Node.js
- Python, Go, Rust
- PostgreSQL, MongoDB, Redis
- AWS, Docker, Kubernetes

### Experience
- Senior Developer at TechCorp (2022-Present)
- Full-Stack Developer at StartupXYZ (2020-2022)
- Frontend Developer at Digital Agency Pro (2019-2020)

### Education
- M.S. Computer Science, Stanford University
- B.S. Computer Science, UC Berkeley
`,
                  size: 450,
                  permissions: 'rw-r--r--',
                  owner: 'developer',
                  group: 'developer',
                  created: new Date('2023-01-01'),
                  modified: new Date('2026-02-19'),
                },
                {
                  name: 'projects.txt',
                  type: 'file',
                  content: `My Projects:

1. devOS - Operating system in the browser
2. Nebula Analytics - Real-time analytics platform
3. Quantum Design System - Enterprise component library
4. Stellar Wallet - Cryptocurrency wallet
5. Synapse NLP - Document analysis platform

... and 35 more projects
`,
                  size: 280,
                  permissions: 'rw-r--r--',
                  owner: 'developer',
                  group: 'developer',
                  created: new Date('2023-01-01'),
                  modified: new Date('2026-02-19'),
                },
                {
                  name: 'ideas.md',
                  type: 'file',
                  content: `# Project Ideas

## High Priority
- AI-powered code review tool
- Real-time collaborative whiteboard
- Personal knowledge management system

## Medium Priority
- Browser-based video editor
- IoT home automation platform
- Fitness tracking app with ML

## Low Priority
- Recipe recommendation engine
- Plant care reminder app
- Personal finance tracker
`,
                  size: 320,
                  permissions: 'rw-r--r--',
                  owner: 'developer',
                  group: 'developer',
                  created: new Date('2023-01-01'),
                  modified: new Date('2026-02-19'),
                },
              ],
            },
            {
              name: 'Projects',
              type: 'directory',
              permissions: 'rwxr-xr-x',
              owner: 'developer',
              group: 'developer',
              created: new Date('2023-01-01'),
              modified: new Date('2026-02-19'),
              children: [
                {
                  name: 'devOS',
                  type: 'directory',
                  permissions: 'rwxr-xr-x',
                  owner: 'developer',
                  group: 'developer',
                  created: new Date('2023-01-01'),
                  modified: new Date('2026-02-19'),
                  children: [
                    { name: 'README.md', type: 'file', content: '# devOS\n\nThe most ambitious portfolio ever created.\n', size: 50, permissions: 'rw-r--r--', owner: 'developer', group: 'developer', created: new Date('2023-01-01'), modified: new Date('2026-02-19') },
                    { name: 'package.json', type: 'file', content: '{"name": "devos", "version": "6.0.0"}', size: 45, permissions: 'rw-r--r--', owner: 'developer', group: 'developer', created: new Date('2023-01-01'), modified: new Date('2026-02-19') },
                    { name: 'src', type: 'directory', permissions: 'rwxr-xr-x', owner: 'developer', group: 'developer', created: new Date('2023-01-01'), modified: new Date('2026-02-19'), children: [] },
                  ],
                },
                {
                  name: 'nebula',
                  type: 'directory',
                  permissions: 'rwxr-xr-x',
                  owner: 'developer',
                  group: 'developer',
                  created: new Date('2023-01-01'),
                  modified: new Date('2026-02-19'),
                  children: [],
                },
                {
                  name: 'quantum',
                  type: 'directory',
                  permissions: 'rwxr-xr-x',
                  owner: 'developer',
                  group: 'developer',
                  created: new Date('2023-01-01'),
                  modified: new Date('2026-02-19'),
                  children: [],
                },
              ],
            },
            {
              name: 'Downloads',
              type: 'directory',
              permissions: 'rwxr-xr-x',
              owner: 'developer',
              group: 'developer',
              created: new Date('2023-01-01'),
              modified: new Date('2026-02-19'),
              children: [
                { name: 'resume.pdf', type: 'file', content: '[PDF DATA]', size: 250000, permissions: 'rw-r--r--', owner: 'developer', group: 'developer', created: new Date('2023-01-01'), modified: new Date('2026-02-19') },
                { name: 'portfolio.zip', type: 'file', content: '[ZIP ARCHIVE]', size: 15000000, permissions: 'rw-r--r--', owner: 'developer', group: 'developer', created: new Date('2023-01-01'), modified: new Date('2026-02-19') },
              ],
            },
            {
              name: 'Pictures',
              type: 'directory',
              permissions: 'rwxr-xr-x',
              owner: 'developer',
              group: 'developer',
              created: new Date('2023-01-01'),
              modified: new Date('2026-02-19'),
              children: [
                { name: 'avatar.png', type: 'file', content: '[PNG IMAGE]', size: 500000, permissions: 'rw-r--r--', owner: 'developer', group: 'developer', created: new Date('2023-01-01'), modified: new Date('2026-02-19') },
                { name: 'screenshots', type: 'directory', permissions: 'rwxr-xr-x', owner: 'developer', group: 'developer', created: new Date('2023-01-01'), modified: new Date('2026-02-19'), children: [] },
              ],
            },
            {
              name: '.bashrc',
              type: 'file',
              content: `# .bashrc

# Source global definitions
if [ -f /etc/bashrc ]; then
    . /etc/bashrc
fi

# User specific aliases
alias ll='ls -la'
alias ..='cd ..'
alias ...='cd ../..'

# Custom prompt
export PS1="\\[\\e[32m\\]\\u@\\h\\[\\e[0m\\]:\\[\\e[34m\\]\\w\\[\\e[0m\\]$ "

# PATH
export PATH="$HOME/.local/bin:$PATH"

# Welcome message
echo "Welcome to devOS, \\$USER!"
`,
              size: 350,
              permissions: 'rw-r--r--',
              owner: 'developer',
              group: 'developer',
              created: new Date('2023-01-01'),
              modified: new Date('2026-02-19'),
            },
            {
              name: '.profile',
              type: 'file',
              content: `# .profile

# Set PATH
export PATH="$HOME/.local/bin:$HOME/bin:$PATH"

# Default editor
export EDITOR=vim

# Locale
export LANG=en_US.UTF-8
`,
              size: 120,
              permissions: 'rw-r--r--',
              owner: 'developer',
              group: 'developer',
              created: new Date('2023-01-01'),
              modified: new Date('2026-02-19'),
            },
            {
              name: '.gitconfig',
              type: 'file',
              content: `[user]
    name = John Doe
    email = john@devos.dev
[core]
    editor = vim
[alias]
    st = status
    co = checkout
    br = branch
    ci = commit
[init]
    defaultBranch = main
`,
              size: 180,
              permissions: 'rw-r--r--',
              owner: 'developer',
              group: 'developer',
              created: new Date('2023-01-01'),
              modified: new Date('2026-02-19'),
            },
            {
              name: '.ssh',
              type: 'directory',
              permissions: 'rwx------',
              owner: 'developer',
              group: 'developer',
              created: new Date('2023-01-01'),
              modified: new Date('2026-02-19'),
              children: [
                { name: 'id_rsa', type: 'file', content: '[PRIVATE KEY]', size: 1800, permissions: 'rw-------', owner: 'developer', group: 'developer', created: new Date('2023-01-01'), modified: new Date('2026-02-19') },
                { name: 'id_rsa.pub', type: 'file', content: 'ssh-rsa AAAAB3NzaC1... developer@devos', size: 400, permissions: 'rw-r--r--', owner: 'developer', group: 'developer', created: new Date('2023-01-01'), modified: new Date('2026-02-19') },
                { name: 'config', type: 'file', content: 'Host github.com\n  User git\n  Hostname github.com\n  IdentityFile ~/.ssh/id_rsa', size: 80, permissions: 'rw-r--r--', owner: 'developer', group: 'developer', created: new Date('2023-01-01'), modified: new Date('2026-02-19') },
              ],
            },
          ],
        },
      ],
    },
    {
      name: 'lib',
      type: 'directory',
      permissions: 'rwxr-xr-x',
      owner: 'root',
      group: 'root',
      created: new Date('2023-01-01'),
      modified: new Date('2026-02-19'),
      children: [
        { name: 'libc.so.6', type: 'file', content: '[SHARED LIBRARY]', size: 2000000, permissions: 'rw-r--r--', owner: 'root', group: 'root', created: new Date('2023-01-01'), modified: new Date('2026-02-19') },
        { name: 'libm.so.6', type: 'file', content: '[SHARED LIBRARY]', size: 800000, permissions: 'rw-r--r--', owner: 'root', group: 'root', created: new Date('2023-01-01'), modified: new Date('2026-02-19') },
        { name: 'libpthread.so.0', type: 'file', content: '[SHARED LIBRARY]', size: 150000, permissions: 'rw-r--r--', owner: 'root', group: 'root', created: new Date('2023-01-01'), modified: new Date('2026-02-19') },
        { name: 'modules', type: 'directory', permissions: 'rwxr-xr-x', owner: 'root', group: 'root', created: new Date('2023-01-01'), modified: new Date('2026-02-19'), children: [] },
      ],
    },
    {
      name: 'mnt',
      type: 'directory',
      permissions: 'rwxr-xr-x',
      owner: 'root',
      group: 'root',
      created: new Date('2023-01-01'),
      modified: new Date('2026-02-19'),
      children: [],
    },
    {
      name: 'opt',
      type: 'directory',
      permissions: 'rwxr-xr-x',
      owner: 'root',
      group: 'root',
      created: new Date('2023-01-01'),
      modified: new Date('2026-02-19'),
      children: [
        { name: 'node', type: 'directory', permissions: 'rwxr-xr-x', owner: 'root', group: 'root', created: new Date('2023-01-01'), modified: new Date('2026-02-19'), children: [] },
        { name: 'vscode', type: 'directory', permissions: 'rwxr-xr-x', owner: 'root', group: 'root', created: new Date('2023-01-01'), modified: new Date('2026-02-19'), children: [] },
      ],
    },
    {
      name: 'proc',
      type: 'directory',
      permissions: 'rwxr-xr-x',
      owner: 'root',
      group: 'root',
      created: new Date('2023-01-01'),
      modified: new Date('2026-02-19'),
      children: [
        {
          name: 'cpuinfo',
          type: 'file',
          content: `processor\t: 0
vendor_id\t: GenuineIntel
cpu family\t: 6
model\t\t: 158
model name\t: Intel(R) Core(TM) i9-9900K CPU @ 3.60GHz
stepping\t: 13
microcode\t: 0xca
cpu MHz\t\t: 3600.000
cache size\t: 16384 KB
physical id\t: 0
siblings\t: 16
core id\t\t: 0
cpu cores\t: 8
apicid\t\t: 0
initial apicid\t: 0
fpu\t\t: yes
fpu_exception\t: yes
cpuid level\t: 22
wp\t\t: yes`,
          size: 450,
          permissions: 'r--r--r--',
          owner: 'root',
          group: 'root',
          created: new Date('2023-01-01'),
          modified: new Date('2026-02-19'),
        },
        {
          name: 'meminfo',
          type: 'file',
          content: `MemTotal:       16384000 kB
MemFree:         8192000 kB
MemAvailable:   12288000 kB
Buffers:          512000 kB
Cached:          4096000 kB
SwapCached:            0 kB
Active:          3072000 kB
Inactive:        2048000 kB`,
          size: 200,
          permissions: 'r--r--r--',
          owner: 'root',
          group: 'root',
          created: new Date('2023-01-01'),
          modified: new Date('2026-02-19'),
        },
        {
          name: 'uptime',
          type: 'file',
          content: '4206913.37 1337420.00',
          size: 22,
          permissions: 'r--r--r--',
          owner: 'root',
          group: 'root',
          created: new Date('2023-01-01'),
          modified: new Date('2026-02-19'),
        },
        {
          name: 'version',
          type: 'file',
          content: 'Linux version 6.0.0-devOS (developer@devos) (gcc version 12.0.0) #1 SMP PREEMPT_DYNAMIC',
          size: 85,
          permissions: 'r--r--r--',
          owner: 'root',
          group: 'root',
          created: new Date('2023-01-01'),
          modified: new Date('2026-02-19'),
        },
      ],
    },
    {
      name: 'root',
      type: 'directory',
      permissions: 'rwx------',
      owner: 'root',
      group: 'root',
      created: new Date('2023-01-01'),
      modified: new Date('2026-02-19'),
      children: [
        {
          name: '.bash_history',
          type: 'file',
          content: `cd /etc
ls -la
cat passwd
vim motd
cd /home/developer
ls
exit`,
          size: 60,
          permissions: 'rw-------',
          owner: 'root',
          group: 'root',
          created: new Date('2023-01-01'),
          modified: new Date('2026-02-19'),
        },
      ],
    },
    {
      name: 'run',
      type: 'directory',
      permissions: 'rwxrwxrwt',
      owner: 'root',
      group: 'root',
      created: new Date('2023-01-01'),
      modified: new Date('2026-02-19'),
      children: [],
    },
    {
      name: 'sbin',
      type: 'directory',
      permissions: 'rwxr-xr-x',
      owner: 'root',
      group: 'root',
      created: new Date('2023-01-01'),
      modified: new Date('2026-02-19'),
      children: [
        { name: 'init', type: 'file', content: '#!/bin/sh\n# System initialization', size: 1024, permissions: 'rwxr-xr-x', owner: 'root', group: 'root', created: new Date('2023-01-01'), modified: new Date('2026-02-19') },
        { name: 'reboot', type: 'file', content: '#!/bin/sh\n# Reboot system', size: 256, permissions: 'rwxr-xr-x', owner: 'root', group: 'root', created: new Date('2023-01-01'), modified: new Date('2026-02-19') },
        { name: 'shutdown', type: 'file', content: '#!/bin/sh\n# Shutdown system', size: 300, permissions: 'rwxr-xr-x', owner: 'root', group: 'root', created: new Date('2023-01-01'), modified: new Date('2026-02-19') },
      ],
    },
    {
      name: 'srv',
      type: 'directory',
      permissions: 'rwxr-xr-x',
      owner: 'root',
      group: 'root',
      created: new Date('2023-01-01'),
      modified: new Date('2026-02-19'),
      children: [],
    },
    {
      name: 'sys',
      type: 'directory',
      permissions: 'rwxr-xr-x',
      owner: 'root',
      group: 'root',
      created: new Date('2023-01-01'),
      modified: new Date('2026-02-19'),
      children: [],
    },
    {
      name: 'tmp',
      type: 'directory',
      permissions: 'rwxrwxrwt',
      owner: 'root',
      group: 'root',
      created: new Date('2023-01-01'),
      modified: new Date('2026-02-19'),
      children: [],
    },
    {
      name: 'usr',
      type: 'directory',
      permissions: 'rwxr-xr-x',
      owner: 'root',
      group: 'root',
      created: new Date('2023-01-01'),
      modified: new Date('2026-02-19'),
      children: [
        {
          name: 'bin',
          type: 'directory',
          permissions: 'rwxr-xr-x',
          owner: 'root',
          group: 'root',
          created: new Date('2023-01-01'),
          modified: new Date('2026-02-19'),
          children: [],
        },
        {
          name: 'include',
          type: 'directory',
          permissions: 'rwxr-xr-x',
          owner: 'root',
          group: 'root',
          created: new Date('2023-01-01'),
          modified: new Date('2026-02-19'),
          children: [],
        },
        {
          name: 'lib',
          type: 'directory',
          permissions: 'rwxr-xr-x',
          owner: 'root',
          group: 'root',
          created: new Date('2023-01-01'),
          modified: new Date('2026-02-19'),
          children: [],
        },
        {
          name: 'local',
          type: 'directory',
          permissions: 'rwxr-xr-x',
          owner: 'root',
          group: 'root',
          created: new Date('2023-01-01'),
          modified: new Date('2026-02-19'),
          children: [
            {
              name: 'bin',
              type: 'directory',
              permissions: 'rwxr-xr-x',
              owner: 'developer',
              group: 'developer',
              created: new Date('2023-01-01'),
              modified: new Date('2026-02-19'),
              children: [],
            },
          ],
        },
        {
          name: 'share',
          type: 'directory',
          permissions: 'rwxr-xr-x',
          owner: 'root',
          group: 'root',
          created: new Date('2023-01-01'),
          modified: new Date('2026-02-19'),
          children: [
            {
              name: 'man',
              type: 'directory',
              permissions: 'rwxr-xr-x',
              owner: 'root',
              group: 'root',
              created: new Date('2023-01-01'),
              modified: new Date('2026-02-19'),
              children: [],
            },
            {
              name: 'doc',
              type: 'directory',
              permissions: 'rwxr-xr-x',
              owner: 'root',
              group: 'root',
              created: new Date('2023-01-01'),
              modified: new Date('2026-02-19'),
              children: [],
            },
          ],
        },
      ],
    },
    {
      name: 'var',
      type: 'directory',
      permissions: 'rwxr-xr-x',
      owner: 'root',
      group: 'root',
      created: new Date('2023-01-01'),
      modified: new Date('2026-02-19'),
      children: [
        {
          name: 'log',
          type: 'directory',
          permissions: 'rwxr-xr-x',
          owner: 'root',
          group: 'root',
          created: new Date('2023-01-01'),
          modified: new Date('2026-02-19'),
          children: [
            {
              name: 'syslog',
              type: 'file',
              content: `Feb 19 00:00:01 devOS systemd[1]: Started System Logging Service
Feb 19 00:05:23 devOS kernel: [    0.000000] Linux version 6.0.0-devOS
Feb 19 00:05:23 devOS kernel: [    0.000000] Command line: BOOT_IMAGE=/boot/vmlinuz root=/dev/sda1
Feb 19 00:05:24 devOS systemd[1]: Started devOS System
Feb 19 00:05:25 devOS devOS[1337]: devOS started successfully
Feb 19 00:05:26 devOS devOS[1337]: Loading user profile...`,
              size: 400,
              permissions: 'rw-r-----',
              owner: 'root',
              group: 'adm',
              created: new Date('2023-01-01'),
              modified: new Date('2026-02-19'),
            },
            {
              name: 'auth.log',
              type: 'file',
              content: `Feb 19 00:00:01 devOS systemd[1]: Started User Login Management
Feb 19 08:30:15 devOS login[1337]: developer logged in on tty1
Feb 19 08:30:16 devOS sudo: developer : TTY=tty1 ; PWD=/home/developer ; USER=root ; COMMAND=/bin/ls`,
              size: 200,
              permissions: 'rw-r-----',
              owner: 'root',
              group: 'adm',
              created: new Date('2023-01-01'),
              modified: new Date('2026-02-19'),
            },
          ],
        },
        {
          name: 'mail',
          type: 'directory',
          permissions: 'rwxr-xr-x',
          owner: 'root',
          group: 'mail',
          created: new Date('2023-01-01'),
          modified: new Date('2026-02-19'),
          children: [],
        },
        {
          name: 'spool',
          type: 'directory',
          permissions: 'rwxr-xr-x',
          owner: 'root',
          group: 'root',
          created: new Date('2023-01-01'),
          modified: new Date('2026-02-19'),
          children: [],
        },
        {
          name: 'tmp',
          type: 'directory',
          permissions: 'rwxrwxrwt',
          owner: 'root',
          group: 'root',
          created: new Date('2023-01-01'),
          modified: new Date('2026-02-19'),
          children: [],
        },
        {
          name: 'www',
          type: 'directory',
          permissions: 'rwxr-xr-x',
          owner: 'www-data',
          group: 'www-data',
          created: new Date('2023-01-01'),
          modified: new Date('2026-02-19'),
          children: [
            {
              name: 'html',
              type: 'directory',
              permissions: 'rwxr-xr-x',
              owner: 'www-data',
              group: 'www-data',
              created: new Date('2023-01-01'),
              modified: new Date('2026-02-19'),
              children: [
                {
                  name: 'index.html',
                  type: 'file',
                  content: `<!DOCTYPE html>
<html>
<head><title>Welcome to devOS</title></head>
<body>
<h1>It works!</h1>
<p>This is the default web page for devOS.</p>
</body>
</html>`,
                  size: 150,
                  permissions: 'rw-r--r--',
                  owner: 'www-data',
                  group: 'www-data',
                  created: new Date('2023-01-01'),
                  modified: new Date('2026-02-19'),
                },
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default fs;
