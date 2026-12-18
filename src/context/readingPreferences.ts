import { createContext, useContext } from 'react';

export type ReadingTheme = 'light' | 'sepia' | 'dark';
export type ArabicFontSize = 'sm' | 'md' | 'lg' | 'xl';

export interface ReadingPreferences {
    theme: ReadingTheme;
    arabicSize: ArabicFontSize;
    showTransliteration: boolean;
    showTranslation: boolean;
}

export interface ReadingPreferencesContextValue extends ReadingPreferences {
    setTheme: (theme: ReadingTheme) => void;
    setArabicSize: (size: ArabicFontSize) => void;
    stepArabicSize: (delta: -1 | 1) => void;
    toggleTransliteration: () => void;
    toggleTranslation: () => void;
}

export const PREFS_KEY = 'reading_preferences';
export const ARABIC_SIZES: ArabicFontSize[] = ['sm', 'md', 'lg', 'xl'];

export const ARABIC_SIZE_CLASS: Record<ArabicFontSize, string> = {
    sm: 'text-[1.625rem] sm:text-[1.875rem]',
    md: 'text-[1.875rem] sm:text-[2.125rem]',
    lg: 'text-[2.125rem] sm:text-[2.5rem]',
    xl: 'text-[2.5rem] sm:text-[2.875rem]',
};

export const ARABIC_SIZE_LABEL: Record<ArabicFontSize, string> = {
    sm: 'Kecil',
    md: 'Sedang',
    lg: 'Besar',
    xl: 'Sangat Besar',
};

export const ReadingPreferencesContext = createContext<ReadingPreferencesContextValue | null>(null);

export function useReadingPreferences(): ReadingPreferencesContextValue {
    const ctx = useContext(ReadingPreferencesContext);
    if (!ctx) {
        throw new Error('useReadingPreferences must be used within ReadingPreferencesProvider');
    }
    return ctx;
}
