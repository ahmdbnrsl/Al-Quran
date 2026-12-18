import axios from 'axios';
import type { ResultListSurah } from '../../types/ResultListSurah.interface.ts';

const DEFAULT_API_URL = 'https://equran.id/api/';
const urlApi: string = (import.meta.env.VITE_URLAPI || DEFAULT_API_URL).replace(/\/?$/, '/');

export const listSurah = async (): Promise<ResultListSurah[]> => {
    const res = await axios.get<ResultListSurah[]>(`${urlApi}surat`);
    return res.data;
};