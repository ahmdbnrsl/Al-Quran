import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowLeftLong } from 'react-icons/fa6';
import PrivacyPolicyLayout from '../components/Layouts/PrivacyPolicyLayout.tsx';
import Footer from '../components/Layouts/FooterLayout.tsx';
import ThemeToggle from '../components/ThemeToggle.tsx';

export default function PrivacyPolicy() {
    useEffect(() => {
        document.title = 'Kebijakan Privasi — Alquranqu';
        window.scrollTo({ top: 0 });
    }, []);

    return (
        <div className="app-shell">
            <header className="sticky top-0 z-40 border-b border-hairline bg-canvas/90 backdrop-blur-md">
                <div className="container-reading flex h-16 items-center justify-between gap-4">
                    <Link
                        to="/surah"
                        className="inline-flex items-center gap-2 rounded-xl px-2.5 py-1.5 -ml-2.5 text-sm font-medium text-ink-secondary transition-colors hover:bg-subtle hover:text-ink"
                    >
                        <FaArrowLeftLong className="text-sm" />
                        <span>Daftar Surah</span>
                    </Link>
                    <ThemeToggle />
                </div>
            </header>
            <main className="flex-1">
                <PrivacyPolicyLayout />
            </main>
            <Footer />
        </div>
    );
}