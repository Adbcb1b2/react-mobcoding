
import '../styles/Header.css';
import teamLogo from '../assets/logo.jpg';

function Header() {
    return (
        <header className="header-container">
            <img src={teamLogo} alt="Team Logo" className="header-logo" />
            <h1 className="header-text">Phone Book</h1>
        </header>
    );
}

export default Header;