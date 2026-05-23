import React, { useState } from 'react';
import Hero from './Hero';
import Filters from './Filters';
import ProjectGrid from './ProjectGrid';
import projectsData from '../data/projects.json';

const Home = () => {
  const [activeYear, setActiveYear] = useState('Tous');
  const [activeCompetence, setActiveCompetence] = useState('Toutes');

  const filteredProjects = projectsData.filter((project) => {
    const matchYear = activeYear === 'Tous' || project.year === activeYear;
    const matchCompetence = 
      activeCompetence === 'Toutes' || 
      project.tags.some(t => t.toUpperCase() === activeCompetence.toUpperCase());

    return matchYear && matchCompetence;
  });

  return (
    <>
      <Hero />
      <section id="portfolio" className="portfolio-section container">
        <Filters 
          activeYear={activeYear}
          setActiveYear={setActiveYear}
          activeCompetence={activeCompetence}
          setActiveCompetence={setActiveCompetence}
        />
        <ProjectGrid projects={filteredProjects} />
      </section>
    </>
  );
};

export default Home;
