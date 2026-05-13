import { Link, useSearchParams } from 'react-router';
import { EventSelect } from '../components/EventSelect';
import { toISODate } from '../lib/week';

// URL-as-state instead of Context: the date is shareable, refresh-safe,
// and the browser back button "just works". This is the lift that replaces
// the EventSelectContext idea.
export default function EventsPage() {
	const [params, setParams] = useSearchParams();
	const date = params.get('date') ?? toISODate(new Date());

	const setDate = (next: string) => {
		const updated = new URLSearchParams(params);
		if (next) updated.set('date', next);
		else updated.delete('date');
		setParams(updated, { replace: true });
	};

	return (
		<main className="space-y-4 p-2">
			<h1 className="text-2xl font-bold">Events</h1>
			<EventSelect date={date} onDateChange={setDate} />
			<nav>
				<Link to="/" className="text-primary underline-offset-4 hover:underline">
					← Home
				</Link>
			</nav>
		</main>
	);
}
