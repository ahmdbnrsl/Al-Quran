import { useState } from 'react';
import parse from 'html-react-parser';
import {
    FaBookmark,
    FaCheck,
    FaRegBookmark,
    FaRegCopy,
    FaRegShareFromSquare,
} from 'react-icons/fa6';
import type { DetailAyat } from '../types/ResultDetailSurah.interface.ts';
import { ARABIC_SIZE_CLASS, useReadingPreferences } from '../context/readingPreferences.ts';
import { formatArabicText, toArabicDigits } from '../utils/format.ts';

interface AyahItemProps {
    ayat: DetailAyat;
    surahNumber?: number;
    surahName?: string;
    isMarked: boolean;
    onToggleMark: (ayat: DetailAyat) => void;
}

export default function AyahItem({
    ayat,
    surahNumber,
    surahName,
    isMarked,
    onToggleMark,
}: AyahItemProps) {
    const [copied, setCopied] = useState(false);
    const { arabicSize, showTransliteration, showTranslation } = useReadingPreferences();

    const formattedArabic = formatArabicText(ayat.ar);
    const copyText = `${surahName ? `QS. ${surahName} Ayat ${ayat.nomor}\n\n` : ''}${formattedArabic}\n\nArtinya:\n${ayat.idn}`;

    const handleCopy = async () => {
        window.navigator.vibrate?.(60);
        try {
            await window.navigator.clipboard?.writeText(copyText);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1600);
        } catch {
            // Clipboard API may be unavailable in non-secure contexts
        }
    };

    const handleShare = async () => {
        if (typeof navigator.share === 'function') {
            try {
                await navigator.share({
                    url: window.location.href,
                    text: copyText,
                    title: surahName ? `Alquranqu — ${surahName} Ayat ${ayat.nomor}` : 'Alquranqu',
                });
            } catch {
                // User dismissed share sheet
            }
        } else {
            await handleCopy();
        }
    };

    return (
        <article
            id={ayat.id.toString()}
            className={`scroll-mt-24 border-b border-hairline py-7 sm:py-9 transition-colors duration-200 ${
                isMarked
                    ? 'bg-accent-soft/45 -mx-4 px-4 sm:-mx-6 sm:px-6 rounded-2xl border-transparent my-2'
                    : ''
            }`}
        >
            {/* Quiet utility header row */}
            <div className="flex items-center justify-between gap-3 mb-5">
                <div className="flex items-center gap-2">
                    <span
                        className={`inline-flex items-center rounded-lg px-2.5 py-1 text-xs font-semibold tabular-nums ${
                            isMarked
                                ? 'bg-accent text-white dark:text-canvas'
                                : 'bg-subtle text-ink-secondary'
                        }`}
                    >
                        {surahNumber ? `${surahNumber}:${ayat.nomor}` : `Ayat ${ayat.nomor}`}
                    </span>
                    {isMarked && (
                        <span className="text-xs font-medium text-accent">
                            Terakhir dibaca
                        </span>
                    )}
                </div>

                <div className="flex items-center gap-1">
                    <button
                        type="button"
                        onClick={() => onToggleMark(ayat)}
                        aria-label={isMarked ? `Hapus tanda ayat ${ayat.nomor}` : `Tandai ayat ${ayat.nomor}`}
                        className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors duration-150 ${
                            isMarked
                                ? 'bg-accent-soft text-accent'
                                : 'text-ink-muted hover:bg-subtle hover:text-ink'
                        }`}
                    >
                        {isMarked ? <FaBookmark className="text-xs" /> : <FaRegBookmark className="text-xs" />}
                        <span>{isMarked ? 'Ditandai' : 'Tandai'}</span>
                    </button>
                    <button
                        type="button"
                        onClick={handleCopy}
                        aria-label={`Salin ayat ${ayat.nomor}`}
                        title="Salin ayat"
                        className="inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-medium text-ink-muted transition-colors duration-150 hover:bg-subtle hover:text-ink"
                    >
                        {copied ? (
                            <>
                                <FaCheck className="text-xs text-accent" />
                                <span className="text-accent">Tersalin</span>
                            </>
                        ) : (
                            <FaRegCopy className="text-sm" />
                        )}
                    </button>
                    <button
                        type="button"
                        onClick={handleShare}
                        aria-label={`Bagikan ayat ${ayat.nomor}`}
                        title="Bagikan ayat"
                        className="btn-icon p-1.5 text-ink-muted"
                    >
                        <FaRegShareFromSquare className="text-sm" />
                    </button>
                </div>
            </div>

            {/* Arabic verse */}
            <p className={`ayah-arabic-text ${ARABIC_SIZE_CLASS[arabicSize]}`}>
                {formattedArabic}
                <span className="font-arab text-gold mr-2 select-none" aria-hidden="true">
                    &#64831;{toArabicDigits(ayat.nomor)}&#64830;
                </span>
            </p>

            {/* Optional transliteration and translation */}
            {(showTransliteration || showTranslation) && (
                <div className="mt-5 space-y-2.5">
                    {showTransliteration && ayat.tr && (
                        <p className="ayah-transliteration">{parse(ayat.tr)}</p>
                    )}
                    {showTranslation && (
                        <p className="ayah-translation">{ayat.idn}</p>
                    )}
                </div>
            )}
        </article>
    );
}
