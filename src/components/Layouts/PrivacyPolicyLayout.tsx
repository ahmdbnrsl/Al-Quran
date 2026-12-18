import P from '../Elements/Paragraph.tsx';

export default function PrivacyPolicyLayout() {
    return (
        <article className="container-reading py-10 sm:py-12">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
                Kebijakan Privasi
            </h1>
            <p className="mt-2 text-xs font-medium text-ink-muted">
                Terakhir diperbarui: 18 Desember 2026
            </p>

            <div className="mt-6 border-t border-hairline pt-6 space-y-6">
                <section>
                    <P>
                        Kebijakan Privasi ini menjelaskan bagaimana Alquranqu mengelola informasi saat Anda menggunakan
                        layanan kami. Alquranqu dapat digunakan secara langsung tanpa memerlukan pendaftaran, login,
                        atau pembuatan akun.
                    </P>
                </section>

                <section>
                    <h2 className="text-lg font-semibold text-ink">Data yang Disimpan</h2>
                    <P>
                        Kami tidak mengumpulkan, menyimpan, atau mengirimkan data pribadi Anda ke server mana pun.
                    </P>
                    <h3 className="mt-4 text-base font-semibold text-ink">Penyimpanan Lokal (Local Storage)</h3>
                    <P>
                        Aplikasi ini menggunakan <strong className="font-semibold text-ink">Local Storage</strong> pada
                        browser Anda semata-mata untuk menyimpan penanda ayat terakhir dibaca, preferensi tampilan baca
                        (tema, ukuran huruf Arab, tampilan transliterasi/terjemahan), serta cache daftar dan isi surah
                        agar lebih cepat diakses. Data tersebut hanya tersimpan di perangkat Anda dan dapat dihapus
                        kapan saja melalui pengaturan browser Anda.
                    </P>
                </section>

                <section>
                    <h2 className="text-lg font-semibold text-ink">Layanan Pihak Ketiga</h2>
                    <P>
                        Data teks Al-Qur&apos;an, terjemahan, dan audio murottal diambil dari API publik Al-Qur&apos;an.
                        Tautan menuju situs pihak ketiga tunduk pada kebijakan privasi masing-masing situs tersebut.
                    </P>
                </section>

                <section>
                    <h2 className="text-lg font-semibold text-ink">Perubahan Kebijakan Privasi</h2>
                    <P>
                        Kami dapat memperbarui Kebijakan Privasi ini sewaktu-waktu. Setiap perubahan akan ditampilkan
                        pada halaman ini beserta tanggal pembaruan terbaru.
                    </P>
                </section>

                <section>
                    <h2 className="text-lg font-semibold text-ink">Kontak</h2>
                    <P>
                        Jika Anda memiliki pertanyaan mengenai Kebijakan Privasi ini, silakan hubungi kami melalui{' '}
                        <a
                            className="font-medium text-accent underline underline-offset-2 hover:text-accent-hover"
                            href="https://wa.me/6288216018165"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            088216018165
                        </a>
                        .
                    </P>
                </section>
            </div>
        </article>
    );
}