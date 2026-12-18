import {
    useState,
    useEffect,
    useCallback,
    ChangeEvent
} from 'react';
import parse from 'html-react-parser';
import {
    FaRegCopy,
    FaRegBookmark,
    FaRegShareFromSquare,
    FaBookmark,
    FaCheck,
    FaArrowLeftLong,
    FaArrowRightLong
} from "react-icons/fa6";
import { IoSearch } from "react-icons/io5";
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
import Input from '../Elements/Input.tsx';
import AyahSkeleton from '../Skeletons/Ayah.skeleton.tsx';
import DescSkeleton from '../Skeletons/DescSurah.skeleton.tsx';

function safeJsonParse<T>(raw: string | null): T | null {
    if (!raw) return null;
    try {
        return JSON.parse(raw) as T;
    } catch {
        return null;
    }
}

export default function DetailSurahLayout() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();
    const [ayahLoading, setAyahLoading] = useState<boolean>(true);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);
    const [desc, setDesc] = useState<DetailSurahs | null>(null);
    const [surah, setSurah] = useState<DetailAyat[]>([]);
    const [recentRead, setRecentRead] = useState<DataRecent | null>(() =>
        safeJsonParse<DataRecent>(window.localStorage.getItem("recent_read"))
    );
    const [before, setBefore] = useState<SurahBeforeAfter | false | null>(null);
    const [after, setAfter] = useState<SurahBeforeAfter | false | null>(null);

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
                audio: data.audio
            });
            setSurah(Array.isArray(data.ayat) ? data.ayat : []);
            setBefore(data.surat_sebelumnya ?? false);
            setAfter(data.surat_selanjutnya ?? false);
        };

        if (!forceRefresh) {
            const cached = safeJsonParse<DetailSurahs>(window.localStorage.getItem(`id_surah_${surahId}`));
            if (cached && Array.isArray(cached.ayat)) {
                applyData(cached);
                setAyahLoading(false);
                return;
            }
        }

        try {
            const result = await detailSurah(surahId);
            if (result && Array.isArray(result.ayat)) {
                applyData(result);
                window.localStorage.setItem(`id_surah_${result.nomor}`, JSON.stringify(result));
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
        setRecentRead(safeJsonParse<DataRecent>(window.localStorage.getItem("recent_read")));
        loadSurah(String(numericId));
    }, [id, navigate, loadSurah]);

    const handleSearchChange = (e: ChangeEvent<HTMLInputElement>): void => {
        const nextParams = new URLSearchParams(searchParams);
        if (e.target.value !== "") {
            nextParams.set("Ayah", e.target.value);
        } else {
            nextParams.delete("Ayah");
        }
        setSearchParams(nextParams, { replace: true });
    };

    const handleToggleMark = (ayat: DetailAyat): void => {
        if (!desc) return;
        const ayatId = ayat.id.toString();
        if (recentRead?.id === ayatId) {
            window.localStorage.removeItem("recent_read");
            setRecentRead(null);
        } else {
            const nextRecent: DataRecent = {
                nama: desc.nama,
                nama_latin: desc.nama_latin,
                ayat: ayat.nomor.toString(),
                id: ayatId,
                id_surah: desc.nomor.toString()
            };
            window.localStorage.setItem("recent_read", JSON.stringify(nextRecent));
            setRecentRead(nextRecent);
        }
    };

    const handleScrollToMarked = () => {
        if (!recentRead?.id) return;
        const el: HTMLElement | null = document.getElementById(recentRead.id);
        if (el) {
            el.scrollIntoView({
                block: "center",
                behavior: "smooth"
            });
        }
    };

    const query = searchParams.get("Ayah") ?? "";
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

    const tempatTurun = desc?.tempat_turun
        ? desc.tempat_turun.toLowerCase() === 'mekah'
            ? 'Makkiyah'
            : 'Madaniyah'
        : '';

    return (
        <>
            <div className="detail-hero">
                <Link to="/surah" className="hero-title">القرآن الكريم</Link>
                {ayahLoading && <DescSkeleton />}
                {!ayahLoading && desc && (
                    <div className="desc-container">
                        <div className="header-desc">
                            <div>
                                <p className="desc-nama-latin">{desc.nama_latin}</p>
                                <p className="desc-arti">{desc.arti}</p>
                                <p className="desc-tempat-turun">{tempatTurun}</p>
                            </div>
                            <div className="text-right">
                                <h1 className="desc-nama">{desc.nama}</h1>
                                <p className="desc-jumlah-ayat">{desc.jumlah_ayat.toLocaleString('ar-EG')} آية</p>
                            </div>
                        </div>
                        {isMarkedInCurrentSurah && recentRead && (
                            <div className="px-5 pb-5">
                                <button type="button" onClick={handleScrollToMarked} className="btn m-0">
                                    Lanjutkan membaca (Ayat {recentRead.ayat})
                                </button>
                            </div>
                        )}
                    </div>
                )}
            </div>
            <div className="nav-box mt-0 justify-center border-t border-b border-zinc-200 dark:border-zinc-800">
                <div className="flex gap-3 justify-between items-center w-full max-w-[61.5rem]">
                    <Link
                        to="/surah"
                        aria-label="Kembali ke daftar surah"
                        className="text-2xl text-teal-500 dark:text-orange-500 w-auto rounded-full p-3 hover:bg-zinc-100 hover:dark:bg-zinc-950"
                    >
                        <FaArrowLeftLong />
                    </Link>
                    <div className="w-full max-w-[15rem] relative flex justify-end items-center">
                        <Input
                            text="Cari nomor atau arti ayat..."
                            identify="search"
                            value={query}
                            onChanges={handleSearchChange}
                            styles="pr-12 text-sm placeholder:text-zinc-400 dark:placeholder:text-zinc-600"
                        />
                        <div className="mr-0.5 py-2 px-4 absolute rounded-r-xl bg-zinc-100 dark:bg-zinc-900 pointer-events-none">
                            <IoSearch className="text-xl text-teal-500 dark:text-orange-500" />
                        </div>
                    </div>
                </div>
            </div>
            <div className="list-ayah-container">
                {errorMsg ? (
                    <div className="flex flex-col items-center gap-3 mt-5 px-5">
                        <p className="font-mulish text-lg text-teal-500 dark:text-orange-500 text-center">{errorMsg}</p>
                        <button
                            type="button"
                            onClick={() => id && loadSurah(id, true)}
                            className="btn m-0 w-auto rounded-full"
                        >
                            Coba Lagi
                        </button>
                    </div>
                ) : (
                    <div className="list-ayah flex flex-col items-center justify-start">
                        {ayahLoading && Array.from({ length: 10 }, (_, index) => (
                            <AyahSkeleton key={index} />
                        ))}
                        {!ayahLoading && filteredAyah.length > 0 ? (
                            filteredAyah.map((ayat: DetailAyat) => {
                                const isMarked = recentRead?.id === ayat.id.toString();
                                return (
                                    <ListAyat
                                        key={ayat.id}
                                        ayat={ayat}
                                        namaLatin={desc?.nama_latin}
                                        isMarked={isMarked}
                                        onToggleMark={handleToggleMark}
                                    />
                                );
                            })
                        ) : (
                            !ayahLoading && (
                                <p className="font-mulish text-lg mt-5 text-teal-500 dark:text-orange-500">
                                    Ayat tidak ditemukan.
                                </p>
                            )
                        )}
                    </div>
                )}
            </div>
            <div className="mt-auto border-t border-zinc-200 bg-zinc-50 w-full sticky bottom-0 flex justify-center items-center dark:bg-zinc-900 dark:border-zinc-800">
                <div className="flex flex-wrap gap-3 p-5 justify-between items-center w-full max-w-[61.5rem]">
                    {!before ? (
                        <button type="button" disabled className="bg-zinc-200 text-zinc-400 m-0 btn w-auto items-center dark:bg-zinc-800 dark:text-zinc-600">
                            <FaArrowLeftLong className="mr-2" />
                            Sebelumnya
                        </button>
                    ) : (
                        <Link to={`/surah/${before.nomor}`} className="m-0 btn w-auto items-center">
                            <FaArrowLeftLong className="mr-2" />
                            Sebelumnya
                        </Link>
                    )}
                    {!after ? (
                        <button type="button" disabled className="bg-zinc-200 text-zinc-400 m-0 btn w-auto items-center dark:bg-zinc-800 dark:text-zinc-600">
                            Selanjutnya
                            <FaArrowRightLong className="ml-2" />
                        </button>
                    ) : (
                        <Link to={`/surah/${after.nomor}`} className="m-0 btn w-auto items-center">
                            Selanjutnya
                            <FaArrowRightLong className="ml-2" />
                        </Link>
                    )}
                </div>
            </div>
        </>
    );
}

interface ListAyatProps {
    ayat: DetailAyat;
    namaLatin?: string;
    isMarked: boolean;
    onToggleMark: (ayat: DetailAyat) => void;
}

function ListAyat({ ayat, namaLatin, isMarked, onToggleMark }: ListAyatProps) {
    const [copied, setCopied] = useState<boolean>(false);

    const formattedArabic = (ayat.ar || '').replace(/ ࣖ/g, '').replace(/\u0656/g, 'ٍ');
    const copyText = `${namaLatin ? `QS. ${namaLatin} Ayat ${ayat.nomor}\n\n` : ''}${formattedArabic}\n\nArtinya:\n${ayat.idn}`;

    const handleCopy = async () => {
        window.navigator.vibrate?.(100);
        try {
            await window.navigator.clipboard?.writeText(copyText);
            setCopied(true);
            setTimeout(() => {
                setCopied(false);
            }, 1500);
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
                    title: namaLatin ? `Alquranqu - ${namaLatin} Ayat ${ayat.nomor}` : 'Alquranqu'
                });
            } catch {
                // User cancelled share dialog
            }
        } else {
            await handleCopy();
        }
    };

    return (
        <div
            className={`ayat-box pt-6 max-w-[61.5rem] ${isMarked ? 'sm:border-2 sm:border-teal-500 sm:dark:border-orange-500' : ''}`}
            id={ayat.id.toString()}
        >
            <div dir="rtl" className="w-full">
                <h2 className={`ayat-arab ${isMarked ? 'bg-teal-100 dark:bg-orange-950' : ''}`}>
                    {formattedArabic}
                    <span className="ayat-nomor">
                        {' '}&#64831;{ayat.nomor.toLocaleString('ar-EG')}&#64830;
                    </span>
                </h2>
            </div>
            <div className="w-full mt-3">
                <p className="ayat-tr">{parse(ayat.tr || '')}</p>
            </div>
            <div className="w-full mt-1.5">
                <p className="ayat-idn">{ayat.idn}</p>
            </div>
            <div className="w-full flex justify-start gap-3">
                <button
                    type="button"
                    className="items-center btn rounded-full w-auto gap-2"
                    onClick={() => onToggleMark(ayat)}
                >
                    {isMarked ? <FaBookmark /> : <FaRegBookmark />}
                    {isMarked ? "Ditandai" : "Tandai"}
                </button>
                <button
                    type="button"
                    aria-label="Salin ayat"
                    className="items-center btn rounded-full px-3 w-auto bg-zinc-200 text-teal-500 dark:text-orange-500 dark:bg-zinc-800"
                    onClick={handleCopy}
                >
                    {copied ? <FaCheck /> : <FaRegCopy />}
                </button>
                <button
                    type="button"
                    aria-label="Bagikan ayat"
                    onClick={handleShare}
                    className="items-center btn rounded-full px-3 w-auto bg-zinc-200 text-teal-500 dark:text-orange-500 dark:bg-zinc-800"
                >
                    <FaRegShareFromSquare />
                </button>
            </div>
        </div>
    );
}