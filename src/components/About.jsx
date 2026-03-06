import React from 'react';

const About = () => {
  return (
    <div className="about">
      <h2 className="section-title">About me</h2>
      <p className="about__text">
        I&apos;m a software developer who loves turning ideas into real, usable
        products. I care about readable code, simple architecture, and UI that
        feels smooth and alive.
      </p>
      <p className="about__text">
        My focus is on modern JavaScript, React on the frontend, and
        Node.js on the backend. I enjoy working close to the product, thinking
        about both the technical implementation and the user experience.
      </p>
      <div className="about__grid">
        <div className="about__card">
          <h3>What I do</h3>
          <ul>
            <li>Frontend development with React</li>
            <li>Backend APIs with Node.js / Express</li>
            <li>Clean, reusable component design</li>
            <li>Performance and DX improvements</li>
          </ul>
        </div>
        <div className="about__card">
          <h3>Tech I use</h3>
          <ul>
            <li>JavaScript / TypeScript</li>
            <li>React, Vite</li>
            <li>Node.js, REST APIs</li>
            <li>Git, GitHub</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default About;
