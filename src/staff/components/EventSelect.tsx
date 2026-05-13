import { useDebouncedValue } from '../hooks/useDebouncedValue';
import { useWeeklyEvents } from '../hooks/useWeeklyEvents';
import { EventSearchInput } from './EventSearchInput';
import { EventSearchTable } from './EventSearchTable';

type Props = {
	date: string;
	onDateChange: (next: string) => void;
};

// No Context: two siblings + a parent is the canonical case for prop-drilling.
// State (the `date`) lives one level up (URL params in EventsPage), this
// component just owns the data dependency.
export function EventSelect({ date, onDateChange }: Props) {
	const debouncedDate = useDebouncedValue(date, 250);
	const state = useWeeklyEvents(debouncedDate || null);

	return (
		<section className="space-y-6" aria-busy={state.status === 'loading'}>
			<EventSearchInput value={date} onValueChange={onDateChange} />

			{state.status === 'error' ? (
				<p role="alert" className="text-destructive">
					Couldn't load events: {state.error.message}
				</p>
			) : null}

			{debouncedDate ? (
				<EventSearchTable
					range={state.range}
					data={state.data}
					centerDate={debouncedDate}
				/>
			) : (
				<p className="text-muted-foreground">Pick a date to see the week.</p>
			)}
		</section>
	);
}
