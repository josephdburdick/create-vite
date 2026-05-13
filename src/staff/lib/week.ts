// Pure date helpers. Local-time semantics so "2026-05-12" means that calendar
// day regardless of the user's timezone — important when the input is `type=date`.

export function parseISODate(iso: string): Date {
	const [y, m, d] = iso.split('-').map(Number);
	return new Date(y, m - 1, d);
}

export function toISODate(d: Date): string {
	const y = d.getFullYear();
	const m = String(d.getMonth() + 1).padStart(2, '0');
	const day = String(d.getDate()).padStart(2, '0');
	return `${y}-${m}-${day}`;
}

export function addDays(iso: string, delta: number): string {
	const d = parseISODate(iso);
	d.setDate(d.getDate() + delta);
	return toISODate(d);
}

export function getWeekRange(centerISO: string, radius = 3): string[] {
	return Array.from({ length: radius * 2 + 1 }, (_, i) => addDays(centerISO, i - radius));
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;

export function weekdayShort(iso: string): string {
	return WEEKDAYS[parseISODate(iso).getDay()];
}

export function dayNumber(iso: string): string {
	const d = parseISODate(iso);

	return String(d.getDate()).padStart(2, '0');
}
