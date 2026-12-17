import { createContext, useContext, useState, type ReactNode } from 'react'
import type { FontSize, Language, UiSettings } from '../types/uiSettings'

const UiSettingsContext = createContext<UiSettings | null>(null)

export function UiSettingsProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('ru')
  const [fontSize, setFontSize] = useState<FontSize>('normal')

  const toggleLanguage = (): void => {
    setLanguage(prev => prev === 'ru' ? 'en' : 'ru')
  }

  const toggleFontSize = (): void => {
    setFontSize(prev => prev === 'normal' ? 'large' : 'normal')
  }

  return (
    <UiSettingsContext.Provider value={{ language, fontSize, toggleLanguage, toggleFontSize }}>
      {children}
    </UiSettingsContext.Provider>
  )
}

export function useUiSettings(): UiSettings {
  const settings = useContext(UiSettingsContext)

  if (!settings) {
    throw new Error('useUiSettings нужно вызывать внутри UiSettingsProvider')
  }

  return settings
}
