import type { DataRecent } from '../types/DataRecent.interface.ts';
import type { DetailSurahs } from '../types/ResultDetailSurah.interface.ts';
import type { ResultListSurah } from '../types/ResultListSurah.interface.ts';

const RECENT_READ_KEY = 'recent_read';
const LIST_SURAH_KEY = 'list_surah_v2';
const SURAH_PREFIX = 'id_surah_v2_';

export function safeJsonParse<T>(raw: string | null): T | null {
    if (!raw) return null;
    try {
        return JSON.parse(raw) as T;
    } catch {
        return null;
    }
}

export function getRecentRead(): DataRecent | null {
    return safeJsonParse<DataRecent>(window.localStorage.getItem(RECENT_READ_KEY));
}

export function saveRecentRead(data: DataRecent): void {
    window.localStorage.setItem(RECENT_READ_KEY, JSON.stringify(data));
}

export function clearRecentRead(): void {
    window.localStorage.removeItem(RECENT_READ_KEY);
}

export function getCachedSurahList(): ResultListSurah[] | null {
    const cached = safeJsonParse<ResultListSurah[]>(window.localStorage.getItem(LIST_SURAH_KEY));
    return Array.isArray(cached) && cached.length > 0 ? cached : null;
}

export function saveCachedSurahList(list: ResultListSurah[]): void {
    window.localStorage.setItem(LIST_SURAH_KEY, JSON.stringify(list));
}

export function getCachedSurahDetail(surahId: string): DetailSurahs | null {
    const cached = safeJsonParse<DetailSurahs>(window.localStorage.getItem(`${SURAH_PREFIX}${surahId}`));
    return cached && Array.isArray(cached.ayat) ? cached : null;
}

export function saveCachedSurahDetail(detail: DetailSurahs): void {
    window.localStorage.setItem(`${SURAH_PREFIX}${detail.nomor}`, JSON.stringify(detail));
}
