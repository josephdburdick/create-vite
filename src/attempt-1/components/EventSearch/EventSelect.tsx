import { type Day } from '@/lib/types';
import { EventSearchInput } from './EventSearchInput';

import { EventSearchTable } from './EventSearchTable';
import React from 'react';

type EventSelectProps = {
	isLoading: boolean;
	data: Day[];
};

const defaultValue = {
	day: '',
	data: [],
} as const;

const EventSelectContext = React.createContext(defaultValue);

export function EventSelect(props: EventSelectProps) {
	const { data, isLoading } = props;

	return isLoading ? (
		'loading...'
	) : (
		<div className="space-y-10">
			<EventSearchInput />
			<EventSearchTable />
		</div>
	);
}
