
import '../styles/MainContent.css';
import teamLogo from '../assets/logo.jpg';

function MainContent() {
	return (
		<main className="main-content">
			<div className="main-icon">
				<img src={teamLogo} alt="Team Logo" />
			</div>
			<h2>Welcome to Phone Book</h2>
			<p>
				This project is a simple phone book application. You can add, list, and search contacts easily. Perfect for managing your phone contacts!
			</p>
		</main>
	);
}

export default MainContent;