// components/Projects.jsx
import React from 'react';
import ProjectCard from './ProjectCard';

const Projects = () => {
  const projectsData = [
    {
      title: 'Modern Todo List',
      description:
        'A fast, responsive todo app with filters, animations and local storage so tasks stay even after refresh.',
      tech: 'React, CSS, LocalStorage',
      demoLink: '#',
      codeLink: '#',
      imageUrl: '/projects/todo.png',
    },
    {
      title: 'Weather Dashboard',
      description:
        'Clean dashboard that shows current weather and 5‑day forecast with icons and smooth loading states.',
      tech: 'React, OpenWeather API',
      demoLink: '#',
      codeLink: '#',
      imageUrl: '/projects/weather.png',
    },
    {
      title: 'Auth Starter Kit',
      description:
        'Login / register flow with validation, protected routes and JWT tokens, ready to plug into any project.',
      tech: 'React, Node.js, JWT',
      demoLink: '#',
      codeLink: '#',
      imageUrl: '/projects/auth.png',
    },
    {
      title: 'Personal Portfolio',
      description:
        'This website – a fully responsive portfolio with animations, sections and smooth scrolling.',
      tech: 'React, Vite, CSS animations',
      demoLink: '#',
      codeLink: '#',
      imageUrl: '/projects/portfolio.png',
    },
    {
      title: 'Notes App',
      description:
        'Simple notes with search, tags and dark mode so you can keep track of ideas quickly.',
      tech: 'React, CSS',
      demoLink: '#',
      codeLink: '#',
      imageUrl: '/projects/notes.png',
    },
    {
      title: 'Landing Page UI',
      description:
        'A beautiful product landing page with hero section, pricing cards and responsive layout.',
      tech: 'HTML, CSS, React',
      demoLink: '#',
      codeLink: '#',
      imageUrl: '/projects/landing.png',
    },
  ];

  return (
    <section id="projects">
      <h2 className="section-title">Projects</h2>
      <p className="section-subtitle">
        A selection of work that shows how I think about code, design and user
        experience.
      </p>
      <div className="projects-container">
        {projectsData.map((project, index) => (
          <ProjectCard
            key={index}
            title={project.title}
            description={project.description}
            tech={project.tech}
            demoLink={project.demoLink}
            codeLink={project.codeLink}
            imageUrl={project.imageUrl}
          />
        ))}
      </div>
    </section>
  );
};

export default Projects;