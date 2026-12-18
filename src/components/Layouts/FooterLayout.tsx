import { Link } from 'react-router-dom';
import {
    FaInstagram,
    FaXTwitter,
    FaLinkedin,
    FaTiktok,
    FaGithub,
} from 'react-icons/fa6';

export default function FooterLayout() {
    return (
        <footer className="mt-auto border-t border-hairline bg-surface/60">
            <div className="container-wide py-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
                    <div className="sm:col-span-2 md:col-span-1">
                        <Link to="/" className="inline-flex items-baseline gap-2 text-ink hover:text-accent transition-colors">
                            <span className="text-base font-bold tracking-tight">Alquranqu</span>
                        </Link>
                        <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                            Al-Qur&apos;an digital dengan teks Arab yang nyaman dibaca, transliterasi,
                            terjemahan bahasa Indonesia, dan murottal.
                        </p>
                    </div>

                    <div>
                        <h2 className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                            Navigasi
                        </h2>
                        <ul className="mt-3 space-y-2 text-sm text-ink-secondary">
                            <li>
                                <Link to="/" className="hover:text-accent transition-colors">
                                    Beranda
                                </Link>
                            </li>
                            <li>
                                <Link to="/surah" className="hover:text-accent transition-colors">
                                    Daftar Surah
                                </Link>
                            </li>
                            <li>
                                <Link to="/kebijakan_privasi" className="hover:text-accent transition-colors">
                                    Kebijakan Privasi
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h2 className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                            Teknologi
                        </h2>
                        <ul className="mt-3 space-y-2 text-sm text-ink-secondary">
                            <li>
                                <a href="https://react.dev" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
                                    React
                                </a>
                            </li>
                            <li>
                                <a href="https://tailwindcss.com" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
                                    Tailwind CSS
                                </a>
                            </li>
                            <li>
                                <a href="https://vitejs.dev" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
                                    Vite
                                </a>
                            </li>
                            <li>
                                <a href="https://www.typescriptlang.org" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
                                    TypeScript
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h2 className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                            Tautan
                        </h2>
                        <div className="mt-3 flex flex-wrap items-center gap-2">
                            <a
                                href="https://instagram.com/ahmd.bn.tsx"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Instagram"
                                className="btn-icon border border-hairline bg-surface"
                            >
                                <FaInstagram className="text-sm" />
                            </a>
                            <a
                                href="https://twitter.com/LiviaOdrig88804"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="X / Twitter"
                                className="btn-icon border border-hairline bg-surface"
                            >
                                <FaXTwitter className="text-sm" />
                            </a>
                            <a
                                href="https://www.linkedin.com/in/ahmad-beny-15391b289?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedIn"
                                className="btn-icon border border-hairline bg-surface"
                            >
                                <FaLinkedin className="text-sm" />
                            </a>
                            <a
                                href="https://www.tiktok.com/@then_benbennnnn23.exs?_t=8mDalLhRUhk&_r=1"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="TikTok"
                                className="btn-icon border border-hairline bg-surface"
                            >
                                <FaTiktok className="text-sm" />
                            </a>
                            <a
                                href="https://github.com/ahmdbnrsl"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="GitHub"
                                className="btn-icon border border-hairline bg-surface"
                            >
                                <FaGithub className="text-sm" />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="mt-8 border-t border-hairline pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-ink-muted">
                    <p>© 2024 Ahmad Beni Rusli · Untuk Allah</p>
                    <p dir="rtl" className="font-kufi text-base text-accent/80">
                        القرآن الكريم
                    </p>
                </div>
            </div>
        </footer>
    );
}