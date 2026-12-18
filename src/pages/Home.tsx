import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRightLong, FaBookmark } from 'react-icons/fa6';
import ThemeToggle from '../components/ThemeToggle.tsx';
import type { DataRecent } from '../types/DataRecent.interface.ts';
import { getRecentRead } from '../utils/storage.ts';

export default function Home() {
    const [recent, setRecent] = useState<DataRecent | null>(null);

    useEffect(() => {
        document.title = "Alquranqu | Al-Qur'an & Terjemahan";
        setRecent(getRecentRead());
    }, []);

    return (
        <div className="app-shell">
            <header className="container-wide flex items-center justify-between py-5">
                <Link to="/" className="text-base font-bold tracking-tight text-ink">
                    Alquranqu
                </Link>
                <ThemeToggle />
            </header>

            <main className="flex-1 flex items-center justify-center px-4 py-12 sm:py-16">
                <div className="w-full max-w-xl text-center">
                    <h1
                        dir="rtl"
                        className="font-kufi text-5xl sm:text-6xl font-normal text-accent leading-snug"
                    >
                        القرآن الكريم
                    </h1>

                    <div className="my-7 flex items-center justify-center gap-4 text-gold/75" aria-hidden="true">
                        <span className="h-px w-14 bg-hairline" />
                        <span className="text-lg leading-none">۞</span>
                        <span className="h-px w-14 bg-hairline" />
                    </div>

                    <p
                        dir="rtl"
                        className="font-arab text-2xl sm:text-3xl text-ink leading-[2.2]"
                    >
                        لَّا يَمَسُّهُۥٓ إِلَّا ٱلْمُطَهَّرُونَ
                    </p>
                    <p className="mt-2 text-sm text-ink-secondary leading-relaxed">
                        &ldquo;Tidak ada yang menyentuhnya selain hamba-hamba yang disucikan.&rdquo;
                        <span className="block text-xs text-ink-muted mt-1">QS. Al-Waqi&apos;ah: 79</span>
                    </p>

                    <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3">
                        <Link
                            id="cta-start-reading"
                            to="/surah"
                            className="btn-primary w-full sm:w-auto px-7 py-3 rounded-xl"
                        >
                            <span>Mulai Membaca</span>
                            <FaArrowRightLong className="text-xs" />
                        </Link>
                        {recent && (
                            <Link
                                id="cta-continue-reading"
                                to={`/surah/${recent.id_surah}`}
                                className="btn-secondary w-full sm:w-auto px-5 py-3 rounded-xl"
                            >
                                <FaBookmark className="text-xs text-accent" />
                                <span>
                                    Lanjutkan: {recent.nama_latin} ({recent.ayat})
                                </span>
                            </Link>
                        )}
                    </div>
                </div>
            </main>

            <footer className="container-wide py-6 text-center text-xs text-ink-muted">
                <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
                    <span>Teks Arab, transliterasi, dan terjemahan bahasa Indonesia</span>
                    <span aria-hidden="true">·</span>
                    <Link to="/kebijakan_privasi" className="hover:text-ink transition-colors">
                        Kebijakan Privasi
                    </Link>
                </div>
            </footer>
        </div>
    );
}