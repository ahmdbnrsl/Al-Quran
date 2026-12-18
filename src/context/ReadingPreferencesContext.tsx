import { useEffect, useState, ReactNode } from 'react';
import { safeJsonParse } from '../utils/storage.ts';
import {
    ARABIC_SIZES,
    ArabicFontSize,
    PREFS_KEY,
    ReadingPreferences,
    ReadingPreferencesContext,
    ReadingTheme,
} from './readingPreferences.ts';

function getInitialPreferences(): ReadingPreferences {
    const saved = safeJsonParse<Partial<ReadingPreferences>>(
        typeof window !== 'undefined' ? window.localStorage.getItem(PREFS_KEY) : null
    );

    const systemDark =
        typeof window !== 'undefined' &&
        window.matchMedia &&
        window.matchMedia('(prefers-color-scheme: dark)').matches;

    const theme: ReadingTheme =
        saved?.theme === 'light' || saved?.theme === 'sepia' || saved?.theme === 'dark'
            ? saved.theme
            : systemDark
                ? 'dark'
                : 'light';

    const arabicSize: ArabicFontSize =
        saved?.arabicSize && ARABIC_SIZES.includes(saved.arabicSize)
            ? saved.arabicSize
            : 'md';

    return {
        theme,
        arabicSize,
        showTransliteration: saved?.showTransliteration ?? true,
        showTranslation: saved?.showTranslation ?? true,
    };
}

export function ReadingPreferencesProvider({ children }: { children: ReactNode }) {
    const [prefs, setPrefs] = useState<ReadingPreferences>(getInitialPreferences);

    useEffect(() => {
        const root = document.documentElement;
        root.setAttribute('data-theme', prefs.theme);
        if (prefs.theme === 'dark') {
            root.classList.add('dark');
        } else {
            root.classList.remove('dark');
        }
        window.localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
    }, [prefs]);

    const setTheme = (theme: ReadingTheme) => {
        setPrefs((prev) => ({ ...prev, theme }));
    };

    const setArabicSize = (arabicSize: ArabicFontSize) => {
        setPrefs((prev) => ({ ...prev, arabicSize }));
    };

    const stepArabicSize = (delta: -1 | 1) => {
        setPrefs((prev) => {
            const idx = ARABIC_SIZES.indexOf(prev.arabicSize);
            const nextIdx = Math.min(ARABIC_SIZES.length - 1, Math.max(0, idx + delta));
            return { ...prev, arabicSize: ARABIC_SIZES[nextIdx] };
        });
    };

    const toggleTransliteration = () => {
        setPrefs((prev) => ({ ...prev, showTransliteration: !prev.showTransliteration }));
    };

    const toggleTranslation = () => {
        setPrefs((prev) => ({ ...prev, showTranslation: !prev.showTranslation }));
    };

    return (
        <ReadingPreferencesContext.Provider
            value={{
                ...prefs,
                setTheme,
                setArabicSize,
                stepArabicSize,
                toggleTransliteration,
                toggleTranslation,
            }}
        >
            {children}
        </ReadingPreferencesContext.Provider>
    );
}
