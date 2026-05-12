export type EventItem = {
	id: string;
	title: string;
	start: string;
	end: string;
	location?: string;
};

export type Day = {
	date: string;
	events: EventItem[];
};
