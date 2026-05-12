import { BrowserRouter, Link, Route, Routes } from 'react-router';
import EventsPage from '@/pages/EventsPage';
import './App.css';

const Home = () => {
	return (
		<div className="space-y-4 p-6">
			<h1 className="text-2xl font-bold">Home</h1>
			<nav>
				<Link to="/events" className="text-primary underline-offset-4 hover:underline">
					Events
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
				<Route path="events" element={<EventsPage />} />
			</Routes>
		</BrowserRouter>
	);
}

export default App;
