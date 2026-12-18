import { useEffect, useRef, useState } from 'react';
import { IoOptionsOutline } from 'react-icons/io5';
import {
    ARABIC_SIZES,
    ARABIC_SIZE_LABEL,
    useReadingPreferences,
} from '../context/readingPreferences.ts';
import ThemeToggle from './ThemeToggle.tsx';

export default function ReadingSettings() {
    const [open, setOpen] = useState(false);
    const panelRef = useRef<HTMLDivElement | null>(null);
    const {
        arabicSize,
        stepArabicSize,
        showTransliteration,
        showTranslation,
        toggleTransliteration,
        toggleTranslation,
    } = useReadingPreferences();

    useEffect(() => {
        if (!open) return;

        const handleOutsideClick = (event: MouseEvent) => {
            if (panelRef.current && !panelRef.current.contains(event.target as Node)) {
                setOpen(false);
            }
        };

        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setOpen(false);
        };

        document.addEventListener('mousedown', handleOutsideClick);
        document.addEventListener('keydown', handleEscape);
        return () => {
            document.removeEventListener('mousedown', handleOutsideClick);
            document.removeEventListener('keydown', handleEscape);
        };
    }, [open]);

    const sizeIndex = ARABIC_SIZES.indexOf(arabicSize);

    return (
        <div className="relative" ref={panelRef}>
            <button
                type="button"
                id="reading-settings-trigger"
                aria-expanded={open}
                aria-haspopup="dialog"
                aria-label="Pengaturan tampilan baca"
                onClick={() => setOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition-colors duration-150 ${
                    open
                        ? 'border-accent bg-accent-soft text-accent'
                        : 'border-hairline bg-surface text-ink-secondary hover:bg-subtle hover:text-ink'
                }`}
            >
                <IoOptionsOutline className="text-base" />
                <span className="hidden sm:inline">Tampilan</span>
            </button>

            {open && (
                <div
                    role="dialog"
                    aria-label="Pengaturan baca"
                    className="absolute right-0 mt-2 w-72 rounded-2xl border border-hairline bg-surface p-4 shadow-lg z-50"
                >
                    <div className="space-y-4">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted mb-2">
                                Tema Kertas
                            </p>
                            <ThemeToggle showLabels />
                        </div>

                        <div className="border-t border-hairline pt-4">
                            <div className="flex items-center justify-between mb-2">
                                <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                                    Ukuran Huruf Arab
                                </p>
                                <span className="text-xs font-medium text-accent">
                                    {ARABIC_SIZE_LABEL[arabicSize]}
                                </span>
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                                <button
                                    type="button"
                                    disabled={sizeIndex === 0}
                                    onClick={() => stepArabicSize(-1)}
                                    className="btn-secondary py-1.5 text-xs"
                                    aria-label="Perkecil huruf Arab"
                                >
                                    A−
                                </button>
                                <button
                                    type="button"
                                    disabled={sizeIndex === ARABIC_SIZES.length - 1}
                                    onClick={() => stepArabicSize(1)}
                                    className="btn-secondary py-1.5 text-xs"
                                    aria-label="Perbesar huruf Arab"
                                >
                                    A+
                                </button>
                            </div>
                        </div>

                        <div className="border-t border-hairline pt-4 space-y-2.5">
                            <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                                Tampilan Ayat
                            </p>
                            <ToggleRow
                                id="toggle-transliteration"
                                label="Transliterasi Latin"
                                checked={showTransliteration}
                                onChange={toggleTransliteration}
                            />
                            <ToggleRow
                                id="toggle-translation"
                                label="Terjemahan Indonesia"
                                checked={showTranslation}
                                onChange={toggleTranslation}
                            />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

interface ToggleRowProps {
    id: string;
    label: string;
    checked: boolean;
    onChange: () => void;
}

function ToggleRow({ id, label, checked, onChange }: ToggleRowProps) {
    return (
        <label htmlFor={id} className="flex items-center justify-between gap-3 cursor-pointer select-none py-0.5">
            <span className="text-sm text-ink">{label}</span>
            <button
                id={id}
                type="button"
                role="switch"
                aria-checked={checked}
                onClick={onChange}
                className={`relative inline-flex h-6 w-10 shrink-0 items-center rounded-full transition-colors duration-150 ${
                    checked ? 'bg-accent' : 'bg-hairline'
                }`}
            >
                <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-surface shadow-sm transition-transform duration-150 ${
                        checked ? 'translate-x-5' : 'translate-x-1'
                    }`}
                />
            </button>
        </label>
    );
}
