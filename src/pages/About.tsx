import { Link } from 'react-router';

const About = () => {
	return (
		<div className="space-y-4 p-6">
			<h1 className="text-2xl font-bold">About</h1>
			<nav>
				<Link to="/" className="text-primary underline-offset-4 hover:underline">
					← Home
				</Link>
			</nav>
		</div>
	);
};

export default About;
