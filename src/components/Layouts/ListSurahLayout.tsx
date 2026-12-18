import { useState, useEffect, useCallback, ChangeEvent } from 'react';
import { FaArrowRightLong, FaBookmark } from 'react-icons/fa6';
import { IoClose, IoSearch } from 'react-icons/io5';
import { Link, useSearchParams } from 'react-router-dom';

import { listSurah } from '../../service/FetchData/ListSurah.service.ts';
import type { ResultListSurah, DetailList } from '../../types/ResultListSurah.interface.ts';
import type { DataRecent } from '../../types/DataRecent.interface.ts';
import {
    getCachedSurahList,
    getRecentRead,
    saveCachedSurahList,
} from '../../utils/storage.ts';
import { formatRevelationPlace } from '../../utils/format.ts';

import Input from '../Elements/Input.tsx';
import ThemeToggle from '../ThemeToggle.tsx';
import ListSurahSkeleton from '../Skeletons/ListSurah.skeleton.tsx';

type RevelationFilter = 'all' | 'makkiyah' | 'madaniyah';

const FILTER_TABS: { value: RevelationFilter; label: string }[] = [
    { value: 'all', label: 'Semua' },
    { value: 'makkiyah', label: 'Makkiyah' },
    { value: 'madaniyah', label: 'Madaniyah' },
];

export default function ListSurahLayout() {
    const [recent, setRecent] = useState<DataRecent | null>(null);
    const [searchParams, setSearchParams] = useSearchParams();
    const [revelationFilter, setRevelationFilter] = useState<RevelationFilter>('all');
    const [surahs, setSurahs] = useState<ResultListSurah[]>([]);
    const [loadingSurah, setLoadingSurah] = useState<boolean>(true);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);

    useEffect(() => {
        document.title = "Daftar Surah — Alquranqu";
        window.scrollTo({ top: 0 });
        setRecent(getRecentRead());
    }, []);

    const fetchSurahs = useCallback(async (forceRefresh = false) => {
        setLoadingSurah(true);
        setErrorMsg(null);

        if (!forceRefresh) {
            const cached = getCachedSurahList();
            if (cached) {
                setSurahs(cached);
                setLoadingSurah(false);
                return;
            }
        }

        try {
            const result = await listSurah();
            if (Array.isArray(result) && result.length > 0) {
                setSurahs(result);
                saveCachedSurahList(result);
            } else {
                setErrorMsg('Gagal memuat daftar surah.');
            }
        } catch {
            setErrorMsg('Gagal memuat daftar surah. Periksa koneksi internet Anda.');
        } finally {
            setLoadingSurah(false);
        }
    }, []);

    useEffect(() => {
        fetchSurahs();
    }, [fetchSurahs]);

    const updateQuery = (value: string): void => {
        const nextParams = new URLSearchParams(searchParams);
        if (value !== '') {
            nextParams.set('cari', value);
        } else {
            nextParams.delete('cari');
        }
        setSearchParams(nextParams, { replace: true });
    };

    const handleSearchChange = (e: ChangeEvent<HTMLInputElement>): void => {
        updateQuery(e.target.value);
    };

    const query = searchParams.get('cari') ?? '';
    const trimmedQuery = query.trim().toLowerCase();

    const filteredSurah = surahs.filter((surah: DetailList): boolean => {
        if (revelationFilter !== 'all') {
            const place = formatRevelationPlace(surah.tempat_turun).toLowerCase();
            if (place !== revelationFilter) return false;
        }
        if (!trimmedQuery) return true;
        return (
            surah.nama_latin.toLowerCase().includes(trimmedQuery) ||
            surah.arti.toLowerCase().includes(trimmedQuery) ||
            surah.nomor.toString().includes(trimmedQuery)
        );
    });

    return (
        <>
            <header className="sticky top-0 z-40 border-b border-hairline bg-canvas/90 backdrop-blur-md">
                <div className="container-wide flex h-16 items-center justify-between gap-4">
                    <Link
                        to="/"
                        className="text-base font-bold tracking-tight text-ink hover:text-accent transition-colors"
                    >
                        Alquranqu
                    </Link>
                    <ThemeToggle />
                </div>
            </header>

            <main className="flex-1 container-wide py-8 sm:py-10">
                {/* Editorial header */}
                <section className="mb-7">
                    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
                        <div>
                            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
                                Daftar Surah
                            </h1>
                            <p className="mt-1 text-sm text-ink-secondary">
                                114 surah · Teks Arab, transliterasi, dan terjemahan Indonesia
                            </p>
                        </div>
                        <p dir="rtl" className="font-kufi text-3xl text-accent/90 sm:text-right">
                            القرآن الكريم
                        </p>
                    </div>

                    {/* Calm resume-reading bar */}
                    {recent && (
                        <Link
                            id="resume-reading-card"
                            to={`/surah/${recent.id_surah}`}
                            className="mt-6 flex items-center justify-between gap-4 rounded-2xl border border-hairline bg-accent-soft/60 px-5 py-4 transition-colors duration-150 hover:border-accent/50 hover:bg-accent-soft"
                        >
                            <div className="min-w-0">
                                <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-accent">
                                    <FaBookmark className="text-[11px]" />
                                    <span>Terakhir Dibaca</span>
                                </p>
                                <p className="mt-1 text-base sm:text-lg font-semibold text-ink truncate">
                                    {recent.nama_latin}
                                    <span className="font-normal text-ink-secondary"> · Ayat {recent.ayat}</span>
                                </p>
                            </div>
                            <div className="flex items-center gap-3 shrink-0">
                                <span dir="rtl" className="font-kufi text-2xl sm:text-3xl text-accent">
                                    {recent.nama}
                                </span>
                                <FaArrowRightLong className="text-sm text-accent hidden sm:block" />
                            </div>
                        </Link>
                    )}
                </section>

                {/* Search and revelation filter */}
                <section className="mb-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                    <div className="relative w-full sm:max-w-sm">
                        <IoSearch
                            aria-hidden="true"
                            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-lg text-ink-muted"
                        />
                        <Input
                            text="Cari nama surah, arti, atau nomor..."
                            identify="search"
                            value={query}
                            onChanges={handleSearchChange}
                            styles="pl-10 pr-9"
                        />
                        {query && (
                            <button
                                type="button"
                                aria-label="Hapus pencarian"
                                onClick={() => updateQuery('')}
                                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-ink-muted hover:bg-subtle hover:text-ink transition-colors"
                            >
                                <IoClose className="text-base" />
                            </button>
                        )}
                    </div>

                    <div
                        role="tablist"
                        aria-label="Filter golongan surah"
                        className="inline-flex items-center self-start sm:self-auto rounded-xl border border-hairline bg-subtle/60 p-1"
                    >
                        {FILTER_TABS.map((tab) => {
                            const active = revelationFilter === tab.value;
                            return (
                                <button
                                    key={tab.value}
                                    type="button"
                                    role="tab"
                                    aria-selected={active}
                                    onClick={() => setRevelationFilter(tab.value)}
                                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-150 ${
                                        active
                                            ? 'bg-surface text-accent shadow-sm'
                                            : 'text-ink-secondary hover:text-ink'
                                    }`}
                                >
                                    {tab.label}
                                </button>
                            );
                        })}
                    </div>
                </section>

                {/* Surah directory grid */}
                {errorMsg ? (
                    <div className="rounded-2xl border border-hairline bg-surface p-8 text-center">
                        <p className="text-sm text-ink-secondary">{errorMsg}</p>
                        <button
                            type="button"
                            onClick={() => fetchSurahs(true)}
                            className="btn-primary mt-4"
                        >
                            Coba Lagi
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        {loadingSurah &&
                            Array.from({ length: 18 }, (_, index) => (
                                <ListSurahSkeleton key={index} />
                            ))}

                        {!loadingSurah && filteredSurah.length > 0 ? (
                            filteredSurah.map((surah: DetailList) => (
                                <SurahCard key={surah.nomor} surah={surah} />
                            ))
                        ) : (
                            !loadingSurah && (
                                <div className="col-span-full rounded-2xl border border-hairline bg-surface p-10 text-center">
                                    <p className="text-sm font-medium text-ink">
                                        Surah tidak ditemukan.
                                    </p>
                                    <p className="mt-1 text-xs text-ink-muted">
                                        Coba kata kunci lain atau ubah filter golongan surah.
                                    </p>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            updateQuery('');
                                            setRevelationFilter('all');
                                        }}
                                        className="btn-secondary mt-4 text-xs"
                                    >
                                        Tampilkan Semua Surah
                                    </button>
                                </div>
                            )
                        )}
                    </div>
                )}
            </main>
        </>
    );
}

function SurahCard({ surah }: { surah: DetailList }) {
    const tempatTurun = formatRevelationPlace(surah.tempat_turun);

    return (
        <Link to={`/surah/${surah.nomor}`} className="surah-card group">
            <div className="flex items-center gap-3.5 min-w-0">
                <div className="surah-num-badge tabular-nums">
                    {surah.nomor}
                </div>
                <div className="min-w-0">
                    <p className="text-sm font-semibold text-ink truncate group-hover:text-accent transition-colors">
                        {surah.nama_latin}
                    </p>
                    <p className="text-xs text-ink-secondary truncate mt-0.5">
                        {surah.arti}
                    </p>
                    <p className="text-[11px] text-ink-muted mt-0.5">
                        {tempatTurun} · {surah.jumlah_ayat} Ayat
                    </p>
                </div>
            </div>
            <div
                dir="rtl"
                className="font-kufi text-2xl text-ink group-hover:text-accent transition-colors shrink-0 pl-2"
            >
                {surah.nama}
            </div>
        </Link>
    );
}