import hkIcon from '../assets/hk-icon.png';

function Navbar() {
    return (
        <nav className="navbar">
            <a className="navbar-brand" href="#top">
                <img className="navbar-brand-icon" src={hkIcon} alt="" />
                <span>HK Portfolio</span>
            </a>

            <ul>
                <li><a href="#ai">Ask AI</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#skills">Skills</a></li>
                <li><a href="#projects">Projects</a></li>
                <li><a href="#resume">Background</a></li>
                <li><a href="#contact">Contact</a></li>
            </ul>
        </nav>
    );
}

export default Navbar;