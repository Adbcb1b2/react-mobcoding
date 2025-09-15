import '../styles/Footer.css';
import { useState, useEffect } from 'react';

function Footer() {
	const [visitorCount, setVisitorCount] = useState(0);

	useEffect(() => {
		// Get the current count from localStorage or start at 0
		const storedCount = localStorage.getItem('visitorCount');
		const newCount = storedCount ? parseInt(storedCount, 10) + 1 : 1;
		localStorage.setItem('visitorCount', newCount.toString());
		setVisitorCount(newCount);
	}, []);

	return (
		<footer className="footer-container">
			<div>
				&copy; {new Date().getFullYear()} Phone Book. All rights reserved. | Legal Notice
			</div>
			<div>
				Total Visitors: {visitorCount}
			</div>
		</footer>
	);
}

export default Footer;

