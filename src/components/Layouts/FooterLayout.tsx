import { Link } from 'react-router-dom';
import {
    FaInstagram,
    FaXTwitter,
    FaLinkedin,
    FaTiktok,
    FaGithub
} from "react-icons/fa6";

export default function FooterLayout() {
    const isDarkMode = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    return (
        <footer className="footer-container">
            <div className="footer mt-5">
                <div className="flex flex-col">
                    <h2 className="footer-title">Navigasi</h2>
                    <Link to="/" className="footer-navigate">Beranda</Link>
                    <Link to="/surah" className="footer-navigate">Surah</Link>
                </div>
                <div className="flex flex-col">
                    <h2 className="footer-title">Informasi</h2>
                    <Link to="/kebijakan_privasi" className="footer-navigate">Kebijakan Privasi</Link>
                </div>
                <div className="flex flex-col">
                    <h2 className="footer-title">Fitur</h2>
                    <Link to="/surah" className="footer-navigate">Terjemah bahasa Indonesia</Link>
                    <Link to="/surah" className="footer-navigate">Pencarian surah dan ayat</Link>
                    <Link to="/surah" className="footer-navigate">Penandaan terakhir dibaca</Link>
                </div>
                <div className="flex flex-col">
                    <h2 className="footer-title">Teknologi</h2>
                    <a href="https://react.dev" target="_blank" rel="noopener noreferrer" className="footer-navigate">React JS</a>
                    <a href="https://tailwindcss.com" target="_blank" rel="noopener noreferrer" className="footer-navigate">Tailwind CSS</a>
                    <a href="https://vitejs.dev" target="_blank" rel="noopener noreferrer" className="footer-navigate">Vite</a>
                    <a href="https://www.typescriptlang.org" target="_blank" rel="noopener noreferrer" className="footer-navigate">TypeScript</a>
                </div>
                <div className="flex flex-col items-center w-full">
                    <img
                        src={isDarkMode ? '/logo/dark_logo.png' : '/logo/light_logo.png'}
                        alt="Logo Alquranqu"
                        width={70}
                        height={70}
                    />
                    <h2 className="font-mulish font-black text-xl -mt-3 mb-0 border-b-0 text-teal-500 dark:text-orange-500">Alquranqu</h2>
                    <div className="flex flex-wrap justify-center gap-4 mt-2">
                        <a href="https://instagram.com/ahmd.bn.tsx" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="footer-navigate text-lg">
                            <FaInstagram />
                        </a>
                        <a href="https://twitter.com/LiviaOdrig88804" target="_blank" rel="noopener noreferrer" aria-label="X / Twitter" className="footer-navigate text-lg">
                            <FaXTwitter />
                        </a>
                        <a href="https://www.linkedin.com/in/ahmad-beny-15391b289?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="footer-navigate text-lg">
                            <FaLinkedin />
                        </a>
                        <a href="https://www.tiktok.com/@then_benbennnnn23.exs?_t=8mDalLhRUhk&_r=1" target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="footer-navigate text-lg">
                            <FaTiktok />
                        </a>
                        <a href="https://github.com/ahmdbnrsl" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="footer-navigate text-lg">
                            <FaGithub />
                        </a>
                    </div>
                    <p className="mt-2 text-sm font-mulish text-zinc-900 dark:text-zinc-500">© 2024 | Ahmad Beni Rusli | Untuk Allah</p>
                </div>
            </div>
        </footer>
    );
}