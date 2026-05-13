import { useMemo } from 'react';
import type { Day, EventItem } from '@/lib/types';
import { dayNumber, weekdayShort } from '../lib/week';

type Props = {
	range: string[];
	data: Day[];
	centerDate: string;
};

export function EventSearchTable({ range, data, centerDate }: Props) {
	// Index by date once so render is O(7) lookups instead of O(7 * n) scans
	// and so missing days render an empty cell rather than misalign columns.
	const byDate = useMemo(() => {
		const map = new Map<string, EventItem[]>();
		for (const d of data) map.set(d.date, d.events);
		return map;
	}, [data]);

	if (range.length === 0) return null;

	return (
		<div className="overflow-y-auto">
			<table className="w-full border-collapse text-sm">
				<caption className="sr-only">Events for the week centered on {centerDate}</caption>
				<thead>
					<tr>
						{range.map((iso) => (
							<th
								key={iso}
								scope="col"
								className={`border p-2 text-left ${iso === centerDate ? 'bg-accent' : ''}`}
							>
								<div className="font-semibold">{weekdayShort(iso)}</div>
								<div className="text-muted-foreground text-xs">
									{dayNumber(iso)}
								</div>
							</th>
						))}
					</tr>
				</thead>
				<tbody>
					<tr className="align-top">
						{range.map((iso) => (
							<DayCell key={iso} events={byDate.get(iso) ?? []} />
						))}
					</tr>
				</tbody>
			</table>
		</div>
	);
}

function DayCell({ events }: { events: EventItem[] }) {
	if (events.length === 0) {
		return (
			<td className="border p-2">
				<span className="text-muted-foreground text-xs">—</span>
			</td>
		);
	}
	return (
		<td className="border p-2">
			<ul className="space-y-1">
				{events.map((e) => (
					<li key={e.id}>
						<div className="font-medium">{e.title}</div>
						<div className="text-muted-foreground text-xs">
							{formatTime(e.start)}–{formatTime(e.end)}
						</div>
						{e.location ? (
							<div className="text-muted-foreground text-xs">{e.location}</div>
						) : null}
					</li>
				))}
			</ul>
		</td>
	);
}

function formatTime(iso: string): string {
	return new Date(iso).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
}
