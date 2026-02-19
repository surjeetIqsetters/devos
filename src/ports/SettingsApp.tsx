/**
 * Settings App - Port 3008
 * OS settings and preferences
 */

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Palette, 
  Volume2, 
  VolumeX, 
  Monitor, 
  Layout,
  Clock,
  RotateCcw
} from 'lucide-react';
import { useOSStore } from '@/core/store';
import { themes } from '@/core/design-system';
import type { ThemeMode } from '@/types';

export const SettingsApp: React.FC = () => {
  const { settings, updateSettings, resetSettings, addNotification } = useOSStore();

  const handleThemeChange = (theme: ThemeMode) => {
    updateSettings({ theme });
    addNotification({
      title: 'Theme Updated',
      message: `Switched to ${themes[theme].name} theme`,
      type: 'success',
      duration: 2000,
    });
  };

  const handleReset = () => {
    resetSettings();
    addNotification({
      title: 'Settings Reset',
      message: 'All settings have been restored to defaults',
      type: 'info',
      duration: 3000,
    });
  };

  return (
    <div className="p-6 h-full overflow-auto">
      {/* Header */}
      <motion.div
        className="flex items-center justify-between mb-8"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div>
          <h1 className="text-2xl font-bold text-[#F2F4F8] mb-2">Settings</h1>
          <p className="text-[#A6AEBC]">
            Customize your devOS experience
          </p>
        </div>
        <button
          onClick={handleReset}
          className="flex items-center gap-2 px-4 py-2 text-sm text-[#A6AEBC] hover:text-[#F2F4F8] bg-white/5 hover:bg-white/10 rounded-lg transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
          Reset All
        </button>
      </motion.div>

      <div className="space-y-6">
        {/* Appearance Section */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.4 }}
        >
          <div className="flex items-center gap-2 mb-4">
            <Palette className="w-5 h-5 text-[#7B6CFF]" />
            <h2 className="text-lg font-semibold text-[#F2F4F8]">Appearance</h2>
          </div>

          <div className="p-5 rounded-xl bg-white/[0.03] border border-white/5">
            <label className="block text-sm text-[#A6AEBC] mb-3">
              Theme
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {(Object.keys(themes) as ThemeMode[]).map((themeId) => (
                <button
                  key={themeId}
                  onClick={() => handleThemeChange(themeId)}
                  className={`
                    p-3 rounded-lg border transition-all text-left
                    ${settings.theme === themeId
                      ? 'border-[#7B6CFF] bg-[#7B6CFF]/10'
                      : 'border-white/10 hover:border-white/20'
                    }
                  `}
                >
                  <div
                    className="w-full h-8 rounded mb-2"
                    style={{ background: themes[themeId].colors.background.primary }}
                  />
                  <span className="text-sm text-[#F2F4F8]">{themes[themeId].name}</span>
                </button>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Sound Section */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
        >
          <div className="flex items-center gap-2 mb-4">
            {settings.soundEnabled ? (
              <Volume2 className="w-5 h-5 text-[#7B6CFF]" />
            ) : (
              <VolumeX className="w-5 h-5 text-[#64748b]" />
            )}
            <h2 className="text-lg font-semibold text-[#F2F4F8]">Sound</h2>
          </div>

          <div className="p-5 rounded-xl bg-white/[0.03] border border-white/5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <label className="block text-sm text-[#F2F4F8]">Sound Effects</label>
                <p className="text-xs text-[#64748b]">Play sounds for interactions</p>
              </div>
              <button
                onClick={() => updateSettings({ soundEnabled: !settings.soundEnabled })}
                className={`
                  w-12 h-6 rounded-full transition-colors relative
                  ${settings.soundEnabled ? 'bg-[#7B6CFF]' : 'bg-white/10'}
                `}
              >
                <div
                  className={`
                    absolute top-1 w-4 h-4 rounded-full bg-white transition-transform
                    ${settings.soundEnabled ? 'left-7' : 'left-1'}
                  `}
                />
              </button>
            </div>
          </div>
        </motion.section>

        {/* Animation Section */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.4 }}
        >
          <div className="flex items-center gap-2 mb-4">
            <Monitor className="w-5 h-5 text-[#7B6CFF]" />
            <h2 className="text-lg font-semibold text-[#F2F4F8]">Animation</h2>
          </div>

          <div className="p-5 rounded-xl bg-white/[0.03] border border-white/5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <label className="block text-sm text-[#F2F4F8]">Animations</label>
                <p className="text-xs text-[#64748b]">Enable window animations</p>
              </div>
              <button
                onClick={() => updateSettings({ animationsEnabled: !settings.animationsEnabled })}
                className={`
                  w-12 h-6 rounded-full transition-colors relative
                  ${settings.animationsEnabled ? 'bg-[#7B6CFF]' : 'bg-white/10'}
                `}
              >
                <div
                  className={`
                    absolute top-1 w-4 h-4 rounded-full bg-white transition-transform
                    ${settings.animationsEnabled ? 'left-7' : 'left-1'}
                  `}
                />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <label className="block text-sm text-[#F2F4F8]">Reduced Motion</label>
                <p className="text-xs text-[#64748b]">Minimize animations for accessibility</p>
              </div>
              <button
                onClick={() => updateSettings({ reducedMotion: !settings.reducedMotion })}
                className={`
                  w-12 h-6 rounded-full transition-colors relative
                  ${settings.reducedMotion ? 'bg-[#7B6CFF]' : 'bg-white/10'}
                `}
              >
                <div
                  className={`
                    absolute top-1 w-4 h-4 rounded-full bg-white transition-transform
                    ${settings.reducedMotion ? 'left-7' : 'left-1'}
                  `}
                />
              </button>
            </div>
          </div>
        </motion.section>

        {/* Dock Section */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.4 }}
        >
          <div className="flex items-center gap-2 mb-4">
            <Layout className="w-5 h-5 text-[#7B6CFF]" />
            <h2 className="text-lg font-semibold text-[#F2F4F8]">Dock</h2>
          </div>

          <div className="p-5 rounded-xl bg-white/[0.03] border border-white/5 space-y-4">
            <div>
              <label className="block text-sm text-[#A6AEBC] mb-2">Position</label>
              <div className="flex gap-2">
                {(['bottom', 'left', 'right'] as const).map((pos) => (
                  <button
                    key={pos}
                    onClick={() => updateSettings({ dockPosition: pos })}
                    className={`
                      px-4 py-2 text-sm rounded-lg capitalize transition-colors
                      ${settings.dockPosition === pos
                        ? 'bg-[#7B6CFF] text-white'
                        : 'bg-white/5 text-[#A6AEBC] hover:bg-white/10'
                      }
                    `}
                  >
                    {pos}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm text-[#A6AEBC] mb-2">Size</label>
              <div className="flex gap-2">
                {(['small', 'medium', 'large'] as const).map((size) => (
                  <button
                    key={size}
                    onClick={() => updateSettings({ dockSize: size })}
                    className={`
                      px-4 py-2 text-sm rounded-lg capitalize transition-colors
                      ${settings.dockSize === size
                        ? 'bg-[#7B6CFF] text-white'
                        : 'bg-white/5 text-[#A6AEBC] hover:bg-white/10'
                      }
                    `}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <label className="block text-sm text-[#F2F4F8]">Auto-hide</label>
                <p className="text-xs text-[#64748b]">Hide dock when not in use</p>
              </div>
              <button
                onClick={() => updateSettings({ autoHideDock: !settings.autoHideDock })}
                className={`
                  w-12 h-6 rounded-full transition-colors relative
                  ${settings.autoHideDock ? 'bg-[#7B6CFF]' : 'bg-white/10'}
                `}
              >
                <div
                  className={`
                    absolute top-1 w-4 h-4 rounded-full bg-white transition-transform
                    ${settings.autoHideDock ? 'left-7' : 'left-1'}
                  `}
                />
              </button>
            </div>
          </div>
        </motion.section>

        {/* Clock Section */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.4 }}
        >
          <div className="flex items-center gap-2 mb-4">
            <Clock className="w-5 h-5 text-[#7B6CFF]" />
            <h2 className="text-lg font-semibold text-[#F2F4F8]">Clock</h2>
          </div>

          <div className="p-5 rounded-xl bg-white/[0.03] border border-white/5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <label className="block text-sm text-[#F2F4F8]">Show Clock</label>
                <p className="text-xs text-[#64748b]">Display time in menu bar</p>
              </div>
              <button
                onClick={() => updateSettings({ showClock: !settings.showClock })}
                className={`
                  w-12 h-6 rounded-full transition-colors relative
                  ${settings.showClock ? 'bg-[#7B6CFF]' : 'bg-white/10'}
                `}
              >
                <div
                  className={`
                    absolute top-1 w-4 h-4 rounded-full bg-white transition-transform
                    ${settings.showClock ? 'left-7' : 'left-1'}
                  `}
                />
              </button>
            </div>

            <div>
              <label className="block text-sm text-[#A6AEBC] mb-2">Format</label>
              <div className="flex gap-2">
                {(['12h', '24h'] as const).map((format) => (
                  <button
                    key={format}
                    onClick={() => updateSettings({ clockFormat: format })}
                    className={`
                      px-4 py-2 text-sm rounded-lg transition-colors
                      ${settings.clockFormat === format
                        ? 'bg-[#7B6CFF] text-white'
                        : 'bg-white/5 text-[#A6AEBC] hover:bg-white/10'
                      }
                    `}
                  >
                    {format}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <label className="block text-sm text-[#F2F4F8]">Show Seconds</label>
                <p className="text-xs text-[#64748b]">Display seconds in time</p>
              </div>
              <button
                onClick={() => updateSettings({ showSeconds: !settings.showSeconds })}
                className={`
                  w-12 h-6 rounded-full transition-colors relative
                  ${settings.showSeconds ? 'bg-[#7B6CFF]' : 'bg-white/10'}
                `}
              >
                <div
                  className={`
                    absolute top-1 w-4 h-4 rounded-full bg-white transition-transform
                    ${settings.showSeconds ? 'left-7' : 'left-1'}
                  `}
                />
              </button>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
};
