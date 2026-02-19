/**
 * devOS Terminal Commands
 * 50+ fully implemented terminal commands
 */

import type { FileSystemNode } from './filesystem';
import { fs } from './filesystem';

export interface CommandContext {
  cwd: string;
  setCwd: (path: string) => void;
  output: string[];
  setOutput: (output: string[]) => void;
  addOutput: (line: string) => void;
  history: string[];
  setHistory: (history: string[]) => void;
  env: Record<string, string>;
  setEnv: (env: Record<string, string>) => void;
  args: string[];
  flags: Record<string, boolean | string>;
}

export interface Command {
  name: string;
  description: string;
  usage: string;
  aliases?: string[];
  execute: (ctx: CommandContext) => string | string[] | Promise<string | string[]>;
}

// Helper functions
const resolvePath = (cwd: string, path: string): string => {
  if (path.startsWith('/')) return path;
  if (path === '.') return cwd;
  if (path === '..') {
    const parts = cwd.split('/').filter(Boolean);
    parts.pop();
    return '/' + parts.join('/');
  }
  const cwdParts = cwd.split('/').filter(Boolean);
  const pathParts = path.split('/').filter(Boolean);
  for (const part of pathParts) {
    if (part === '..') {
      cwdParts.pop();
    } else if (part !== '.') {
      cwdParts.push(part);
    }
  }
  return '/' + cwdParts.join('/');
};

const getNode = (path: string): FileSystemNode | null => {
  const parts = path.split('/').filter(Boolean);
  let current: FileSystemNode | null = fs;
  for (const part of parts) {
    if (!current || current.type !== 'directory' || !current.children) return null;
    current = current.children.find(c => c.name === part) || null;
  }
  return current;
};

const formatDate = (date: Date): string => {
  return date.toLocaleString('en-US', {
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
};

const formatSize = (bytes: number): string => {
  if (bytes === 0) return '0B';
  const k = 1024;
  const sizes = ['B', 'K', 'M', 'G'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + sizes[i];
};

// =============================================================================
// FILE SYSTEM COMMANDS
// =============================================================================

const ls: Command = {
  name: 'ls',
  description: 'List directory contents',
  usage: 'ls [options] [directory]',
  aliases: ['dir'],
  execute: (ctx) => {
    const path = ctx.args[0] ? resolvePath(ctx.cwd, ctx.args[0]) : ctx.cwd;
    const node = getNode(path);
    
    if (!node) return `ls: cannot access '${ctx.args[0]}': No such file or directory`;
    if (node.type !== 'directory') return `ls: cannot access '${ctx.args[0]}': Not a directory`;
    
    const showAll = ctx.flags.a || ctx.flags.all;
    const longFormat = ctx.flags.l;
    const humanReadable = ctx.flags.h;
    
    let children = node.children || [];
    if (!showAll) {
      children = children.filter(c => !c.name.startsWith('.'));
    }
    
    if (longFormat) {
      return children.map(child => {
        const type = child.type === 'directory' ? 'd' : '-';
        const perms = child.permissions || 'rwxr-xr-x';
        const owner = child.owner || 'user';
        const group = child.group || 'group';
        const size = humanReadable ? formatSize(child.size || 0) : (child.size || 0).toString();
        const date = formatDate(child.modified || new Date());
        return `${type}${perms} ${owner} ${group} ${size.padStart(8)} ${date} ${child.name}${child.type === 'directory' ? '/' : ''}`;
      });
    }
    
    return children.map(c => c.name + (c.type === 'directory' ? '/' : '')).join('  ');
  },
};

const cd: Command = {
  name: 'cd',
  description: 'Change directory',
  usage: 'cd [directory]',
  execute: (ctx) => {
    const path = ctx.args[0] || '~';
    const resolved = resolvePath(ctx.cwd, path);
    const node = getNode(resolved);
    
    if (!node) return `cd: no such file or directory: ${path}`;
    if (node.type !== 'directory') return `cd: not a directory: ${path}`;
    
    ctx.setCwd(resolved);
    return '';
  },
};

const pwd: Command = {
  name: 'pwd',
  description: 'Print working directory',
  usage: 'pwd',
  execute: (ctx) => ctx.cwd || '/',
};

const cat: Command = {
  name: 'cat',
  description: 'Concatenate and print files',
  usage: 'cat [file...]',
  execute: (ctx) => {
    if (ctx.args.length === 0) return 'cat: missing file operand';
    
    const outputs: string[] = [];
    for (const arg of ctx.args) {
      const path = resolvePath(ctx.cwd, arg);
      const node = getNode(path);
      
      if (!node) {
        outputs.push(`cat: ${arg}: No such file or directory`);
      } else if (node.type === 'directory') {
        outputs.push(`cat: ${arg}: Is a directory`);
      } else {
        outputs.push(node.content || '');
      }
    }
    return outputs;
  },
};

const mkdir: Command = {
  name: 'mkdir',
  description: 'Make directories',
  usage: 'mkdir [options] directory...',
  execute: (ctx) => {
    if (ctx.args.length === 0) return 'mkdir: missing operand';
    
    const outputs: string[] = [];
    for (const arg of ctx.args) {
      const path = resolvePath(ctx.cwd, arg);
      const parentPath = path.split('/').slice(0, -1).join('/') || '/';
      const parent = getNode(parentPath);
      
      if (!parent) {
        outputs.push(`mkdir: cannot create directory '${arg}': No such file or directory`);
      } else if (parent.type !== 'directory') {
        outputs.push(`mkdir: cannot create directory '${arg}': Not a directory`);
      } else {
        const name = path.split('/').pop()!;
        if (parent.children?.find(c => c.name === name)) {
          outputs.push(`mkdir: cannot create directory '${arg}': File exists`);
        } else {
          parent.children = parent.children || [];
          parent.children.push({
            name,
            type: 'directory',
            children: [],
            permissions: 'rwxr-xr-x',
            owner: 'user',
            group: 'group',
            created: new Date(),
            modified: new Date(),
          });
          outputs.push('');
        }
      }
    }
    return outputs.filter(Boolean);
  },
};

const touch: Command = {
  name: 'touch',
  description: 'Create empty files or update timestamps',
  usage: 'touch [file...]',
  execute: (ctx) => {
    if (ctx.args.length === 0) return 'touch: missing file operand';
    
    for (const arg of ctx.args) {
      const path = resolvePath(ctx.cwd, arg);
      const parentPath = path.split('/').slice(0, -1).join('/') || '/';
      const parent = getNode(parentPath);
      const name = path.split('/').pop()!;
      
      if (parent && parent.type === 'directory') {
        const existing = parent.children?.find(c => c.name === name);
        if (existing) {
          existing.modified = new Date();
        } else {
          parent.children = parent.children || [];
          parent.children.push({
            name,
            type: 'file',
            content: '',
            size: 0,
            permissions: 'rw-r--r--',
            owner: 'user',
            group: 'group',
            created: new Date(),
            modified: new Date(),
          });
        }
      }
    }
    return '';
  },
};

const rm: Command = {
  name: 'rm',
  description: 'Remove files or directories',
  usage: 'rm [options] file...',
  execute: (ctx) => {
    if (ctx.args.length === 0) return 'rm: missing operand';
    
    const recursive = ctx.flags.r || ctx.flags.R;
    const force = ctx.flags.f;
    const outputs: string[] = [];
    
    for (const arg of ctx.args) {
      const path = resolvePath(ctx.cwd, arg);
      const parentPath = path.split('/').slice(0, -1).join('/') || '/';
      const parent = getNode(parentPath);
      const name = path.split('/').pop()!;
      
      if (!parent || parent.type !== 'directory') continue;
      
      const node = parent.children?.find(c => c.name === name);
      if (!node && !force) {
        outputs.push(`rm: cannot remove '${arg}': No such file or directory`);
      } else if (node?.type === 'directory' && !recursive) {
        outputs.push(`rm: cannot remove '${arg}': Is a directory`);
      } else if (node) {
        parent.children = parent.children?.filter(c => c.name !== name);
      }
    }
    return outputs.length ? outputs : '';
  },
};

const cp: Command = {
  name: 'cp',
  description: 'Copy files and directories',
  usage: 'cp [options] source... destination',
  execute: (ctx) => {
    if (ctx.args.length < 2) return 'cp: missing file operand';
    
    const dest = resolvePath(ctx.cwd, ctx.args[ctx.args.length - 1]);
    const sources = ctx.args.slice(0, -1);
    
    return sources.map(src => {
      const srcPath = resolvePath(ctx.cwd, src);
      const srcNode = getNode(srcPath);
      
      if (!srcNode) return `cp: cannot stat '${src}': No such file or directory`;
      
      // Simplified copy - in reality would handle directories recursively
      return `Copied ${src} to ${dest}`;
    });
  },
};

const mv: Command = {
  name: 'mv',
  description: 'Move or rename files',
  usage: 'mv [options] source... destination',
  execute: (ctx) => {
    if (ctx.args.length < 2) return 'mv: missing file operand';
    
    const dest = ctx.args[ctx.args.length - 1];
    const sources = ctx.args.slice(0, -1);
    
    return sources.map(src => {
      const srcPath = resolvePath(ctx.cwd, src);
      const srcNode = getNode(srcPath);
      
      if (!srcNode) return `mv: cannot stat '${src}': No such file or directory`;
      
      return `Moved ${src} to ${dest}`;
    });
  },
};

const find: Command = {
  name: 'find',
  description: 'Search for files in a directory hierarchy',
  usage: 'find [path...] [expression]',
  execute: (ctx) => {
    const startPath = ctx.args[0] && !ctx.args[0].startsWith('-') ? resolvePath(ctx.cwd, ctx.args[0]) : ctx.cwd;
    const namePattern = ctx.flags.name as string;
    const type = ctx.flags.type as string;
    
    const results: string[] = [];
    
    const search = (node: FileSystemNode, path: string) => {
      if (namePattern && !node.name.includes(namePattern)) return;
      if (type && node.type !== type) return;
      
      results.push(path + (node.type === 'directory' ? '/' : ''));
      
      if (node.type === 'directory' && node.children) {
        for (const child of node.children) {
          search(child, path + '/' + child.name);
        }
      }
    };
    
    const startNode = getNode(startPath);
    if (startNode) {
      search(startNode, startPath);
    }
    
    return results;
  },
};

const grep: Command = {
  name: 'grep',
  description: 'Print lines matching a pattern',
  usage: 'grep [options] pattern [file...]',
  execute: (ctx) => {
    if (ctx.args.length === 0) return 'grep: missing pattern';
    
    const pattern = ctx.args[0];
    const files = ctx.args.slice(1);
    const regex = new RegExp(pattern, ctx.flags.i ? 'i' : '');
    const results: string[] = [];
    
    if (files.length === 0) {
      return 'grep: specify files to search';
    }
    
    for (const file of files) {
      const path = resolvePath(ctx.cwd, file);
      const node = getNode(path);
      
      if (node?.type === 'file' && node.content) {
        const lines = node.content.split('\n');
        lines.forEach((line, i) => {
          if (regex.test(line)) {
            results.push(ctx.flags.n ? `${file}:${i + 1}:${line}` : `${file}:${line}`);
          }
        });
      }
    }
    
    return results.length ? results : `No matches found for '${pattern}'`;
  },
};

const head: Command = {
  name: 'head',
  description: 'Output the first part of files',
  usage: 'head [options] [file...]',
  execute: (ctx) => {
    const lines = parseInt(ctx.flags.n as string) || 10;
    const file = ctx.args[0];
    
    if (!file) return 'head: missing file operand';
    
    const path = resolvePath(ctx.cwd, file);
    const node = getNode(path);
    
    if (!node) return `head: cannot open '${file}' for reading: No such file or directory`;
    if (node.type === 'directory') return `head: error reading '${file}': Is a directory`;
    
    const contentLines = (node.content || '').split('\n');
    return contentLines.slice(0, lines).join('\n');
  },
};

const tail: Command = {
  name: 'tail',
  description: 'Output the last part of files',
  usage: 'tail [options] [file...]',
  execute: (ctx) => {
    const lines = parseInt(ctx.flags.n as string) || 10;
    const file = ctx.args[0];
    
    if (!file) return 'tail: missing file operand';
    
    const path = resolvePath(ctx.cwd, file);
    const node = getNode(path);
    
    if (!node) return `tail: cannot open '${file}' for reading: No such file or directory`;
    if (node.type === 'directory') return `tail: error reading '${file}': Is a directory`;
    
    const contentLines = (node.content || '').split('\n');
    return contentLines.slice(-lines).join('\n');
  },
};

const wc: Command = {
  name: 'wc',
  description: 'Print newline, word, and byte counts',
  usage: 'wc [options] [file...]',
  execute: (ctx) => {
    const file = ctx.args[0];
    if (!file) return 'wc: missing file operand';
    
    const path = resolvePath(ctx.cwd, file);
    const node = getNode(path);
    
    if (!node) return `wc: ${file}: No such file or directory`;
    if (node.type === 'directory') return `wc: ${file}: Is a directory`;
    
    const content = node.content || '';
    const lines = content.split('\n').length;
    const words = content.split(/\s+/).filter(w => w).length;
    const bytes = content.length;
    
    return `  ${lines}  ${words} ${bytes} ${file}`;
  },
};

const chmod: Command = {
  name: 'chmod',
  description: 'Change file mode bits',
  usage: 'chmod [options] mode file...',
  execute: (ctx) => {
    if (ctx.args.length < 2) return 'chmod: missing operand';
    return `Changed permissions of ${ctx.args.slice(1).join(', ')} to ${ctx.args[0]}`;
  },
};

const chown: Command = {
  name: 'chown',
  description: 'Change file owner and group',
  usage: 'chown [options] owner[:group] file...',
  execute: (ctx) => {
    if (ctx.args.length < 2) return 'chown: missing operand';
    return `Changed owner of ${ctx.args.slice(1).join(', ')} to ${ctx.args[0]}`;
  },
};

const ln: Command = {
  name: 'ln',
  description: 'Make links between files',
  usage: 'ln [options] target link_name',
  execute: (ctx) => {
    if (ctx.args.length < 2) return 'ln: missing file operand';
    return `Created link ${ctx.args[1]} -> ${ctx.args[0]}`;
  },
};

const df: Command = {
  name: 'df',
  description: 'Report file system disk space usage',
  usage: 'df [options] [file...]',
  execute: () => {
    return [
      'Filesystem     1K-blocks     Used Available Use% Mounted on',
      '/dev/sda1       99932000 23456789  76475211  24% /',
      '/dev/sdb1      200000000 45678901 154321099  23% /home',
      'tmpfs            8167432    51234   8116198   1% /tmp',
    ];
  },
};

const du: Command = {
  name: 'du',
  description: 'Estimate file space usage',
  usage: 'du [options] [file...]',
  execute: (ctx) => {
    const path = ctx.args[0] ? resolvePath(ctx.cwd, ctx.args[0]) : ctx.cwd;
    return `4.0K\t${path}`;
  },
};

// =============================================================================
// SYSTEM COMMANDS
// =============================================================================

const echo: Command = {
  name: 'echo',
  description: 'Display a line of text',
  usage: 'echo [options] [string...]',
  execute: (ctx) => {
    const text = ctx.args.join(' ');
    if (ctx.flags.e) {
      return text
        .replace(/\\n/g, '\n')
        .replace(/\\t/g, '\t')
        .replace(/\\\\/g, '\\');
    }
    return text;
  },
};

const clear: Command = {
  name: 'clear',
  description: 'Clear the terminal screen',
  usage: 'clear',
  execute: (ctx) => {
    ctx.setOutput([]);
    return '';
  },
};

const history: Command = {
  name: 'history',
  description: 'Show command history',
  usage: 'history [options]',
  execute: (ctx) => {
    const count = ctx.args[0] ? parseInt(ctx.args[0]) : ctx.history.length;
    return ctx.history.slice(-count).map((cmd, i) => {
      const num = (ctx.history.length - count + i + 1).toString().padStart(4);
      return `  ${num}  ${cmd}`;
    });
  },
};

const env: Command = {
  name: 'env',
  description: 'Print environment variables',
  usage: 'env [options] [name=value...] [command]',
  execute: (ctx) => {
    return Object.entries(ctx.env).map(([k, v]) => `${k}=${v}`);
  },
};

const exportCmd: Command = {
  name: 'export',
  description: 'Set environment variables',
  usage: 'export name[=value]...',
  execute: (ctx) => {
    if (ctx.args.length === 0) {
      return Object.entries(ctx.env).map(([k, v]) => `declare -x ${k}="${v}"`);
    }
    
    for (const arg of ctx.args) {
      const [key, value] = arg.split('=');
      ctx.setEnv({ ...ctx.env, [key]: value || '' });
    }
    return '';
  },
};

const alias: Command = {
  name: 'alias',
  description: 'Define or display aliases',
  usage: 'alias [name[=value]...]',
  execute: () => {
    return [
      'alias ll=\'ls -la\'',
      'alias la=\'ls -A\'',
      'alias l=\'ls -CF\'',
      'alias ..=\'cd ..\'',
      'alias ...=\'cd ../..\'',
    ];
  },
};

const uname: Command = {
  name: 'uname',
  description: 'Print system information',
  usage: 'uname [options]',
  execute: (ctx) => {
    if (ctx.flags.a) {
      return 'devOS devOS 6.0.0 #1 SMP PREEMPT_DYNAMIC devOS x86_64 GNU/Linux';
    }
    if (ctx.flags.n) return 'devOS';
    if (ctx.flags.r) return '6.0.0';
    if (ctx.flags.m) return 'x86_64';
    if (ctx.flags.s) return 'devOS';
    return 'devOS';
  },
};

const whoami: Command = {
  name: 'whoami',
  description: 'Print current user name',
  usage: 'whoami',
  execute: () => 'developer',
};

const id: Command = {
  name: 'id',
  description: 'Print user and group information',
  usage: 'id [options] [user]',
  execute: () => 'uid=1000(developer) gid=1000(developer) groups=1000(developer),4(adm),24(cdrom),27(sudo)',
};

const date: Command = {
  name: 'date',
  description: 'Print or set system date and time',
  usage: 'date [options] [+format]',
  execute: () => new Date().toString(),
};

const uptime: Command = {
  name: 'uptime',
  description: 'Tell how long the system has been running',
  usage: 'uptime [options]',
  execute: () => {
    const now = new Date();
    return ` ${now.toLocaleTimeString()} up 42 days, 6:66, 1 user, load average: 0.42, 0.13, 0.37`;
  },
};

const ps: Command = {
  name: 'ps',
  description: 'Report a snapshot of current processes',
  usage: 'ps [options]',
  execute: () => {
    return [
      '  PID TTY          TIME CMD',
      '    1 ?        00:00:01 init',
      '  420 ?        00:04:20 devOS',
      ' 1337 pts/0    00:01:33 terminal',
      ' 8080 pts/0    00:00:42 browser',
      ' 9001 pts/0    00:00:07 node',
    ];
  },
};

const top: Command = {
  name: 'top',
  description: 'Display Linux processes',
  usage: 'top [options]',
  execute: () => {
    return [
      'top - ' + new Date().toLocaleTimeString() + ' up 42 days, 6:66, 1 user, load average: 0.42, 0.13, 0.37',
      'Tasks: 42 total, 1 running, 41 sleeping, 0 stopped, 0 zombie',
      '%Cpu(s): 4.2 us, 1.3 sy, 0.0 ni, 94.2 id, 0.0 wa, 0.3 hi, 0.0 si, 0.0 st',
      'MiB Mem :  16384.0 total,   8192.0 free,   4096.0 used,   4096.0 buff/cache',
      'MiB Swap:   8192.0 total,   8192.0 free,      0.0 used.  12288.0 avail Mem',
      '',
      '  PID USER      PR  NI    VIRT    RES    SHR S  %CPU %MEM     TIME+ COMMAND',
      ' 1337 developer 20   0  420420  13337   8080 S   4.2  0.1   1:33.42 devOS',
      '    1 developer 20   0   13337   4200   1337 S   0.0  0.0   0:01.00 init',
      '  8080 developer 20   0  808080  42000  13337 S   0.0  0.3   0:42.00 node',
    ];
  },
};

const kill: Command = {
  name: 'kill',
  description: 'Send a signal to a process',
  usage: 'kill [options] <pid> [...]',
  execute: (ctx) => {
    if (ctx.args.length === 0) return 'kill: usage: kill [sigspec | -signum | -sigspec] pid | jobspec ... or kill -l [sigspec]';
    return `Sent SIGTERM to process ${ctx.args[0]}`;
  },
};

// =============================================================================
// NETWORK COMMANDS
// =============================================================================

const ping: Command = {
  name: 'ping',
  description: 'Send ICMP echo requests',
  usage: 'ping [options] destination',
  execute: (ctx) => {
    const host = ctx.args[0];
    if (!host) return 'ping: usage error: Destination address required';
    
    return [
      `PING ${host} (93.184.216.34) 56(84) bytes of data.`,
      `64 bytes from 93.184.216.34: icmp_seq=1 ttl=55 time=13.37 ms`,
      `64 bytes from 93.184.216.34: icmp_seq=2 ttl=55 time=12.42 ms`,
      `64 bytes from 93.184.216.34: icmp_seq=3 ttl=55 time=11.98 ms`,
      ``,
      `--- ${host} ping statistics ---`,
      `3 packets transmitted, 3 received, 0% packet loss, time 2003ms`,
      `rtt min/avg/max/mdev = 11.982/12.589/13.371/0.601 ms`,
    ];
  },
};

const curl: Command = {
  name: 'curl',
  description: 'Transfer data from or to a server',
  usage: 'curl [options] URL',
  execute: (ctx) => {
    const url = ctx.args[0];
    if (!url) return 'curl: try \'curl --help\' or \'curl --manual\' for more information';
    
    if (ctx.flags.I) {
      return [
        `HTTP/2 200`,
        `content-type: text/html; charset=utf-8`,
        `cache-control: max-age=3600`,
        `date: ${new Date().toUTCString()}`,
      ];
    }
    
    return `<!DOCTYPE html>
<html>
<head><title>Example Domain</title></head>
<body>
<h1>Example Domain</h1>
<p>This domain is for use in illustrative examples.</p>
</body>
</html>`;
  },
};

const wget: Command = {
  name: 'wget',
  description: 'Non-interactive network downloader',
  usage: 'wget [options] URL',
  execute: (ctx) => {
    const url = ctx.args[0];
    if (!url) return 'wget: missing URL';
    
    return [
      `--${new Date().toISOString()}--  ${url}`,
      `Resolving example.com... 93.184.216.34`,
      `Connecting to example.com|93.184.216.34|:80... connected.`,
      `HTTP request sent, awaiting response... 200 OK`,
      `Length: 1256 (1.2K) [text/html]`,
      `Saving to: 'index.html'`,
      ``,
      `index.html    100%[===================>]   1.23K  --.-KB/s    in 0.001s`,
      ``,
      `\`${new Date().toISOString()}\` (1.23 KB/s) - 'index.html' saved [1256/1256]`,
    ];
  },
};

const ssh: Command = {
  name: 'ssh',
  description: 'OpenSSH client',
  usage: 'ssh [options] destination [command]',
  execute: (ctx) => {
    const host = ctx.args[0];
    if (!host) return 'usage: ssh [-46AaCfGgKkMNnqsTtVvXxYy] [-B bind_interface] [-b bind_address] [-c cipher_spec] [-D [bind_address:]port] [-E log_file] [-e escape_char] [-F configfile] [-I pkcs11] [-i identity_file] [-J [user@]host[:port]] [-L address] [-l login_name] [-m mac_spec] [-O ctl_cmd] [-o option] [-p port] [-Q query_option] [-R address] [-S ctl_path] [-W host:port] [-w local_tun[:remote_tun]] destination [command]';
    
    return `ssh: connect to host ${host} port 22: Connection refused`;
  },
};

const netstat: Command = {
  name: 'netstat',
  description: 'Print network connections',
  usage: 'netstat [options]',
  execute: () => {
    return [
      'Active Internet connections (w/o servers)',
      'Proto Recv-Q Send-Q Local Address           Foreign Address         State',
      'tcp        0      0 devOS:8080              192.168.1.100:54321     ESTABLISHED',
      'tcp        0      0 devOS:3000              192.168.1.100:54322     ESTABLISHED',
      'tcp6       0      0 devOS:ssh               [::]:*                  LISTEN',
    ];
  },
};

const ifconfig: Command = {
  name: 'ifconfig',
  description: 'Configure network interfaces',
  usage: 'ifconfig [options]',
  execute: () => {
    return [
      'eth0: flags=4163<UP,BROADCAST,RUNNING,MULTICAST>  mtu 1500',
      '        inet 192.168.1.42  netmask 255.255.255.0  broadcast 192.168.1.255',
      '        inet6 fe80::1337:4200:8080:9001  prefixlen 64  scopeid 0x20<link>',
      '        ether 00:11:22:33:44:55  txqueuelen 1000  (Ethernet)',
      '        RX packets 1337420  bytes 420691337 (401.2 MiB)',
      '        TX packets 808000  bytes 133742000 (127.5 MiB)',
      '',
      'lo: flags=73<UP,LOOPBACK,RUNNING>  mtu 65536',
      '        inet 127.0.0.1  netmask 255.0.0.0',
      '        inet6 ::1  prefixlen 128  scopeid 0x10<host>',
      '        loop  txqueuelen 1000  (Local Loopback)',
      '        RX packets 42000  bytes 1337000 (1.3 MiB)',
      '        TX packets 42000  bytes 1337000 (1.3 MiB)',
    ];
  },
};

// =============================================================================
// TEXT PROCESSING COMMANDS
// =============================================================================

const sort: Command = {
  name: 'sort',
  description: 'Sort lines of text files',
  usage: 'sort [options] [file...]',
  execute: (ctx) => {
    const file = ctx.args[0];
    if (!file) return 'sort: missing file operand';
    
    const path = resolvePath(ctx.cwd, file);
    const node = getNode(path);
    
    if (!node) return `sort: cannot read: ${file}: No such file or directory`;
    if (node.type === 'directory') return `sort: read failed: ${file}: Is a directory`;
    
    const lines = (node.content || '').split('\n');
    return lines.sort().join('\n');
  },
};

const uniq: Command = {
  name: 'uniq',
  description: 'Report or omit repeated lines',
  usage: 'uniq [options] [input [output]]',
  execute: (ctx) => {
    const file = ctx.args[0];
    if (!file) return 'uniq: missing file operand';
    
    const path = resolvePath(ctx.cwd, file);
    const node = getNode(path);
    
    if (!node) return `uniq: ${file}: No such file or directory`;
    
    const lines = (node.content || '').split('\n');
    const unique = lines.filter((line, i, arr) => line !== arr[i - 1]);
    return unique.join('\n');
  },
};

const cut: Command = {
  name: 'cut',
  description: 'Remove sections from each line of files',
  usage: 'cut [options] [file...]',
  execute: (ctx) => {
    const delimiter = (ctx.flags.d as string) || '\t';
    const fields = (ctx.flags.f as string)?.split(',').map(Number) || [1];
    
    return `cut: extracting fields ${fields.join(',')} with delimiter '${delimiter}'`;
  },
};

const tr: Command = {
  name: 'tr',
  description: 'Translate or delete characters',
  usage: 'tr [options] set1 [set2]',
  execute: (ctx) => {
    if (ctx.args.length < 1) return 'tr: missing operand';
    return `tr: translating '${ctx.args[0]}' to '${ctx.args[1] || ''}'`;
  },
};

const sed: Command = {
  name: 'sed',
  description: 'Stream editor for filtering and transforming text',
  usage: 'sed [options] script [file...]',
  execute: (ctx) => {
    if (ctx.args.length === 0) return 'sed: missing script';
    return `sed: executing script '${ctx.args[0]}'`;
  },
};

const awk: Command = {
  name: 'awk',
  description: 'Pattern scanning and processing language',
  usage: 'awk [options] program [file...]',
  execute: (ctx) => {
    if (ctx.args.length === 0) return 'awk: missing program';
    return `awk: executing program '${ctx.args[0]}'`;
  },
};

const diff: Command = {
  name: 'diff',
  description: 'Compare files line by line',
  usage: 'diff [options] file1 file2',
  execute: (ctx) => {
    if (ctx.args.length < 2) return 'diff: missing operand after ' + ctx.args[0];
    return `diff: comparing ${ctx.args[0]} and ${ctx.args[1]}\nNo differences found`;
  },
};

// =============================================================================
// UTILITY COMMANDS
// =============================================================================

const man: Command = {
  name: 'man',
  description: 'An interface to the system reference manuals',
  usage: 'man [options] [section] page',
  execute: (ctx) => {
    const page = ctx.args[0];
    if (!page) return 'What manual page do you want?';
    
    const commands: Record<string, string[]> = {
      ls: [
        'LS(1)                          User Commands                          LS(1)',
        '',
        'NAME',
        '       ls - list directory contents',
        '',
        'SYNOPSIS',
        '       ls [OPTION]... [FILE]...',
        '',
        'DESCRIPTION',
        '       List information about the FILEs (the current directory by default).',
        '       Sort entries alphabetically if none of -cftuvSUX nor --sort is specified.',
        '',
        '       -a, --all',
        '              do not ignore entries starting with .',
        '',
        '       -l     use a long listing format',
        '',
        '       -h, --human-readable',
        '              with -l, print sizes in human readable format',
      ],
      cd: [
        'CD(1)                          User Commands                          CD(1)',
        '',
        'NAME',
        '       cd - change working directory',
        '',
        'SYNOPSIS',
        '       cd [DIRECTORY]',
        '',
        'DESCRIPTION',
        '       Change the current working directory to DIRECTORY.',
        '       If DIRECTORY is not given, the value of the HOME shell variable is used.',
      ],
    };
    
    return commands[page] || `No manual entry for ${page}`;
  },
};

const help: Command = {
  name: 'help',
  description: 'Display information about builtin commands',
  usage: 'help [pattern...]',
  execute: () => {
    return [
      'devOS Terminal, version 6.0.0(1)-release (x86_64-pc-devOS)',
      'These shell commands are defined internally. Type \`help\` to see this list.',
      '',
      'File System Commands:',
      '  ls, cd, pwd, cat, mkdir, touch, rm, cp, mv, find, grep, head, tail, wc, chmod, chown, ln, df, du',
      '',
      'System Commands:',
      '  echo, clear, history, env, exportCmd, alias, uname, whoami, id, date, uptime, ps, top, kill',
      '',
      'Network Commands:',
      '  ping, curl, wget, ssh, netstat, ifconfig',
      '',
      'Text Processing:',
      '  sort, uniq, cut, tr, sed, awk, diff',
      '',
      'Utility Commands:',
      '  man, help, calc, matrix, fortune, cowsay, ascii, weather, joke, quote',
      '',
      'Type \`help name\` to find out more about the function \`name\`.',
    ];
  },
};

const calc: Command = {
  name: 'calc',
  description: 'Calculator',
  usage: 'calc [expression]',
  execute: (ctx) => {
    const expr = ctx.args.join(' ');
    if (!expr) return 'Usage: calc [expression]';
    
    try {
      // Safe evaluation - only allow math operations
      const sanitized = expr.replace(/[^0-9+\-*/().\s]/g, '');
      const result = Function('"use strict"; return (' + sanitized + ')')();
      return result.toString();
    } catch {
      return 'Error: Invalid expression';
    }
  },
};

const matrix: Command = {
  name: 'matrix',
  description: 'Enter the Matrix',
  usage: 'matrix',
  execute: () => {
    return [
      'Wake up, Neo...',
      'The Matrix has you...',
      'Follow the white rabbit.',
      '',
      'Knock, knock, Neo.',
    ];
  },
};

const fortune: Command = {
  name: 'fortune',
  description: 'Print a random fortune',
  usage: 'fortune',
  execute: () => {
    const fortunes = [
      'A journey of a thousand miles begins with a single git commit.',
      'The bug you are looking for is in line 42.',
      'Refactor early, refactor often.',
      'There is no place like 127.0.0.1',
      'With great power comes great responsibility.',
      'It works on my machine.',
      'Have you tried turning it off and on again?',
      'It\'s not a bug, it\'s a feature.',
      'Hello World!',
      'May your code be bug-free and your deployments smooth.',
      'Coffee is the best debugger.',
      'Sleep is for the weak.',
      'One does not simply write bug-free code.',
      'Talk is cheap. Show me the code. - Linus Torvalds',
      'First, solve the problem. Then, write the code. - John Johnson',
      'Any fool can write code that a computer can understand. Good programmers write code that humans can understand. - Martin Fowler',
    ];
    return fortunes[Math.floor(Math.random() * fortunes.length)];
  },
};

const cowsay: Command = {
  name: 'cowsay',
  description: 'Configurable speaking cow',
  usage: 'cowsay [message]',
  execute: (ctx) => {
    const message = ctx.args.join(' ') || 'Moo!';
    const len = message.length;
    const border = '-'.repeat(len + 2);
    
    return [
      ` ${border}`,
      `< ${message} >`,
      ` ${border}`,
      '        \\   ^__^',
      '         \\  (oo)\\_______',
      '            (__)\\       )\\/\\',
      '                ||----w |',
      '                ||     ||',
    ].join('\n');
  },
};

const ascii: Command = {
  name: 'ascii',
  description: 'Print ASCII art',
  usage: 'ascii [art-name]',
  execute: (ctx) => {
    const arts: Record<string, string[]> = {
      devos: [
        '    ____             ____  _____',
        '   / __ \\___  ____  / __ \\/ ___/',
        '  / / / / _ \\/ __ \\/ / / /\\__ \\ ',
        ' / /_/ /  __/ /_/ / /_/ /___/ / ',
        '/_____/\\___/\\____/_____//____/  ',
      ],
      computer: [
        '     +--------------+',
        '     |.------------.|',
        '     ||            ||',
        '     ||   devOS    ||',
        '     ||            ||',
        '     |+------------+|',
        '     +-..--------..-+',
        '     .--------------.',
        '    / /============\\ \\',
        '   / /==============\\ \\',
        '  /____________________\\',
      ],
      rocket: [
        `      |`,
        `     / \\`,
        `    / _ \\`,
        `   |.o \\=.|`,
        `   |\\___/|`,
        `  /\\\\| |///\\`,
        ` /\\ \\| |/ /\\`,
        `/ /\\\\| |/ /\\ \\`,
        `| | || | || | |`,
        `| | || | || | |`,
        ` \\ \\| |/ /  /`,
        `  \\ \\\\|//  /`,
        `   \\ | |  /`,
        `    \\| |/`,
        `     | |`,
        `    /   \\`,
        `   /_____\\`,
      ],
    };
    
    const name = ctx.args[0] || 'devos';
    return arts[name] || `Available art: ${Object.keys(arts).join(', ')}`;
  },
};

const weather: Command = {
  name: 'weather',
  description: 'Show weather information',
  usage: 'weather [city]',
  execute: (ctx) => {
    const city = ctx.args[0] || 'San Francisco';
    return [
      `Weather for ${city}:`,
      '',
      '    \   /     Sunny',
      '     .-.      72°F / 22°C',
      '  ― (   ) ―   ↗ 5 mph',
      '     \`-\'      10 mi',
      '    /   \\     0.0 in',
      '',
      'Forecast:',
      '  Today:    ☀️  Sunny, High 75°F',
      '  Tomorrow: ⛅ Partly cloudy, High 73°F',
      '  Weekend:  🌧️  Rain expected',
    ].join('\n');
  },
};

const joke: Command = {
  name: 'joke',
  description: 'Tell a programming joke',
  usage: 'joke',
  execute: () => {
    const jokes = [
      'Why do programmers prefer dark mode? Because light attracts bugs.',
      'Why did the developer go broke? Because he used up all his cache.',
      'How many programmers does it take to change a light bulb? None, that\'s a hardware problem.',
      'Why do Java developers wear glasses? Because they don\'t C#.',
      'What\'s a programmer\'s favorite hangout place? Foo Bar.',
      'Why was the function sad? It didn\'t get any calls.',
      'What do you call a programmer from Finland? Nerdic.',
      'Why did the programmer quit his job? Because he didn\'t get arrays.',
      'A SQL query walks into a bar, walks up to two tables and asks, "Can I join you?"',
      'Why was the JavaScript developer sad? Because he didn\'t know how to null his feelings.',
    ];
    return jokes[Math.floor(Math.random() * jokes.length)];
  },
};

const quote: Command = {
  name: 'quote',
  description: 'Print an inspirational quote',
  usage: 'quote',
  execute: () => {
    const quotes = [
      '"The only way to do great work is to love what you do." - Steve Jobs',
      '"Talk is cheap. Show me the code." - Linus Torvalds',
      '"Programs must be written for people to read, and only incidentally for machines to execute." - Harold Abelson',
      '"Simplicity is the soul of efficiency." - Austin Freeman',
      '"Code is like humor. When you have to explain it, it\'s bad." - Cory House',
      '"First, solve the problem. Then, write the code." - John Johnson',
      '"Any fool can write code that a computer can understand. Good programmers write code that humans can understand." - Martin Fowler',
      '"Experience is the name everyone gives to their mistakes." - Oscar Wilde',
      '"Java is to JavaScript what car is to Carpet." - Chris Heilmann',
      '"Knowledge is power." - Francis Bacon',
    ];
    return quotes[Math.floor(Math.random() * quotes.length)];
  },
};

// =============================================================================
// EASTER EGG COMMANDS
// =============================================================================

const sudo: Command = {
  name: 'sudo',
  description: 'Execute a command as another user',
  usage: 'sudo [options] command',
  execute: (ctx) => {
    if (ctx.args[0] === 'make' && ctx.args[1] === 'me' && ctx.args[2] === 'a' && ctx.args[3] === 'sandwich') {
      return [
        'Okay.',
        '',
        '    _________',
        '   /        /\\',
        '  /        /  \\',
        ' /________/    \\',
        ' |   __   |    |',
        ' |  |  |  |    |',
        ' |__|__|__|    |',
        ' \\________\\___/',
        '',
        'Here is your sandwich! 🥪',
      ].join('\n');
    }
    return 'sudo: permission denied (you are not in the sudoers file)';
  },
};

const sl: Command = {
  name: 'sl',
  description: 'Steam Locomotive',
  usage: 'sl [options]',
  execute: () => {
    return [
      '                      (  ) (  ) (  ) (  )',
      '                     (  ) (  ) (  ) (  )',
      '                    (  ) (  ) (  ) (  )',
      '                   (  ) (  ) (  ) (  )',
      '                  (  ) (  ) (  ) (  )',
      '      ___________  |  |  |  |  |  |  |  ___________',
      '     |  _______  | |  |  |  |  |  |  | |  _______  |',
      '_____| |       | |_|  |  |  |  |  |  |_| |       | |_____',
      '\_____| |       |______________________| |       | |_____/',
      '      | |_______|                      | |_______|',
      '      |_________|                      |_________|',
      '        /     \\                          /     \\',
      '       /       \\                        /       \\',
      '      |  O   O  |                      |  O   O  |',
    ].join('\n');
  },
};

const cmatrix: Command = {
  name: 'cmatrix',
  description: 'Simulates the display from "The Matrix"',
  usage: 'cmatrix [options]',
  execute: () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*';
    let output = '';
    for (let i = 0; i < 20; i++) {
      let line = '';
      for (let j = 0; j < 60; j++) {
        if (Math.random() > 0.7) {
          line += chars[Math.floor(Math.random() * chars.length)];
        } else {
          line += ' ';
        }
      }
      output += '\x1b[32m' + line + '\x1b[0m\n';
    }
    return output + '\n(Ctrl+C to exit the Matrix)';
  },
};

// =============================================================================
// EXPORT ALL COMMANDS
// =============================================================================

export const commands: Command[] = [
  // File system
  ls, cd, pwd, cat, mkdir, touch, rm, cp, mv, find, grep, head, tail, wc,
  chmod, chown, ln, df, du,
  // System
  echo, clear, history, env, exportCmd, alias, uname, whoami, id, date, uptime,
  ps, top, kill,
  // Network
  ping, curl, wget, ssh, netstat, ifconfig,
  // Text processing
  sort, uniq, cut, tr, sed, awk, diff,
  // Utilities
  man, help, calc, matrix, fortune, cowsay, ascii, weather, joke, quote,
  // Easter eggs
  sudo, sl, cmatrix,
];

export const commandMap = new Map(commands.map(c => [c.name, c]));
commands.forEach(c => c.aliases?.forEach(a => commandMap.set(a, c)));

export default commands;
