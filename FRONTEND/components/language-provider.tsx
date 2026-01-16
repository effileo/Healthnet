'use client'

import { createContext, useContext, useState, type ReactNode } from 'react'

interface LanguageContextType {
  language: string
  setLanguage: (lang: string) => void
  supportedLanguages: string[]
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

interface Props {
  children: ReactNode
  defaultLanguage: string
  supportedLanguages: string[]
}

export function LanguageProvider({ 
  children, 
  defaultLanguage, 
  supportedLanguages 
}: Props) {
  const [language, setLanguage] = useState(() => {
    // Try to get from localStorage
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('healthnet-language')
      if (saved && supportedLanguages.includes(saved)) {
        return saved
      }
    }
    return defaultLanguage
  })
  
  const handleSetLanguage = (lang: string) => {
    if (supportedLanguages.includes(lang)) {
      setLanguage(lang)
      localStorage.setItem('healthnet-language', lang)
      document.documentElement.lang = lang
    }
  }
  
  return (
    <LanguageContext.Provider 
      value={{ 
        language, 
        setLanguage: handleSetLanguage, 
        supportedLanguages 
      }}
    >
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider')
  }
  return context
}