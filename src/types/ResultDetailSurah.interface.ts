export interface DetailAyat {
    id: number;
    surah: number;
    nomor: number;
    ar: string;
    tr: string;
    idn: string;
}

export type Ayat = DetailAyat;

export interface SurahBeforeAfter {
    id?: number | string;
    nomor: number;
    nama: string;
    nama_latin: string;
    jumlah_ayat: number;
    tempat_turun: string;
    arti: string;
    deskripsi?: string;
    audio?: string;
}

export interface DetailSurahs {
    _id?: string;
    status?: boolean;
    nomor: number;
    nama: string;
    nama_latin: string;
    jumlah_ayat: number;
    tempat_turun: string;
    arti: string;
    deskripsi?: string;
    audio?: string;
    ayat?: DetailAyat[];
    surat_selanjutnya?: SurahBeforeAfter | false;
    surat_sebelumnya?: SurahBeforeAfter | false;
}