export function formatArabicText(raw: string): string {
    return (raw || '').replace(/ ࣖ/g, '').replace(/\u0656/g, 'ٍ').trim();
}

export function toArabicDigits(value: number): string {
    return value.toLocaleString('ar-EG');
}

export function formatRevelationPlace(place?: string): 'Makkiyah' | 'Madaniyah' {
    return place?.toLowerCase() === 'mekah' ? 'Makkiyah' : 'Madaniyah';
}

export function formatAudioTime(seconds: number): string {
    if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}
