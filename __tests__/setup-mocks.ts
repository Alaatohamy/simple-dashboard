import { vi } from 'vitest'
import '@testing-library/jest-dom'

// Mock next-intl globally BEFORE any tests execute
vi.mock('next-intl', () => {
  return {
    useTranslations: () => {
      // Return a function that mirrors next-intl's translation hook syntax
      return (key: string) => key;
    },
    useLocale: () => 'en',
  }
})
