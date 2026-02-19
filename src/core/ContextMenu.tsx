/**
 * devOS Context Menu Component
 * Right-click context menu for desktop and other elements
 */

import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FolderPlus, 
  FileText, 
  Terminal, 
  Settings, 
  RefreshCw, 
  Info,
  Image,
  Monitor
} from 'lucide-react';
import { useOSStore } from './store';

interface ContextMenuItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  shortcut?: string;
  disabled?: boolean;
  separator?: boolean;
  action?: () => void;
}

const desktopMenuItems: ContextMenuItem[] = [
  {
    id: 'new-folder',
    label: 'New Folder',
    icon: <FolderPlus className="w-4 h-4" />,
    shortcut: '⇧⌘N',
    action: () => {
      const { addNotification } = useOSStore.getState();
      addNotification({
        title: 'New Folder',
        message: 'Creating a new folder is not implemented in this demo.',
        type: 'info',
      });
    },
  },
  {
    id: 'new-file',
    label: 'New File',
    icon: <FileText className="w-4 h-4" />,
    shortcut: '⌘N',
    action: () => {},
  },
  {
    id: 'sep-1',
    label: '',
    separator: true,
  },
  {
    id: 'change-wallpaper',
    label: 'Change Wallpaper...',
    icon: <Image className="w-4 h-4" />,
    action: () => {
      const { addNotification } = useOSStore.getState();
      addNotification({
        title: 'Wallpaper',
        message: 'Wallpaper settings would open here.',
        type: 'info',
      });
    },
  },
  {
    id: 'display-settings',
    label: 'Display Settings',
    icon: <Monitor className="w-4 h-4" />,
    action: () => {
      const settingsApp = useOSStore.getState().apps.find((a) => a.id === 'settings');
      if (settingsApp) {
        const { openWindow } = useOSStore.getState();
        openWindow(settingsApp);
      }
    },
  },
  {
    id: 'sep-2',
    label: '',
    separator: true,
  },
  {
    id: 'open-terminal',
    label: 'Open Terminal',
    icon: <Terminal className="w-4 h-4" />,
    action: () => {
      const terminalApp = useOSStore.getState().apps.find((a) => a.id === 'terminal');
      if (terminalApp) {
        const { openWindow } = useOSStore.getState();
        openWindow(terminalApp);
      }
    },
  },
  {
    id: 'system-settings',
    label: 'System Settings',
    icon: <Settings className="w-4 h-4" />,
    shortcut: '⌘,',
    action: () => {
      const settingsApp = useOSStore.getState().apps.find((a) => a.id === 'settings');
      if (settingsApp) {
        const { openWindow } = useOSStore.getState();
        openWindow(settingsApp);
      }
    },
  },
  {
    id: 'sep-3',
    label: '',
    separator: true,
  },
  {
    id: 'refresh',
    label: 'Refresh',
    icon: <RefreshCw className="w-4 h-4" />,
    shortcut: '⌘R',
    action: () => {
      window.location.reload();
    },
  },
  {
    id: 'about',
    label: 'About devOS',
    icon: <Info className="w-4 h-4" />,
    action: () => {
      const aboutApp = useOSStore.getState().apps.find((a) => a.id === 'about');
      if (aboutApp) {
        const { openWindow } = useOSStore.getState();
        openWindow(aboutApp);
      }
    },
  },
];

export const ContextMenu: React.FC = () => {
  const { 
    isContextMenuOpen, 
    contextMenuX, 
    contextMenuY, 
    contextMenuItems, 
    closeContextMenu 
  } = useOSStore();

  // Close on outside click
  useEffect(() => {
    const handleClick = () => closeContextMenu();
    if (isContextMenuOpen) {
      window.addEventListener('click', handleClick);
      return () => window.removeEventListener('click', handleClick);
    }
  }, [isContextMenuOpen, closeContextMenu]);

  // Close on escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeContextMenu();
      }
    };
    if (isContextMenuOpen) {
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [isContextMenuOpen, closeContextMenu]);

  // Use provided items or default desktop menu
  const menuItems = contextMenuItems.length > 0 ? contextMenuItems : desktopMenuItems;

  // Adjust position to keep menu on screen
  const adjustedX = Math.min(contextMenuX, window.innerWidth - 220);
  const adjustedY = Math.min(contextMenuY, window.innerHeight - 300);

  return (
    <AnimatePresence>
      {isContextMenuOpen && (
        <motion.div
          className="fixed z-[800] py-1 min-w-[200px]"
          style={{
            left: adjustedX,
            top: adjustedY,
            background: 'rgba(17, 20, 26, 0.95)',
            backdropFilter: 'blur(20px) saturate(180%)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: '10px',
            boxShadow: '0 16px 48px rgba(0,0,0,0.5)',
          }}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.1 }}
          onClick={(e) => e.stopPropagation()}
        >
          {menuItems.map((item) => (
            item.separator ? (
              <div key={item.id} className="my-1 h-px bg-white/10" />
            ) : (
              <button
                key={item.id}
                className={`
                  w-full px-3 py-2 flex items-center gap-3 text-left text-sm
                  ${item.disabled 
                    ? 'text-[#64748b] cursor-not-allowed' 
                    : 'text-[#F2F4F8] hover:bg-[#7B6CFF] hover:text-white'
                  }
                `}
                disabled={item.disabled}
                onClick={() => {
                  item.action?.();
                  closeContextMenu();
                }}
              >
                {item.icon && (
                  <span className="text-[#A6AEBC]">{item.icon}</span>
                )}
                <span className="flex-1">{item.label}</span>
                {item.shortcut && (
                  <span className="text-xs opacity-50">{item.shortcut}</span>
                )}
              </button>
            )
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
