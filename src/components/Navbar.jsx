import { useState } from 'react';
import hkIcon from '../assets/hk-icon.png';

function Navbar() {

    const [menuOpen, setMenuOpen] = useState(false);

    const links = [
        ['Ask AI', '#ai'],
        ['About', '#about'],
        ['Skills', '#skills'],
        ['Projects', '#projects'],
        ['Background', '#background'],
        ['Resume', '#resume'],
        ['Interests', '#hobbies'],
        ['Contact', '#contact'],
    ];

    return (
        <nav className="navbar" aria-label="Main navigation">
            <a
            className="navbar-brand"
            href="#top"
            onClick={() => setMenuOpen(false)}
            >
                <img className="navbar-brand-icon" src={hkIcon} alt="" />
                <span><span className="title-accent">HK </span> Portfolio</span>
            </a>

            <button
            className="navbar-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="navbar-links"
            onClick={() => setMenuOpen((prev) => !prev)}
            >
                {menuOpen ? 'Close' : 'Menu'}
            </button>

            <ul
            id="navbar-links"
            className={`navbar-links ${menuOpen ? 'is-open' : ''}`}
            >
                {links.map(([label, href]) => (
                    <li key={href}>
                        <a href={href} onClick={() => setMenuOpen(false)}>
                            {label}
                        </a>
                    </li>
                ))}
            </ul>

            <div className="navbar-status">
                <span>LOCATION: PUNE, MAHARASHTRA</span>
                <span className="navbar-availability">
                    STATUS: OPEN TO INTERNSHIPS
                </span>
            </div>
        </nav>
    );
}

export default Navbar;