import axios from 'axios';
import type { DetailSurahs } from '../../types/ResultDetailSurah.interface.ts';

const DEFAULT_API_URL = 'https://quran-api.santrikoding.com/api/';
const urlApi: string = (import.meta.env.VITE_URLAPI || DEFAULT_API_URL).replace(/\/?$/, '/');

export const detailSurah = async (id: string): Promise<DetailSurahs> => {
    const res = await axios.get<DetailSurahs>(`${urlApi}surah/${id}`);
    return res.data;
};