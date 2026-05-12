// mock-db.ts

import type { Day } from './types';

// mock-data.ts

export const mockWeekData: Day[] = [
	{
		date: '2026-05-11',
		events: [
			{
				id: 'evt-101',
				title: 'Engineering Standup',
				start: '2026-05-11T09:00:00',
				end: '2026-05-11T09:30:00',
				location: 'Zoom',
			},
			{
				id: 'evt-102',
				title: 'Product Planning',
				start: '2026-05-11T13:00:00',
				end: '2026-05-11T14:30:00',
				location: 'Conference Room A',
			},
		],
	},

	{
		date: '2026-05-12',
		events: [
			{
				id: 'evt-103',
				title: 'Design Review',
				start: '2026-05-12T10:00:00',
				end: '2026-05-12T11:00:00',
				location: 'Figma',
			},
			{
				id: 'evt-104',
				title: '1:1 Meeting',
				start: '2026-05-12T15:00:00',
				end: '2026-05-12T15:30:00',
				location: 'Google Meet',
			},
		],
	},

	{
		date: '2026-05-13',
		events: [
			{
				id: 'evt-105',
				title: 'Backend Sync',
				start: '2026-05-13T11:00:00',
				end: '2026-05-13T12:00:00',
				location: 'Slack Huddle',
			},
		],
	},

	{
		date: '2026-05-14',
		events: [
			{
				id: 'evt-106',
				title: 'Sprint Demo',
				start: '2026-05-14T14:00:00',
				end: '2026-05-14T15:30:00',
				location: 'Zoom',
			},
			{
				id: 'evt-107',
				title: 'Pool League',
				start: '2026-05-14T19:00:00',
				end: '2026-05-14T22:00:00',
				location: 'Cue Club',
			},
		],
	},

	{
		date: '2026-05-15',
		events: [
			{
				id: 'evt-108',
				title: 'Code Review Block',
				start: '2026-05-15T09:00:00',
				end: '2026-05-15T11:00:00',
				location: 'GitHub',
			},
		],
	},

	{
		date: '2026-05-16',
		events: [],
	},

	{
		date: '2026-05-17',
		events: [
			{
				id: 'evt-109',
				title: 'Weekly Planning',
				start: '2026-05-17T18:00:00',
				end: '2026-05-17T19:00:00',
				location: 'Notion',
			},
		],
	},
];

export const getWeekData = async () => {
	await new Promise((resolve) => setTimeout(resolve, 500));

	return mockWeekData;
};
