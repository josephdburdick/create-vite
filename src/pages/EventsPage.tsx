'use client';

import { useEffect, useState } from 'react';
import { Link } from 'react-router';

import { EventSelect } from '@/components/EventSelect';
import type { Day } from '@/lib/types';
import { getWeekData } from '@/lib/data';

const DatePage = () => {
	const [data, setData] = useState<Day[] | null>(null);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		const getData = async () => {
			try {
				const weekData = await getWeekData();
				if (!weekData) throw new Error('Could not get data');
			} catch (err) {
				if (err instanceof Error) {
					setError('Unknown Error');
					return;
				}

				setError(err.message);
			}
		};

		getData();
	}, []);

	const days = data.days;

	return (
		<div className="space-y-4 p-6">
			<EventSelect data={data} />

			<nav>
				<Link to="/" className="text-primary underline-offset-4 hover:underline">
					← Home
				</Link>
			</nav>
		</div>
	);
};

export default DatePage;
