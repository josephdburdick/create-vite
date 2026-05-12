import { type Day } from '@/lib/types';
import { EventSearchInput } from './EventSearchInput';

import { EventSearchTable } from './EventSearchTable';

type EventSelectProps = {
	data: { days: Day[] };
};
export function EventSelect(props: EventSelectProps) {
	const { data } = props;

	console.log({ data });

	return (
		<div className="space-y-10">
			<EventSearchInput />
			<EventSearchTable />
		</div>
	);
}
