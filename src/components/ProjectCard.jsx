// components/ProjectCard.jsx
import React from 'react';

// This component receives data through its 'props'
const ProjectCard = ({
  title,
  description,
  tech,
  demoLink,
  codeLink,
  imageUrl,
}) => {
  return (
    <div className="project-card">
      {imageUrl && (
        <div className="project-card__media">
          <img src={imageUrl} alt={title} />
        </div>
      )}
      <h3>{title}</h3>
      <p>{description}</p>
      <p>
        <strong>Tech:</strong> {tech}
      </p>
      <div className="project-links">
        <a href={demoLink} target="_blank" rel="noopener noreferrer">
          Live Demo
        </a>
        <a href={codeLink} target="_blank" rel="noopener noreferrer">
          GitHub Code
        </a>
      </div>
    </div>
  );
};

export default ProjectCard;