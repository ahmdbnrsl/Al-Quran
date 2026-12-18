import { IoBookOutline, IoMoonOutline, IoSunnyOutline } from 'react-icons/io5';
import { ReadingTheme, useReadingPreferences } from '../context/readingPreferences.ts';

const THEME_OPTIONS: { value: ReadingTheme; label: string; icon: typeof IoSunnyOutline }[] = [
    { value: 'light', label: 'Terang', icon: IoSunnyOutline },
    { value: 'sepia', label: 'Sepia', icon: IoBookOutline },
    { value: 'dark', label: 'Gelap', icon: IoMoonOutline },
];

interface ThemeToggleProps {
    showLabels?: boolean;
}

export default function ThemeToggle({ showLabels = false }: ThemeToggleProps) {
    const { theme, setTheme } = useReadingPreferences();

    return (
        <div
            role="radiogroup"
            aria-label="Pilih tema baca"
            className="inline-flex items-center rounded-xl border border-hairline bg-subtle/70 p-0.5"
        >
            {THEME_OPTIONS.map(({ value, label, icon: Icon }) => {
                const active = theme === value;
                return (
                    <button
                        key={value}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        aria-label={`Tema ${label}`}
                        title={`Tema ${label}`}
                        onClick={() => setTheme(value)}
                        className={`inline-flex items-center justify-center gap-1.5 rounded-[10px] px-2.5 py-1.5 text-xs font-medium transition-colors duration-150 ${
                            active
                                ? 'bg-surface text-accent shadow-sm'
                                : 'text-ink-secondary hover:text-ink'
                        }`}
                    >
                        <Icon className="text-sm shrink-0" />
                        {showLabels && <span>{label}</span>}
                    </button>
                );
            })}
        </div>
    );
}
