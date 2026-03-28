import React from 'react';

function Hero() {
  return (
    <div className="hero">
      <div className="hero__content">
        <p className="hero__eyebrow">Software Developer</p>
        <h1 className="hero__title">
          Hi, I&apos;m <span className="accent-text">AHOYANKUYE Gad</span>
        </h1>
        <p className="hero__subtitle">
          I build fast, modern web applications with clean code, great user
          experience, and smooth animations.
        </p>
        <div className="hero__actions">
          <a href="#projects" className="primary-button">
            View my work
          </a>
          <a href="#contact" className="secondary-button">
            Contact me
          </a>
        </div>
        <div className="hero__tags">
          <span>React</span>
          <span>TypeScript</span>
          <span>Node.js</span>
          <span>REST APIs</span>
        </div>
      </div>
      <div className="hero__orbit">
        <div className="hero__circle hero__circle--outer" />
        <div className="hero__circle hero__circle--middle" />
        <div className="hero__circle hero__circle--inner" />
        <div className="hero__dot hero__dot--one" />
        <div className="hero__dot hero__dot--two" />
        <div className="hero__dot hero__dot--three" />
      </div>
    </div>
  );
}

export default Hero;

