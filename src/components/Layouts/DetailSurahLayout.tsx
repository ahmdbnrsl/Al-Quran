import {
    useState,
    useEffect,
    useCallback,
    ChangeEvent
} from 'react';
import parse from 'html-react-parser';
import {
    FaArrowLeftLong,
    FaArrowRightLong,
    FaArrowUp,
    FaBookmark,
} from 'react-icons/fa6';
import { IoChevronDown, IoClose, IoSearch } from 'react-icons/io5';
import {
    useParams,
    useNavigate,
    useSearchParams,
    Link
} from 'react-router-dom';
import type {
    DetailSurahs,
    SurahBeforeAfter,
    DetailAyat
} from '../../types/ResultDetailSurah.interface.ts';
import type { DataRecent } from '../../types/DataRecent.interface.ts';
import { detailSurah } from '../../service/FetchData/DetailSurah.service.ts';
import {
    clearRecentRead,
    getCachedSurahDetail,
    getRecentRead,
    saveCachedSurahDetail,
    saveRecentRead,
} from '../../utils/storage.ts';
import { formatRevelationPlace, toArabicDigits } from '../../utils/format.ts';
import Input from '../Elements/Input.tsx';
import ReadingSettings from '../ReadingSettings.tsx';
import SurahAudioPlayer from '../SurahAudioPlayer.tsx';
import AyahItem from '../AyahItem.tsx';
import AyahSkeleton from '../Skeletons/Ayah.skeleton.tsx';
import DescSkeleton from '../Skeletons/DescSurah.skeleton.tsx';

export default function DetailSurahLayout() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();
    const [ayahLoading, setAyahLoading] = useState<boolean>(true);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);
    const [desc, setDesc] = useState<DetailSurahs | null>(null);
    const [surah, setSurah] = useState<DetailAyat[]>([]);
    const [recentRead, setRecentRead] = useState<DataRecent | null>(() => getRecentRead());
    const [before, setBefore] = useState<SurahBeforeAfter | false | null>(null);
    const [after, setAfter] = useState<SurahBeforeAfter | false | null>(null);
    const [searchOpen, setSearchOpen] = useState<boolean>(() => Boolean(searchParams.get('Ayah')));
    const [infoOpen, setInfoOpen] = useState<boolean>(false);
    const [showScrollTop, setShowScrollTop] = useState<boolean>(false);

    useEffect(() => {
        const handleScroll = () => {
            setShowScrollTop(window.scrollY > 500);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const loadSurah = useCallback(async (surahId: string, forceRefresh = false) => {
        setAyahLoading(true);
        setErrorMsg(null);

        const applyData = (data: DetailSurahs) => {
            setDesc({
                nomor: data.nomor,
                nama: data.nama,
                jumlah_ayat: data.jumlah_ayat,
                nama_latin: data.nama_latin,
                arti: data.arti,
                tempat_turun: data.tempat_turun,
                deskripsi: data.deskripsi,
                audio: data.audio,
            });
            setSurah(Array.isArray(data.ayat) ? data.ayat : []);
            setBefore(data.surat_sebelumnya ?? false);
            setAfter(data.surat_selanjutnya ?? false);
            document.title = `${data.nama_latin} — Alquranqu`;
        };

        if (!forceRefresh) {
            const cached = getCachedSurahDetail(surahId);
            if (cached) {
                applyData(cached);
                setAyahLoading(false);
                return;
            }
        }

        try {
            const result = await detailSurah(surahId);
            if (result && Array.isArray(result.ayat)) {
                applyData(result);
                saveCachedSurahDetail(result);
            } else {
                setErrorMsg('Gagal memuat detail surah.');
            }
        } catch {
            setErrorMsg('Gagal memuat detail surah. Periksa koneksi internet Anda.');
        } finally {
            setAyahLoading(false);
        }
    }, []);

    useEffect(() => {
        const numericId = Number(id);
        if (!id || !Number.isInteger(numericId) || numericId < 1 || numericId > 114) {
            navigate('/surah', { replace: true });
            return;
        }

        window.scrollTo({ top: 0 });
        setInfoOpen(false);
        setRecentRead(getRecentRead());
        loadSurah(String(numericId));
    }, [id, navigate, loadSurah]);

    const updateQuery = (value: string): void => {
        const nextParams = new URLSearchParams(searchParams);
        if (value !== '') {
            nextParams.set('Ayah', value);
        } else {
            nextParams.delete('Ayah');
        }
        setSearchParams(nextParams, { replace: true });
    };

    const handleSearchChange = (e: ChangeEvent<HTMLInputElement>): void => {
        updateQuery(e.target.value);
    };

    const handleToggleMark = (ayat: DetailAyat): void => {
        if (!desc) return;
        const ayatId = ayat.id.toString();
        if (recentRead?.id === ayatId) {
            clearRecentRead();
            setRecentRead(null);
        } else {
            const nextRecent: DataRecent = {
                nama: desc.nama,
                nama_latin: desc.nama_latin,
                ayat: ayat.nomor.toString(),
                id: ayatId,
                id_surah: desc.nomor.toString(),
            };
            saveRecentRead(nextRecent);
            setRecentRead(nextRecent);
        }
    };

    const handleScrollToMarked = () => {
        if (!recentRead?.id) return;
        const el = document.getElementById(recentRead.id);
        if (el) {
            el.scrollIntoView({
                block: 'center',
                behavior: 'smooth',
            });
        }
    };

    const query = searchParams.get('Ayah') ?? '';
    const trimmedQuery = query.trim().toLowerCase();

    const filteredAyah = surah.filter((ayah: DetailAyat): boolean => {
        if (!trimmedQuery) return true;
        return (
            ayah.nomor.toString().includes(trimmedQuery) ||
            ayah.idn.toLowerCase().includes(trimmedQuery)
        );
    });

    const isMarkedInCurrentSurah = Boolean(
        recentRead &&
        desc &&
        recentRead.id_surah === desc.nomor.toString() &&
        filteredAyah.some((ayah) => ayah.id.toString() === recentRead.id)
    );

    const showBasmalah = Boolean(
        !ayahLoading &&
        desc &&
        desc.nomor !== 1 &&
        desc.nomor !== 9 &&
        !trimmedQuery
    );

    return (
        <>
            {/* Minimal sticky reading bar */}
            <header className="sticky top-0 z-40 border-b border-hairline bg-canvas/90 backdrop-blur-md">
                <div className="container-reading flex h-14 sm:h-16 items-center justify-between gap-3">
                    <Link
                        to="/surah"
                        id="back-to-surah-list"
                        aria-label="Kembali ke daftar surah"
                        className="inline-flex items-center gap-2 rounded-xl px-2.5 py-1.5 -ml-2.5 text-sm font-medium text-ink-secondary transition-colors hover:bg-subtle hover:text-ink"
                    >
                        <FaArrowLeftLong className="text-sm" />
                        <span className="hidden sm:inline">Daftar Surah</span>
                    </Link>

                    <div className="min-w-0 text-center">
                        {desc && (
                            <p className="text-sm font-semibold text-ink truncate">
                                {desc.nomor}. {desc.nama_latin}
                            </p>
                        )}
                    </div>

                    <div className="flex items-center gap-1.5">
                        <button
                            type="button"
                            id="toggle-ayah-search"
                            aria-label="Cari ayat"
                            aria-expanded={searchOpen}
                            onClick={() => {
                                if (searchOpen && query) updateQuery('');
                                setSearchOpen((prev) => !prev);
                            }}
                            className={`btn-icon rounded-xl border ${
                                searchOpen
                                    ? 'border-accent bg-accent-soft text-accent'
                                    : 'border-hairline bg-surface'
                            }`}
                        >
                            {searchOpen ? <IoClose className="text-base" /> : <IoSearch className="text-base" />}
                        </button>
                        <ReadingSettings />
                    </div>
                </div>

                {/* Collapsible slim search bar */}
                {searchOpen && (
                    <div className="border-t border-hairline bg-canvas/95 py-3">
                        <div className="container-reading">
                            <div className="relative">
                                <IoSearch
                                    aria-hidden="true"
                                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-base text-ink-muted"
                                />
                                <Input
                                    text="Cari nomor ayat atau kata dalam terjemahan..."
                                    identify="search"
                                    value={query}
                                    onChanges={handleSearchChange}
                                    styles="pl-10 pr-9 py-2"
                                />
                                {query && (
                                    <button
                                        type="button"
                                        aria-label="Hapus kata kunci ayat"
                                        onClick={() => updateQuery('')}
                                        className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-ink-muted hover:bg-subtle hover:text-ink"
                                    >
                                        <IoClose className="text-base" />
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </header>

            <main className="flex-1 container-reading pb-14">
                {/* Editorial Surah Header */}
                {ayahLoading ? (
                    <DescSkeleton />
                ) : (
                    desc && (
                        <section className="py-8 sm:py-10 text-center border-b border-hairline">
                            <p dir="rtl" className="font-kufi text-4xl sm:text-5xl text-accent leading-snug">
                                {desc.nama}
                            </p>
                            <h1 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-ink">
                                {desc.nama_latin}
                            </h1>
                            <p className="mt-1 text-sm sm:text-base text-ink-secondary">
                                {desc.arti}
                            </p>
                            <p className="mt-2 text-xs font-medium text-ink-muted">
                                Surah ke-{desc.nomor} · {formatRevelationPlace(desc.tempat_turun)} ·{' '}
                                {desc.jumlah_ayat} Ayat ({toArabicDigits(desc.jumlah_ayat)} آية)
                            </p>

                            {isMarkedInCurrentSurah && recentRead && (
                                <div className="mt-5">
                                    <button
                                        type="button"
                                        id="jump-to-marked-ayah"
                                        onClick={handleScrollToMarked}
                                        className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent-soft px-4 py-1.5 text-xs font-semibold text-accent transition-colors hover:bg-accent hover:text-white dark:hover:text-canvas"
                                    >
                                        <FaBookmark className="text-[11px]" />
                                        <span>Lanjutkan membaca (Ayat {recentRead.ayat})</span>
                                    </button>
                                </div>
                            )}

                            <div className="flex justify-center">
                                <SurahAudioPlayer src={desc.audio} surahName={desc.nama_latin} />
                            </div>

                            {desc.deskripsi && (
                                <div className="mt-4">
                                    <button
                                        type="button"
                                        onClick={() => setInfoOpen((prev) => !prev)}
                                        aria-expanded={infoOpen}
                                        className="inline-flex items-center gap-1 text-xs font-medium text-ink-muted hover:text-ink transition-colors"
                                    >
                                        <span>Tentang surah ini</span>
                                        <IoChevronDown
                                            className={`text-sm transition-transform duration-150 ${
                                                infoOpen ? 'rotate-180' : ''
                                            }`}
                                        />
                                    </button>
                                    {infoOpen && (
                                        <div className="mt-3 rounded-2xl border border-hairline bg-surface p-4 text-left text-xs sm:text-sm leading-relaxed text-ink-secondary">
                                            {parse(desc.deskripsi)}
                                        </div>
                                    )}
                                </div>
                            )}
                        </section>
                    )
                )}

                {/* Authentic Basmalah header (except Al-Fatihah and At-Taubah) */}
                {showBasmalah && (
                    <div className="border-b border-hairline py-7 text-center">
                        <p dir="rtl" className="font-arab text-2xl sm:text-3xl text-ink leading-relaxed">
                            بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ
                        </p>
                    </div>
                )}

                {/* Ayah reading stream */}
                {errorMsg ? (
                    <div className="mt-8 rounded-2xl border border-hairline bg-surface p-8 text-center">
                        <p className="text-sm text-ink-secondary">{errorMsg}</p>
                        <button
                            type="button"
                            onClick={() => id && loadSurah(id, true)}
                            className="btn-primary mt-4"
                        >
                            Coba Lagi
                        </button>
                    </div>
                ) : (
                    <section aria-label="Daftar ayat">
                        {ayahLoading &&
                            Array.from({ length: 7 }, (_, index) => <AyahSkeleton key={index} />)}

                        {!ayahLoading && filteredAyah.length > 0 ? (
                            filteredAyah.map((ayat: DetailAyat) => (
                                <AyahItem
                                    key={ayat.id}
                                    ayat={ayat}
                                    surahNumber={desc?.nomor}
                                    surahName={desc?.nama_latin}
                                    isMarked={recentRead?.id === ayat.id.toString()}
                                    onToggleMark={handleToggleMark}
                                />
                            ))
                        ) : (
                            !ayahLoading && (
                                <div className="my-10 rounded-2xl border border-hairline bg-surface p-8 text-center">
                                    <p className="text-sm font-medium text-ink">
                                        Ayat tidak ditemukan.
                                    </p>
                                    <button
                                        type="button"
                                        onClick={() => updateQuery('')}
                                        className="btn-secondary mt-4 text-xs"
                                    >
                                        Tampilkan Semua Ayat
                                    </button>
                                </div>
                            )
                        )}
                    </section>
                )}

                {/* End-of-surah navigation (non-overlapping) */}
                {!ayahLoading && !errorMsg && (
                    <nav
                        aria-label="Navigasi antar surah"
                        className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-3"
                    >
                        {before ? (
                            <Link
                                to={`/surah/${before.nomor}`}
                                className="flex items-center gap-3 rounded-2xl border border-hairline bg-surface px-4 py-3.5 transition-colors hover:border-accent/50"
                            >
                                <FaArrowLeftLong className="text-sm text-ink-muted shrink-0" />
                                <div className="min-w-0 text-left">
                                    <p className="text-[11px] uppercase tracking-wider text-ink-muted">
                                        Surah Sebelumnya
                                    </p>
                                    <p className="text-sm font-semibold text-ink truncate">
                                        {before.nomor}. {before.nama_latin}
                                    </p>
                                </div>
                            </Link>
                        ) : (
                            <div className="hidden sm:block" />
                        )}

                        {after ? (
                            <Link
                                to={`/surah/${after.nomor}`}
                                className="flex items-center justify-end gap-3 rounded-2xl border border-hairline bg-surface px-4 py-3.5 transition-colors hover:border-accent/50 sm:text-right"
                            >
                                <div className="min-w-0 text-left sm:text-right flex-1">
                                    <p className="text-[11px] uppercase tracking-wider text-ink-muted">
                                        Surah Selanjutnya
                                    </p>
                                    <p className="text-sm font-semibold text-ink truncate">
                                        {after.nomor}. {after.nama_latin}
                                    </p>
                                </div>
                                <FaArrowRightLong className="text-sm text-ink-muted shrink-0" />
                            </Link>
                        ) : (
                            <div className="hidden sm:block" />
                        )}
                    </nav>
                )}
            </main>

            {/* Subtle scroll-to-top button */}
            {showScrollTop && (
                <button
                    type="button"
                    aria-label="Kembali ke atas"
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="fixed bottom-6 right-6 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-surface text-ink-secondary shadow-md transition-colors hover:border-accent hover:text-accent"
                >
                    <FaArrowUp className="text-sm" />
                </button>
            )}
        </>
    );
}