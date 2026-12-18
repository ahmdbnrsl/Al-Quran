import axios from 'axios';
import type { DetailSurahs } from '../../types/ResultDetailSurah.interface.ts';

const DEFAULT_API_URL = 'https://equran.id/api/';
const urlApi: string = (import.meta.env.VITE_URLAPI || DEFAULT_API_URL).replace(/\/?$/, '/');

export const detailSurah = async (id: string): Promise<DetailSurahs> => {
    const res = await axios.get<DetailSurahs>(`${urlApi}surat/${id}`);
    return res.data;
};