import { ChangeEvent, useEffect, useRef, useState } from 'react';
import { FaPause, FaPlay } from 'react-icons/fa6';
import { formatAudioTime } from '../utils/format.ts';

interface SurahAudioPlayerProps {
    src?: string;
    surahName: string;
}

export default function SurahAudioPlayer({ src, surahName }: SurahAudioPlayerProps) {
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [hasError, setHasError] = useState(false);

    useEffect(() => {
        setIsPlaying(false);
        setCurrentTime(0);
        setDuration(0);
        setHasError(false);
        if (audioRef.current) {
            audioRef.current.pause();
            audioRef.current.currentTime = 0;
        }
    }, [src]);

    if (!src || hasError) return null;

    const togglePlay = async () => {
        const audio = audioRef.current;
        if (!audio) return;
        if (isPlaying) {
            audio.pause();
            setIsPlaying(false);
        } else {
            try {
                await audio.play();
                setIsPlaying(true);
            } catch {
                setHasError(true);
            }
        }
    };

    const handleSeek = (e: ChangeEvent<HTMLInputElement>) => {
        const audio = audioRef.current;
        const nextTime = Number(e.target.value);
        if (audio) {
            audio.currentTime = nextTime;
        }
        setCurrentTime(nextTime);
    };

    return (
        <div className="mt-5 inline-flex w-full max-w-md items-center gap-3 rounded-2xl border border-hairline bg-surface px-3.5 py-2.5">
            <audio
                ref={audioRef}
                src={src}
                preload="metadata"
                onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
                onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                onEnded={() => setIsPlaying(false)}
                onError={() => setHasError(true)}
            />
            <button
                type="button"
                id="murottal-toggle"
                onClick={togglePlay}
                aria-label={isPlaying ? `Jeda murottal ${surahName}` : `Putar murottal ${surahName}`}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent transition-colors duration-150 hover:bg-accent hover:text-white dark:hover:text-canvas"
            >
                {isPlaying ? <FaPause className="text-xs" /> : <FaPlay className="text-xs ml-0.5" />}
            </button>
            <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between text-xs text-ink-secondary mb-1">
                    <span className="font-medium truncate">Murottal {surahName}</span>
                    <span className="tabular-nums text-ink-muted shrink-0 ml-2">
                        {formatAudioTime(currentTime)}
                        {duration > 0 ? ` / ${formatAudioTime(duration)}` : ''}
                    </span>
                </div>
                <input
                    type="range"
                    min={0}
                    max={duration || 100}
                    value={currentTime}
                    onChange={handleSeek}
                    disabled={!duration}
                    aria-label="Posisi audio murottal"
                    className="audio-scrubber w-full"
                />
            </div>
        </div>
    );
}
