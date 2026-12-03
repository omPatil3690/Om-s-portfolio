'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import { sounds } from '@/lib/sounds'

export type WallpaperId = 'olive' | 'slate' | 'cyberpunk' | 'warm-amber' | 'deep-navy'

export interface WallpaperOption {
  id: WallpaperId
  name: string
  bg: string
  accent: string
}

export const WALLPAPERS: WallpaperOption[] = [
  { id: 'olive', name: 'Original Olive', bg: '#b8b562', accent: '#f97316' },
  { id: 'slate', name: 'Studio Slate', bg: '#475569', accent: '#38bdf8' },
  { id: 'cyberpunk', name: 'Cyber Noir', bg: '#0f172a', accent: '#ec4899' },
  { id: 'warm-amber', name: 'Warm Terracotta', bg: '#c2410c', accent: '#fde047' },
  { id: 'deep-navy', name: 'Deep Midnight', bg: '#1e1b4b', accent: '#a855f7' },
]

interface SystemSettingsContextType {
  wallpaper: WallpaperId
  setWallpaper: (id: WallpaperId) => void
  currentWallpaper: WallpaperOption
  darkMode: boolean
  toggleDarkMode: () => void
  soundEffects: boolean
  setSoundEffects: (enabled: boolean) => void
  deviceBrightness: number
  setDeviceBrightness: (val: number) => void
}

const SystemSettingsContext = createContext<SystemSettingsContextType | null>(null)

export function SystemSettingsProvider({ children }: { children: React.ReactNode }) {
  const [wallpaper, setWallpaper] = useState<WallpaperId>('olive')
  const [darkMode, setDarkMode] = useState<boolean>(false)
  const [soundEffects, setSoundEffectsState] = useState<boolean>(true)
  const [deviceBrightness, setDeviceBrightness] = useState<number>(100)

  // Load persisted preferences if available
  useEffect(() => {
    try {
      const savedWp = localStorage.getItem('tablet_wallpaper') as WallpaperId
      if (savedWp && WALLPAPERS.some((w) => w.id === savedWp)) setWallpaper(savedWp)

      const savedDm = localStorage.getItem('tablet_dark_mode')
      if (savedDm !== null) setDarkMode(savedDm === 'true')

      const savedSfx = localStorage.getItem('tablet_sfx')
      if (savedSfx !== null) {
        const enabled = savedSfx === 'true'
        setSoundEffectsState(enabled)
        sounds.setEnabled(enabled)
      }
    } catch {
      // ignore SSR or disabled storage
    }
  }, [])

  const handleSetSoundEffects = (enabled: boolean) => {
    setSoundEffectsState(enabled)
    sounds.setEnabled(enabled)
    try {
      localStorage.setItem('tablet_sfx', String(enabled))
    } catch {}
  }

  const handleSetWallpaper = (id: WallpaperId) => {
    setWallpaper(id)
    try {
      localStorage.setItem('tablet_wallpaper', id)
    } catch {}
  }

  const toggleDarkMode = () => {
    setDarkMode((prev) => {
      const next = !prev
      try {
        localStorage.setItem('tablet_dark_mode', String(next))
      } catch {}
      return next
    })
  }

  const currentWallpaper = WALLPAPERS.find((w) => w.id === wallpaper) || WALLPAPERS[0]

  return (
    <SystemSettingsContext.Provider
      value={{
        wallpaper,
        setWallpaper: handleSetWallpaper,
        currentWallpaper,
        darkMode,
        toggleDarkMode,
        soundEffects,
        setSoundEffects: handleSetSoundEffects,
        deviceBrightness,
        setDeviceBrightness,
      }}
    >
      {children}
    </SystemSettingsContext.Provider>
  )
}

export function useSystemSettings() {
  const context = useContext(SystemSettingsContext)
  if (!context) {
    throw new Error('useSystemSettings must be used within SystemSettingsProvider')
  }
  return context
}
