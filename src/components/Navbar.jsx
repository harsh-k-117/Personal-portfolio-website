import { useState } from 'react';
import hkIcon from '../assets/hk-icon.png';
import { smoothScrollTo, smoothScrollToElement } from '../utils/smoothScroll';

function Navbar() {

    const [menuOpen, setMenuOpen] = useState(false);

    const handleLinkClick = (event, href) => {
        event.preventDefault();
        setMenuOpen(false);

        const targetId = href.slice(1);
        const target = targetId === 'top'
            ? null
            : document.getElementById(targetId);

        if (targetId === 'top') {
            smoothScrollTo(0);
        } else {
            smoothScrollToElement(target);
        }

        window.history.pushState(null, '', href);
    };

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
            onClick={(event) => handleLinkClick(event, '#top')}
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
                        <a
                            className={label === 'Ask AI' ? 'navbar-ask-ai' : undefined}
                            href={href}
                            onClick={(event) => handleLinkClick(event, href)}
                        >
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