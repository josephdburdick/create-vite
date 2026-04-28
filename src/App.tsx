import { BrowserRouter, Link, Route, Routes } from 'react-router';
import About from '@/pages/About';
import './App.css';

const Home = () => {
	return (
		<div className="space-y-4 p-6">
			<h1 className="text-2xl font-bold">Home</h1>
			<nav>
				<Link to="/about" className="text-primary underline-offset-4 hover:underline">
					About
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
				<Route path="about" element={<About />} />
			</Routes>
		</BrowserRouter>
	);
}

export default App;
