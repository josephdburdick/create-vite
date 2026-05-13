import type { Day } from '@/lib/types';
import { mockWeekData } from '@/lib/data';

export type DateRange = { start: string; end: string };

// Shape matches what a real backend would expose: a range query, not
// "give me everything and filter on the client". Mirrors the contract you
// would write against fetch(`/events?start=...&end=...`).
export async function fetchEventsInRange(
	range: DateRange,
	signal?: AbortSignal,
): Promise<Day[]> {
	await abortableDelay(300, signal);
	return mockWeekData.filter((d) => d.date >= range.start && d.date <= range.end);
}

function abortableDelay(ms: number, signal?: AbortSignal): Promise<void> {
	return new Promise((resolve, reject) => {
		if (signal?.aborted) {
			reject(new DOMException('Aborted', 'AbortError'));
			return;
		}
		const id = setTimeout(resolve, ms);
		signal?.addEventListener('abort', () => {
			clearTimeout(id);
			reject(new DOMException('Aborted', 'AbortError'));
		});
	});
}
