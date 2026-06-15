import React, { useState, useEffect } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { CheckCircle2, X, ExternalLink } from 'lucide-react';
import projectsData from '../data/projects.json';
import './ProjectDetail.css';

const ProjectDetail = () => {
  const { id } = useParams();
  const [bannerError, setBannerError] = useState(false);
  const [failedGallery, setFailedGallery] = useState(new Set());
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    setBannerError(false);
    setFailedGallery(new Set());
  }, [id]);

  const project = projectsData.find(p => p.id === id);

  if (!project) {
    return <Navigate to="/" />;
  }

  return (
    <article className="project-detail-page">
      <div className="container">
        
        {/* Preuves Visuelles as Mosaic Banner */}
        {!bannerError && project.visualProofs && project.visualProofs.mainMockup && (
          <section className="project-banner">
             <div className="banner-main-img">
               <img 
                 src={project.visualProofs.mainMockup} 
                 alt="Mockup Principal" 
                 onClick={() => setSelectedImage(project.visualProofs.mainMockup)}
                 style={{ cursor: 'pointer' }}
                 onError={() => setBannerError(true)}
               />
             </div>
             {project.visualProofs.gallery && project.visualProofs.gallery.some((_, idx) => !failedGallery.has(idx)) && (
               <div className="banner-gallery">
                 {project.visualProofs.gallery.map((img, idx) => {
                   if (failedGallery.has(idx)) return null;
                   return (
                     <div className="banner-sub-img" key={idx}>
                       <img 
                         src={img} 
                         alt={`Galerie ${idx+1}`} 
                         onClick={() => setSelectedImage(img)}
                         style={{ cursor: 'pointer' }}
                         onError={() => {
                           const newSet = new Set(failedGallery);
                           newSet.add(idx);
                           setFailedGallery(newSet);
                         }}
                       />
                     </div>
                   );
                 })}
               </div>
             )}
          </section>
        )}

        {/* Header */}
        <header className="project-header">
           <h1>{project.title}</h1>
           <div className="project-tags">
             {project.tags.map(tag => (
               <span className={`tag tag-${tag.toLowerCase().replace(/\s+/g, '-')}`} key={tag}>
                 {tag}
               </span>
             ))}
             <span className="tag tag-annee">{project.year.toUpperCase()}</span>
           </div>
            {(project.link || (project.links && project.links.length > 0)) && (
              <div className="project-link-wrapper">
                {project.link && (
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-link-btn">
                    <ExternalLink size={20} />
                    Voir le projet en ligne
                  </a>
                )}
                {project.links && project.links.map((lnk, idx) => (
                  <a key={idx} href={lnk.url} target="_blank" rel="noopener noreferrer" className="project-link-btn">
                    <ExternalLink size={20} />
                    {lnk.label}
                  </a>
                ))}
              </div>
            )}
        </header>

        {/* Analyse de la Trace */}
        <section className="trace-analysis-grid">
           {/* Gauche: Intro & Puces */}
           <div className="trace-left">
             <h2>Analyse de la Trace</h2>
             <p className="intro-texte">{project.introTexte}</p>
             <ul className="analyse-list">
               {project.analyse.map((item, idx) => (
                 <li key={idx}>
                   <CheckCircle2 size={24} color="var(--primary-color)" className="check-icon" /> 
                   <span>{item}</span>
                 </li>
               ))}
             </ul>
           </div>
           
           {/* Droite: Cards */}
           <div className="trace-right">
             <div className="card mission-card">
               <h3>Résumé de Mission (MMI)</h3>
               <div className="mission-details">
                 <p><strong>Rôle :</strong> {project.mission.role}</p>
                 <p><strong>Outils :</strong> {project.mission.tools.join(', ')}</p>
                 <p><strong>Compétences Visées :</strong> {project.mission.competencesVisees.join(', ')}</p>
               </div>
             </div>
             <div className="context-solution-cards">
               <div className="card">
                 <h3>Le Contexte</h3>
                 <p>{project.context}</p>
               </div>
               <div className="card">
                 <h3>La Solution</h3>
                 <p>{project.solution}</p>
               </div>
             </div>
             <div className="card critical-card">
               <h3>Bilan Critique</h3>
               <p>{project.bilanCritique}</p>
             </div>
           </div>
        </section>

        {/* Visual Proofs moved to top as banner */}

        {/* Auto-évaluation IA */}
        {project.iaEvaluation && project.iaEvaluation.used && (
          <section className="ia-evaluation-block">
             <div className="ia-content">
               <h2>Auto-évaluation & Usage de l'IA</h2>
               <div className="ia-grid">
                 <div className="ia-usage-cards">
                   <div className="ia-card">
                     <h4>Inspiration & Idéation</h4>
                     <p>{project.iaEvaluation.inspiration}</p>
                   </div>
                   <div className="ia-card">
                     <h4>Optimisation Technique</h4>
                     <p>{project.iaEvaluation.optimization}</p>
                   </div>
                 </div>
                 <div className="ia-reflection">
                   <h4>Réflexion Critique sur l'IA</h4>
                   <blockquote>“{project.iaEvaluation.reflection}”</blockquote>
                 </div>
               </div>
             </div>
          </section>
        )}

        {/* Validation des AC */}
        {project.validationAC && project.validationAC.length > 0 && (
          <section className="validation-ac">
            <div className="table-responsive">
              <table className="ac-table">
                <thead>
                  <tr>
                    <th colSpan="3" className="table-header-title">Validation des AC</th>
                  </tr>
                  <tr className="table-subhead">
                    <th>Compétence</th>
                    <th>Code AC</th>
                    <th>Intitulé de l'Apprentissage Critique</th>
                  </tr>
                </thead>
                <tbody>
                  {project.validationAC.map((ac, idx) => (
                    <tr key={idx}>
                      <td className="ac-competence"><strong>{ac.competence}</strong></td>
                      <td className="ac-code">{ac.code}</td>
                      <td>{ac.intitule}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="lightbox-overlay" onClick={() => setSelectedImage(null)}>
          <button className="lightbox-close" onClick={() => setSelectedImage(null)} aria-label="Fermer">
            <X size={32} />
          </button>
          <img 
            src={selectedImage} 
            alt="Vue agrandie" 
            className="lightbox-img" 
            onClick={(e) => e.stopPropagation()} 
          />
        </div>
      )}
    </article>
  );
};

export default ProjectDetail;
