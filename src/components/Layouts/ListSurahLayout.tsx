import { useState, useEffect, useCallback, ChangeEvent } from 'react';
import { FaArrowRightLong } from "react-icons/fa6";
import { IoSearch } from "react-icons/io5";
import { Link, useSearchParams } from "react-router-dom";

import { listSurah } from '../../service/FetchData/ListSurah.service.ts';
import type { ResultListSurah, DetailList } from '../../types/ResultListSurah.interface.ts';
import type { DataRecent } from '../../types/DataRecent.interface.ts';

import Input from '../Elements/Input.tsx';
import ListSurahSkeleton from '../Skeletons/ListSurah.skeleton.tsx';

function safeJsonParse<T>(raw: string | null): T | null {
    if (!raw) return null;
    try {
        return JSON.parse(raw) as T;
    } catch {
        return null;
    }
}

export default function ListSurahLayout() {
    const [recent, setRecent] = useState<DataRecent | null>(null);
    const [searchParams, setSearchParams] = useSearchParams();
    const [surahs, setSurahs] = useState<ResultListSurah[]>([]);
    const [loadingSurah, setLoadingSurah] = useState<boolean>(true);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);

    useEffect(() => {
        window.scrollTo({ top: 0 });
        const storedRecent = safeJsonParse<DataRecent>(window.localStorage.getItem('recent_read'));
        setRecent(storedRecent);
    }, []);

    const fetchSurahs = useCallback(async (forceRefresh = false) => {
        setLoadingSurah(true);
        setErrorMsg(null);

        if (!forceRefresh) {
            const cached = safeJsonParse<ResultListSurah[]>(window.localStorage.getItem('list_surah'));
            if (Array.isArray(cached) && cached.length > 0) {
                setSurahs(cached);
                setLoadingSurah(false);
                return;
            }
        }

        try {
            const result = await listSurah();
            if (Array.isArray(result) && result.length > 0) {
                setSurahs(result);
                window.localStorage.setItem('list_surah', JSON.stringify(result));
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

    const handleSearchChange = (e: ChangeEvent<HTMLInputElement>): void => {
        const nextParams = new URLSearchParams(searchParams);
        if (e.target.value !== "") {
            nextParams.set("cari", e.target.value);
        } else {
            nextParams.delete("cari");
        }
        setSearchParams(nextParams, { replace: true });
    };

    const query = searchParams.get("cari") ?? "";
    const trimmedQuery = query.trim().toLowerCase();

    const filteredSurah = surahs.filter((surah: DetailList): boolean => {
        if (!trimmedQuery) return true;
        return (
            surah.nama_latin.toLowerCase().includes(trimmedQuery) ||
            surah.arti.toLowerCase().includes(trimmedQuery) ||
            surah.nomor.toString().includes(trimmedQuery)
        );
    });

    return (
        <>
            <div className="hero-box">
                <Link to="/" className="hero-title">القرآن الكريم</Link>
                {recent ? (
                    <Link to={`/surah/${recent.id_surah}`} className="history-box items-center">
                        <div>
                            <p className="desc-tempat-turun flex items-center">
                                Lanjutkan membaca
                                <FaArrowRightLong className="ml-2" />
                            </p>
                            <p className="desc-nama-latin">
                                {recent.nama_latin}
                            </p>
                            <p className="desc-arti">
                                Ayat {recent.ayat}
                            </p>
                        </div>
                        <div>
                            <h2 className="desc-nama">
                                {recent.nama}
                            </h2>
                        </div>
                    </Link>
                ) : (
                    <div className="history-box items-center justify-center">
                        <p className="text-lg font-mulish text-teal-300 dark:text-orange-300">Belum ada bacaan</p>
                    </div>
                )}
            </div>
            <div className="nav-box items-center flex-col">
                <div className="nav-box max-w-[61.5rem] pt-1 px-0 pb-0 shadow-none gap-3">
                    <Link
                        to="/"
                        className="font-mulish font-black text-xl text-teal-500 dark:text-orange-500 shrink-0"
                    >
                        Alquranqu
                    </Link>
                    <div className="w-full max-w-xs relative flex justify-end items-center">
                        <Input
                            text="Cari surah atau nomor..."
                            identify="search"
                            value={query}
                            onChanges={handleSearchChange}
                            styles="pr-12 placeholder:text-zinc-400 dark:placeholder:text-zinc-600"
                        />
                        <div className="mr-0.5 py-2 px-4 absolute rounded-r-xl bg-zinc-100 dark:bg-zinc-900 pointer-events-none">
                            <IoSearch className="text-xl text-teal-500 dark:text-orange-500" />
                        </div>
                    </div>
                </div>
            </div>
            <div className="list-surah-container">
                {errorMsg ? (
                    <div className="flex flex-col items-center gap-3 mt-5">
                        <p className="text-lg font-mulish text-teal-500 dark:text-orange-500 text-center">{errorMsg}</p>
                        <button
                            type="button"
                            onClick={() => fetchSurahs(true)}
                            className="btn m-0 w-auto rounded-full"
                        >
                            Coba Lagi
                        </button>
                    </div>
                ) : (
                    <div className="list-surah grid grid-cols-auto-fit">
                        {loadingSurah && Array.from({ length: 18 }, (_, index) => (
                            <ListSurahSkeleton key={index} />
                        ))}
                        {!loadingSurah && filteredSurah.length > 0 ? (
                            filteredSurah.map((surah: DetailList) => (
                                <BoxSurah key={surah.nomor} surah={surah} />
                            ))
                        ) : (
                            !loadingSurah && (
                                <p className="text-lg mt-5 font-mulish text-teal-500 dark:text-orange-500 col-span-full text-center">
                                    Surah tidak ditemukan.
                                </p>
                            )
                        )}
                    </div>
                )}
            </div>
        </>
    );
}

function BoxSurah({ surah }: { surah: DetailList }) {
    const tempatTurun = surah.tempat_turun.toLowerCase() === 'mekah' ? 'Makkiyah' : 'Madaniyah';

    return (
        <Link
            to={`/surah/${surah.nomor}`}
            className="surah-box"
        >
            <div className="flex items-center gap-3">
                <div className="icon-star">
                    ۞
                </div>
                <div className="text-left">
                    <p className="nama_surah">{surah.nomor}. {surah.nama_latin}</p>
                    <p className="arti_surah">{surah.arti}</p>
                    <p className="arti_surah">{tempatTurun} | {surah.jumlah_ayat} Ayat</p>
                </div>
            </div>
            <div className="nama_surah_ar">{surah.nama}</div>
        </Link>
    );
}