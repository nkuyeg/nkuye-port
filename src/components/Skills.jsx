import React from 'react';

const Skills = () => {
  return (
    <div className="skills">
      <h2 className="section-title">Skills</h2>
      <div className="skills-grid">
        <div className="skills-group">
          <h3>Frontend</h3>
          <div className="skills-chips">
            <span className="skill-chip">React</span>
            <span className="skill-chip">JavaScript</span>
            <span className="skill-chip">TypeScript</span>
            <span className="skill-chip">HTML &amp; CSS</span>
            <span className="skill-chip">Responsive UI</span>
            <span className="skill-chip">Animations</span>
          </div>
        </div>
        <div className="skills-group">
          <h3>Backend</h3>
          <div className="skills-chips">
            <span className="skill-chip">Node.js</span>
            <span className="skill-chip">REST APIs</span>
            <span className="skill-chip">Express</span>
            <span className="skill-chip">Authentication</span>
            <span className="skill-chip">Data modeling</span>
          </div>
        </div>
        <div className="skills-group">
          <h3>Tools</h3>
          <div className="skills-chips">
            <span className="skill-chip">Git &amp; GitHub</span>
            <span className="skill-chip">VS Code</span>
            <span className="skill-chip">Vite</span>
            <span className="skill-chip">NPM</span>
            <span className="skill-chip">Figma (UI ideas)</span>
          </div>
        </div>
        <div className="skills-group">
          <h3>Soft skills</h3>
          <div className="skills-chips">
            <span className="skill-chip">Problem solving</span>
            <span className="skill-chip">Clean code</span>
            <span className="skill-chip">Team work</span>
            <span className="skill-chip">Communication</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Skills;

