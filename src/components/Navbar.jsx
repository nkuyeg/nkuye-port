import React from 'react';

const Navbar = ({ theme, onToggleTheme }) => {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="navbar">
      <div className="navbar__brand" onClick={() => scrollToSection('hero')}>
        <span className="navbar__logo-circle">A</span>
        <span className="navbar__text">A Gad Dev</span>
      </div>
      <nav className="navbar__links">
        <button onClick={() => scrollToSection('about')}>About</button>
        <button onClick={() => scrollToSection('skills')}>Skills</button>
        <button onClick={() => scrollToSection('projects')}>Projects</button>
        <button onClick={() => scrollToSection('contact')}>Contact</button>
        <button type="button" onClick={onToggleTheme}>
          {theme === 'dark' ? 'Light mode' : 'Dark mode'}
        </button>
      </nav>
    </header>
  );
};

export default Navbar;

