import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import ThemeToggle from '../components/ThemeToggle.tsx';

export default function NotFound() {
    useEffect(() => {
        document.title = 'Halaman Tidak Ditemukan — Alquranqu';
    }, []);

    return (
        <div className="app-shell">
            <header className="container-wide flex items-center justify-between py-5">
                <Link to="/" className="text-base font-bold tracking-tight text-ink">
                    Alquranqu
                </Link>
                <ThemeToggle />
            </header>

            <main className="flex-1 flex items-center justify-center px-4 py-12">
                <div className="w-full max-w-md text-center">
                    <p className="text-sm font-semibold uppercase tracking-widest text-accent">
                        404
                    </p>
                    <h1 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-ink">
                        Halaman Tidak Ditemukan
                    </h1>
                    <p className="mt-2 text-sm text-ink-secondary leading-relaxed">
                        Halaman yang Anda tuju tidak tersedia atau telah dipindahkan.
                    </p>
                    <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                        <Link className="btn-primary" to="/surah">
                            Daftar Surah
                        </Link>
                        <Link className="btn-secondary" to="/">
                            Beranda
                        </Link>
                        <Link className="btn-secondary" to="/kebijakan_privasi">
                            Kebijakan Privasi
                        </Link>
                    </div>
                </div>
            </main>
        </div>
    );
}