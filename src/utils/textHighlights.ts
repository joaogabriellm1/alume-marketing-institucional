export type TextAccent = string | readonly string[];

export interface HighlightRange {
    start: number;
    end: number;
}

export function getHighlightRanges(text: string, accent: TextAccent): HighlightRange[] {
    const values = typeof accent === 'string' ? [accent] : accent;
    const ranges = values.flatMap((value) => {
        const start = value ? text.indexOf(value) : -1;
        return start < 0 ? [] : [{ start, end: start + value.length }];
    });
    const merged: HighlightRange[] = [];
    for (const range of ranges.sort((a, b) => a.start - b.start)) {
        const previous = merged.at(-1);
        if (previous && range.start <= previous.end) {
            previous.end = Math.max(previous.end, range.end);
        } else {
            merged.push({ ...range });
        }
    }
    return merged;
}

export function splitHighlightedText(text: string, ranges: readonly HighlightRange[]) {
    const parts: { text: string; highlighted: boolean }[] = [];
    let position = 0;
    for (const range of ranges) {
        if (range.start > position) {
            parts.push({ text: text.slice(position, range.start), highlighted: false });
        }
        parts.push({ text: text.slice(range.start, range.end), highlighted: true });
        position = range.end;
    }
    if (position < text.length) {
        parts.push({ text: text.slice(position), highlighted: false });
    }
    return parts;
}
