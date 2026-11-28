import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react'

export type Language = 'de' | 'en'

interface LanguageContextType {
  language: Language
  setLanguage: () => void
}

const STORAGE_KEY = 'language'

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

// Stored choice first, then browser language. Storage can be blocked
// (private mode, disabled site data), so every access is guarded.
function initialLanguage(): Language {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored === 'de' || stored === 'en') return stored
  } catch {
    /* storage unavailable */
  }
  return navigator.language?.toLowerCase().startsWith('de') ? 'de' : 'en'
}

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(initialLanguage)

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  const setLanguage = () => {
    const next: Language = language === 'de' ? 'en' : 'de'
    setLanguageState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      /* storage unavailable – choice lasts for this visit only */
    }
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>{children}</LanguageContext.Provider>
  )
}

export const useLanguage = () => {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
