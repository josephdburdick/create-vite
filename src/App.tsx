import { BrowserRouter, Link, Route, Routes } from 'react-router';
import EventsPage from '@/attempt-1/pages/EventsPage';
import StaffEventsPage from '@/staff/pages/EventsPage';
import './App.css';

const Home = () => {
	return (
		<div className="space-y-4 p-6">
			<h1 className="text-2xl font-bold">Home</h1>
			<nav className="flex flex-col gap-8">
				<Link to="/events-1" className="text-primary underline-offset-4 hover:underline">
					Events (attempt 1)
				</Link>
				<Link
					to="/events-staff"
					className="text-primary underline-offset-4 hover:underline"
				>
					Events (claude corrected)
				</Link>
			</nav>
		</div>
	);
};

function App() {
	return (
		<BrowserRouter>
			<Routes>
				<Route index element={<Home />} />
				<Route path="events-1" element={<EventsPage />} />
				<Route path="events-staff" element={<StaffEventsPage />} />
			</Routes>
		</BrowserRouter>
	);
}

export default App;
