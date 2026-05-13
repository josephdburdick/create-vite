'use client';

import { useEffect, useState } from 'react';
import { Link } from 'react-router';

import { EventSelect } from '@/components/EventSelect';
import type { Day } from '@/lib/types';
import { getWeekData } from '@/lib/data';

const DatePage = () => {
	const [data, setData] = useState<Day[] | null>(null);
	const [error, setError] = useState<string | null>(null);

	const [isLoading, setIsLoading] = useState<boolean>(false);

	useEffect(() => {
		const getData = async () => {
			setIsLoading(true);
			try {
				const weekData = await getWeekData();
				if (!weekData) throw new Error('Could not get data');

				console.log({ weekData });

				setData(weekData);
			} catch (err) {
				if (err instanceof Error) {
					setError('Unknown Error');
					return;
				}

				setError((err as Error).message);
			} finally {
				setIsLoading(false);
			}
		};

		getData();
	}, []);

	return (
		<div className="space-y-4 p-6">
			<EventSelect isLoading={isLoading} data={data ?? []} />

			<nav>
				<Link to="/" className="text-primary underline-offset-4 hover:underline">
					← Home
				</Link>
			</nav>
		</div>
	);
};

export default DatePage;
