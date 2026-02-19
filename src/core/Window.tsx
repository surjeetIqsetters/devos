/**
 * devOS Window Component
 * Draggable, resizable window with glassmorphism styling
 */

import React, { useRef, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Rnd } from 'react-rnd';
import { 
  X, 
  Minus, 
  Maximize2, 
  Minimize2,
  GripVertical 
} from 'lucide-react';
import type { WindowState } from '@/types';
import { apps } from './apps';

interface WindowProps {
  window: WindowState;
  onFocus: () => void;
  onClose: () => void;
  onMinimize: () => void;
  onMaximize: () => void;
  onRestore: () => void;
  onDrag: (x: number, y: number) => void;
  onResize: (width: number, height: number) => void;
  isOpening?: boolean;
  isMinimizing?: boolean;
}

export const Window: React.FC<WindowProps> = ({
  window: win,
  onFocus,
  onClose,
  onMinimize,
  onMaximize,
  onRestore,
  onDrag,
  onResize,
  isOpening = false,
  isMinimizing = false,
}) => {
  const rndRef = useRef<Rnd>(null);
  const [, setIsDragging] = useState(false);
  const [, setIsResizing] = useState(false);
  
  const app = apps.find((a) => a.id === win.appId);
  const ContentComponent = app?.component;

  const handleDragStart = useCallback(() => {
    setIsDragging(true);
    onFocus();
  }, [onFocus]);

  const handleDragStop = useCallback((_: unknown, data: { x: number; y: number }) => {
    setIsDragging(false);
    onDrag(data.x, data.y);
  }, [onDrag]);

  const handleResizeStart = useCallback(() => {
    setIsResizing(true);
    onFocus();
  }, [onFocus]);

  const handleResizeStop = useCallback((_: unknown, __: unknown, ref: HTMLElement) => {
    setIsResizing(false);
    onResize(ref.offsetWidth, ref.offsetHeight);
  }, [onResize]);

  const handleWindowClick = useCallback(() => {
    onFocus();
  }, [onFocus]);

  if (win.isMinimized) {
    return null;
  }

  return (
    <Rnd
      ref={rndRef}
      default={{
        x: win.x,
        y: win.y,
        width: win.width,
        height: win.height,
      }}
      position={{ x: win.x, y: win.y }}
      size={{ width: win.width, height: win.height }}
      minWidth={win.minWidth}
      minHeight={win.minHeight}
      maxWidth={win.isMaximized ? '100%' : undefined}
      maxHeight={win.isMaximized ? '100%' : undefined}
      onDragStart={handleDragStart}
      onDragStop={handleDragStop}
      onResizeStart={handleResizeStart}
      onResizeStop={handleResizeStop}
      dragHandleClassName="window-titlebar"
      resizeHandleClasses={{
        bottomRight: 'window-resize-handle',
      }}
      enableResizing={!win.isMaximized}
      disableDragging={win.isMaximized}
      style={{
        zIndex: win.zIndex,
      }}
    >
      <motion.div
        className={`
          relative w-full h-full flex flex-col
          bg-[rgba(17,20,26,0.72)]
          border border-[rgba(255,255,255,0.08)]
          overflow-hidden
          ${win.isFocused ? 'shadow-[0_24px_70px_rgba(0,0,0,0.55)]' : 'shadow-[0_16px_48px_rgba(0,0,0,0.4)]'}
        `}
        style={{
          borderRadius: '18px',
          backdropFilter: 'blur(20px) saturate(180%)',
          WebkitBackdropFilter: 'blur(20px) saturate(180%)',
        }}
        initial={{ 
          opacity: 0, 
          scale: isOpening ? 0.5 : 0.96,
          x: isOpening ? 0 : undefined,
          y: isOpening ? 0 : 10,
        }}
        animate={{ 
          opacity: win.isMinimized ? 0 : (win.isFocused ? 1 : 0.92), 
          scale: win.isMinimized ? 0.5 : (win.isFocused ? 1 : 0.998),
          y: win.isMinimized ? 0 : 0,
        }}
        exit={{
          opacity: 0,
          scale: 0.5,
          transition: { duration: 0.25 }
        }}
        transition={{
          duration: win.isMinimized ? 0.3 : 0.28,
          ease: [0.22, 0.61, 0.35, 1],
        }}
        onClick={handleWindowClick}
        layout
      >
        {/* Top Accent Line */}
        <motion.div
          className="absolute top-0 left-4 right-4 h-[2px] z-10"
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(123,108,255,0.9), transparent)',
          }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.32, ease: [0.22, 0.61, 0.35, 1] }}
        />

        {/* Title Bar */}
        <div 
          className="window-titlebar flex items-center justify-between h-10 px-3 select-none cursor-default"
          onDoubleClick={win.isMaximized ? onRestore : onMaximize}
        >
          {/* Window Controls (Left) */}
          <div className="flex items-center gap-2">
            <motion.button
              className="w-3 h-3 rounded-full bg-[#ff5f57] flex items-center justify-center"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={onClose}
            >
              <X className="w-2 h-2 text-[#4d0000] opacity-0 hover:opacity-100" />
            </motion.button>
            <motion.button
              className="w-3 h-3 rounded-full bg-[#febc2e] flex items-center justify-center"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={onMinimize}
            >
              <Minus className="w-2 h-2 text-[#995700] opacity-0 hover:opacity-100" />
            </motion.button>
            <motion.button
              className="w-3 h-3 rounded-full bg-[#28c840] flex items-center justify-center"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={win.isMaximized ? onRestore : onMaximize}
            >
              {win.isMaximized ? (
                <Minimize2 className="w-2 h-2 text-[#006500] opacity-0 hover:opacity-100" />
              ) : (
                <Maximize2 className="w-2 h-2 text-[#006500] opacity-0 hover:opacity-100" />
              )}
            </motion.button>
          </div>

          {/* Window Title (Center) */}
          <div className="absolute left-1/2 -translate-x-1/2 text-sm font-medium text-[#F2F4F8]">
            {win.title}
          </div>

          {/* Spacer (Right) */}
          <div className="w-16" />
        </div>

        {/* Window Content */}
        <div 
          className="flex-1 overflow-auto min-h-0"
          style={{
            overscrollBehavior: 'contain',
          }}
        >
          {ContentComponent && (
            <ContentComponent windowId={win.id} />
          )}
        </div>

        {/* Resize Handle (Bottom Right) */}
        {!win.isMaximized && (
          <div 
            className="window-resize-handle absolute bottom-1 right-1 w-4 h-4 cursor-se-resize flex items-end justify-end opacity-30 hover:opacity-60 transition-opacity"
          >
            <GripVertical className="w-3 h-3 text-[#A6AEBC] rotate-45" />
          </div>
        )}
      </motion.div>
    </Rnd>
  );
};
