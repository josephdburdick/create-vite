import { useEffect, useReducer } from 'react';
import type { Day } from '@/lib/types';
import { fetchEventsInRange } from '../lib/data';
import { getWeekRange } from '../lib/week';

// Discriminated union beats `{ data, isLoading, error }` booleans:
// impossible states (loading + error) are unrepresentable, and callers
// pattern-match instead of guarding three flags.
export type WeeklyEventsState =
	| { status: 'idle'; range: string[]; data: Day[] }
	| { status: 'loading'; range: string[]; data: Day[] }
	| { status: 'success'; range: string[]; data: Day[] }
	| { status: 'error'; range: string[]; data: Day[]; error: Error };

type Action =
	| { type: 'fetch'; range: string[] }
	| { type: 'success'; data: Day[] }
	| { type: 'error'; error: Error };

function reducer(state: WeeklyEventsState, action: Action): WeeklyEventsState {
	switch (action.type) {
		case 'fetch':
			// Keep previous data visible during refetch — avoids table flicker.
			return { status: 'loading', range: action.range, data: state.data };
		case 'success':
			return { status: 'success', range: state.range, data: action.data };
		case 'error':
			return { status: 'error', range: state.range, data: state.data, error: action.error };
	}
}

const INITIAL: WeeklyEventsState = { status: 'idle', range: [], data: [] };

export function useWeeklyEvents(centerDate: string | null): WeeklyEventsState {
	const [state, dispatch] = useReducer(reducer, INITIAL);

	useEffect(() => {
		if (!centerDate) return;

		const range = getWeekRange(centerDate);
		const controller = new AbortController();
		dispatch({ type: 'fetch', range });

		fetchEventsInRange(
			{ start: range[0], end: range[range.length - 1] },
			controller.signal,
		)
			.then((data) => dispatch({ type: 'success', data }))
			.catch((err: unknown) => {
				if (err instanceof DOMException && err.name === 'AbortError') return;
				dispatch({
					type: 'error',
					error: err instanceof Error ? err : new Error('Unknown error'),
				});
			});

		return () => controller.abort();
	}, [centerDate]);

	return state;
}
