import P from '../Elements/Paragraph.tsx';

export default function PrivacyPolicyLayout() {
    return (
        <div className="font-mulish p-5 flex flex-col w-full max-w-[61.5rem]">
            <h1 className="text-teal-500 text-3xl font-black dark:text-orange-500">Kebijakan Privasi</h1>
            <div className="mt-3">
                <p className="h-full text-lg font-bold text-zinc-700 dark:text-zinc-300">Terakhir diperbarui: 18 Desember 2026</p>
            </div>
            <P>
                Kebijakan Privasi ini menjelaskan bagaimana Alquranqu mengelola informasi saat Anda menggunakan layanan kami.
                Alquranqu dapat digunakan secara langsung tanpa memerlukan pendaftaran, login, atau pembuatan akun.
            </P>
            <h2 className="mt-3 text-2xl font-extrabold text-teal-500 dark:text-orange-500">Data yang Disimpan</h2>
            <P>
                Kami tidak mengumpulkan, menyimpan, atau mengirimkan data pribadi Anda ke server kami.
            </P>
            <h3 className="mt-3 text-xl font-bold text-zinc-700 dark:text-zinc-300">Penyimpanan Lokal (Local Storage)</h3>
            <P>
                Aplikasi ini menggunakan <strong>Local Storage</strong> pada browser Anda semata-mata untuk menyimpan
                penanda ayat terakhir dibaca dan cache daftar/isi surah agar aplikasi lebih cepat diakses. Data tersebut
                hanya tersimpan di perangkat Anda dan dapat dihapus kapan saja melalui pengaturan browser Anda.
            </P>
            <h2 className="mt-3 text-2xl font-extrabold text-teal-500 dark:text-orange-500">Layanan Pihak Ketiga</h2>
            <P>
                Data teks Al-Qur&apos;an dan terjemahannya diambil dari API publik Al-Qur&apos;an. Tautan menuju situs pihak ketiga
                (seperti media sosial atau dokumentasi teknologi) tunduk pada kebijakan privasi masing-masing situs tersebut.
            </P>
            <h2 className="mt-3 text-2xl font-extrabold text-teal-500 dark:text-orange-500">Perubahan Kebijakan Privasi</h2>
            <P>
                Kami dapat memperbarui Kebijakan Privasi ini sewaktu-waktu. Setiap perubahan akan ditampilkan pada halaman ini
                beserta tanggal pembaruan terbaru.
            </P>
            <h2 className="mt-3 text-2xl font-extrabold text-teal-500 dark:text-orange-500">Kontak</h2>
            <P>
                Jika Anda memiliki pertanyaan mengenai Kebijakan Privasi ini, silakan hubungi kami melalui{' '}
                <a className="text-blue-500 visited:text-red-500" href="https://wa.me/6288216018165" target="_blank" rel="noopener noreferrer">
                    088216018165
                </a>.
            </P>
        </div>
    );
}