import axios from 'axios';
import type { ResultListSurah } from '../../types/ResultListSurah.interface.ts';

const DEFAULT_API_URL = 'https://quran-api.santrikoding.com/api/';
const urlApi: string = (import.meta.env.VITE_URLAPI || DEFAULT_API_URL).replace(/\/?$/, '/');

export const listSurah = async (): Promise<ResultListSurah[]> => {
    const res = await axios.get<ResultListSurah[]>(`${urlApi}surah`);
    return res.data;
};