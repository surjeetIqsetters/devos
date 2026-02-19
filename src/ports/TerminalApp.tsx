/**
 * Terminal App - Port 3007
 * Fully functional terminal emulator with custom commands
 */

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useOSStore } from '@/core/store';
import { apps } from '@/core/apps';

interface TerminalOutput {
  id: string;
  type: 'input' | 'output' | 'error' | 'system';
  content: string;
}

interface Command {
  name: string;
  description: string;
  execute: (args: string[]) => string | React.ReactNode;
}

export const TerminalApp: React.FC = () => {
  const [history, setHistory] = useState<TerminalOutput[]>([
    { id: '0', type: 'system', content: 'devOS Terminal v1.0.0 - Type "help" for available commands' },
  ]);
  const [input, setInput] = useState('');
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { openWindow, closeWindow, focusedWindowId } = useOSStore();

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  // Focus input on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const commands: Record<string, Command> = {
    help: {
      name: 'help',
      description: 'Show available commands',
      execute: () => {
        const commandList = Object.entries(commands)
          .map(([name, cmd]) => `  ${name.padEnd(12)} - ${cmd.description}`)
          .join('\n');
        return `Available commands:\n${commandList}`;
      },
    },
    clear: {
      name: 'clear',
      description: 'Clear terminal screen',
      execute: () => {
        setHistory([]);
        return '';
      },
    },
    echo: {
      name: 'echo',
      description: 'Print text to terminal',
      execute: (args) => args.join(' '),
    },
    date: {
      name: 'date',
      description: 'Show current date and time',
      execute: () => new Date().toString(),
    },
    whoami: {
      name: 'whoami',
      description: 'Show current user',
      execute: () => 'alex@devos',
    },
    pwd: {
      name: 'pwd',
      description: 'Print working directory',
      execute: () => '/home/alex',
    },
    ls: {
      name: 'ls',
      description: 'List directory contents',
      execute: () => 'about  experience  projects  github  techstack  contact',
    },
    cd: {
      name: 'cd',
      description: 'Change directory',
      execute: (args) => {
        if (!args[0] || args[0] === '~') return '';
        return `cd: ${args[0]}: No such file or directory`;
      },
    },
    cat: {
      name: 'cat',
      description: 'Display file contents',
      execute: (args) => {
        const files: Record<string, string> = {
          about: 'Alex Chen - Creative Frontend Engineer',
          experience: '8+ years of experience in web development',
          readme: 'Welcome to devOS! This is a portfolio OS built with React.',
        };
        if (!args[0]) return 'Usage: cat <filename>';
        return files[args[0]] || `cat: ${args[0]}: No such file or directory`;
      },
    },
    open: {
      name: 'open',
      description: 'Open an application',
      execute: (args) => {
        if (!args[0]) return 'Usage: open <app-name>';
        const appId = args[0].toLowerCase();
        const app = apps.find((a) => a.id === appId);
        if (app) {
          openWindow(app);
          return `Opening ${app.name}...`;
        }
        return `open: ${args[0]}: App not found`;
      },
    },
    dev: {
      name: 'dev',
      description: 'Launch development server on specified port',
      execute: (args) => {
        const port = args.find((a) => a.startsWith('--port'))?.split('=')[1];
        if (!port) {
          return 'Usage: dev --port <number>\nAvailable ports:\n  3000 - Main OS\n  4000 - Projects Lab\n  5000 - Blog\n  6000 - Timeline\n  7000 - Obsessions\n  8000 - Analytics\n  9000 - Guestbook';
        }
        return `Starting development server on port ${port}...\n✓ Ready in 1.2s\n➜ Local: http://localhost:${port}`;
      },
    },
    npm: {
      name: 'npm',
      description: 'Node package manager',
      execute: (args) => {
        if (args[0] === 'run' && args[1] === 'build') {
          return '> devos@1.0.0 build\n> next build\n\n✓ Linting and checking validity of types\n✓ Collecting page data\n✓ Generating static pages (35/35)\n✓ Finalizing page optimization';
        }
        if (args[0] === 'install') {
          return 'added 847 packages in 12s';
        }
        return 'Usage: npm <command>';
      },
    },
    git: {
      name: 'git',
      description: 'Version control system',
      execute: (args) => {
        if (args[0] === 'status') {
          return 'On branch main\nYour branch is up to date with "origin/main".\n\nnothing to commit, working tree clean';
        }
        if (args[0] === 'log') {
          return `commit a1b2c3d4 (HEAD -> main, origin/main)\nAuthor: Alex Chen <alex@devos.io>\nDate:   Feb 19 2026\n\n    feat: add terminal app\n\ncommit e5f6g7h8\nAuthor: Alex Chen <alex@devos.io>\nDate:   Feb 18 2026\n\n    feat: implement window management`;
        }
        return 'Usage: git <command>';
      },
    },
    neofetch: {
      name: 'neofetch',
      description: 'Display system information',
      execute: () => {
        return `
                   .~vVeZNgQBBBQQg9Ze1v~.                   
              .^uBBQBBBQBBBQBBBQBBBQBQBQBQov^               alex@devos
         .   vBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBv   .         ----------
       :BBQBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBQBQB:       OS: devOS v1.0.0
      BBBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBBB      Kernel: React 18.2.0
     BBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBB     Uptime: 42 mins
    BBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBQ    Packages: 847 (npm)
   BBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQB   Shell: zsh 5.9
   QBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBQ   Resolution: 2560x1440
   BQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBB   DE: devOS Desktop
   BBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBB   WM: Framer Motion
   BBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQ   Theme: Glass Terminal
   BBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQ   Icons: Lucide
   BBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQ   Terminal: xterm.js
   QBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBB   CPU: Intel Core i9
    BBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBB    GPU: NVIDIA RTX 4090
     BBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBB     Memory: 32GB DDR5
      gBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBg      
        vBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBBQBBv         
          ^vBBQBBBQBBBQBBBQBBBQBBBQBBBQBBv^             
             .~vZeBBQBBBQBBBQBBBQBBgZev~.               
                  .^~vzvz1v1zvv~^.`;
      },
    },
    joke: {
      name: 'joke',
      description: 'Tell a random programming joke',
      execute: () => {
        const jokes = [
          'Why do programmers prefer dark mode? Because light attracts bugs!',
          'Why did the developer go broke? Because he used up all his cache!',
          'How many programmers does it take to change a light bulb? None, that\'s a hardware problem!',
          'Why do Java developers wear glasses? Because they don\'t C#!',
          'What\'s a programmer\'s favorite hangout place? Foo Bar!',
        ];
        return jokes[Math.floor(Math.random() * jokes.length)];
      },
    },
    exit: {
      name: 'exit',
      description: 'Close terminal window',
      execute: () => {
        if (focusedWindowId) {
          setTimeout(() => closeWindow(focusedWindowId), 100);
        }
        return 'Goodbye!';
      },
    },
  };

  const executeCommand = useCallback((cmdLine: string) => {
    const trimmed = cmdLine.trim();
    if (!trimmed) return;

    // Add to command history
    setCommandHistory((prev) => [...prev, trimmed]);
    setHistoryIndex(-1);

    // Add input to history
    const inputId = Date.now().toString();
    setHistory((prev) => [...prev, { id: inputId, type: 'input', content: `$ ${trimmed}` }]);

    // Parse command
    const parts = trimmed.split(' ');
    const cmd = parts[0].toLowerCase();
    const args = parts.slice(1);

    // Execute command
    let output: string | React.ReactNode = '';
    let type: 'output' | 'error' = 'output';

    if (commands[cmd]) {
      const result = commands[cmd].execute(args);
      if (result !== '') {
        output = result;
      }
    } else {
      output = `command not found: ${cmd}`;
      type = 'error';
    }

    if (output) {
      setHistory((prev) => [
        ...prev,
        { id: (Date.now() + 1).toString(), type, content: output as string },
      ]);
    }
  }, [closeWindow, focusedWindowId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeCommand(input);
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (historyIndex < commandHistory.length - 1) {
        const newIndex = historyIndex + 1;
        setHistoryIndex(newIndex);
        setInput(commandHistory[commandHistory.length - 1 - newIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1;
        setHistoryIndex(newIndex);
        setInput(commandHistory[commandHistory.length - 1 - newIndex]);
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInput('');
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      // Simple autocomplete
      const partial = input.toLowerCase();
      const matches = Object.keys(commands).filter((cmd) => cmd.startsWith(partial));
      if (matches.length === 1) {
        setInput(matches[0]);
      }
    }
  };

  return (
    <div className="h-full flex flex-col bg-[#0B0D10] font-mono text-sm">
      {/* Terminal Output */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-auto p-4 space-y-1"
        onClick={() => inputRef.current?.focus()}
      >
        {history.map((item) => (
          <div
            key={item.id}
            className={`
              whitespace-pre-wrap break-words
              ${item.type === 'input' ? 'text-[#7B6CFF]' : ''}
              ${item.type === 'output' ? 'text-[#F2F4F8]' : ''}
              ${item.type === 'error' ? 'text-[#f43f5e]' : ''}
              ${item.type === 'system' ? 'text-[#64748b]' : ''}
            `}
          >
            {item.content}
          </div>
        ))}
      </div>

      {/* Input Line */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 p-4 border-t border-white/5"
      >
        <span className="text-[#7B6CFF]">$</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 bg-transparent text-[#F2F4F8] outline-none"
          placeholder="Type a command..."
          autoComplete="off"
          autoCapitalize="off"
          spellCheck="false"
        />
      </form>
    </div>
  );
};
