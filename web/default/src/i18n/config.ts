/*
Copyright (C) 2026 LIO API
*/
import i18n from 'i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import { initReactI18next } from 'react-i18next'
import en from './locales/en.json'
import fr from './locales/fr.json'
import ja from './locales/ja.json'
import ru from './locales/ru.json'
import vi from './locales/vi.json'
import zh from './locales/zh.json'

export const resources = {
  en,
  zh,
  fr,
  ru,
  ja,
  vi,
} as const

const LANG_KEY = 'i18nextLng'

// IP-based language detection on first visit
async function detectLanguage(): Promise<void> {
  if (typeof window === 'undefined') return
  if (localStorage.getItem(LANG_KEY)) return // Already has a preference

  try {
    const res = await fetch('/api/i18n/detect')
    if (!res.ok) return
    const data = await res.json()
    if (data?.data && data?.success) {
      localStorage.setItem(LANG_KEY, data.data)
    }
  } catch {
    // API unavailable — fall back to default (en)
  }
}

// Run detection before initializing i18n
const initPromise = detectLanguage().then(() => {
  return i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
      resources,
      fallbackLng: 'en',
      supportedLngs: ['en', 'zh', 'fr', 'ru', 'ja', 'vi'],
      load: 'languageOnly',
      nsSeparator: false,
      interpolation: {
        escapeValue: false,
      },
      detection: {
        order: ['localStorage'],
        caches: ['localStorage'],
      },
    })
})

// Export a ready promise so the app can wait for i18n init
export const i18nReady = initPromise

export default i18n
