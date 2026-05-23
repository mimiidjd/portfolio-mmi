import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import './ProjectCard.css';

const ProjectCard = ({ project }) => {
  return (
    <Link to={`/projet/${project.id}`} className="project-card">
      <div className="project-image-container">
        <div className="project-tags-floating">
          {project.tags.map(tag => (
            <span key={tag} className={`tag tag-${tag.toLowerCase().replace(/\s+/g, '-')}`}>{tag}</span>
          ))}
          <span className="tag tag-annee">{project.year.toUpperCase()}</span>
        </div>
        {/* Placeholder image logic */}
        <div className="image-placeholder">
           <img 
            src={project.visualProofs.mainMockup} 
            alt={project.title} 
            onError={(e) => { e.target.style.display = 'none'; }}
          />
        </div>
      </div>
      
      <div className="project-info">
        <div className="project-text">
          <h3>{project.title}</h3>
          <p>{project.shortDescription}</p>
        </div>
        <div className="project-icon">
          <ArrowRight size={24} color="var(--primary-color)" />
        </div>
      </div>
    </Link>
  );
};

export default ProjectCard;
