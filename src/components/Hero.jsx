import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import './Hero.css';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section className="hero-section container">
      <div className="hero-pattern"></div>
      <div className="hero-background-glow"></div>
      
      <motion.div 
        className="hero-content centered"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >


        <motion.h1 variants={itemVariants}>
          Créative &<br/> Stratège Numérique.
        </motion.h1>
        <motion.p className="hero-subtitle" variants={itemVariants}>
          Bonjour, je suis <span className="hero-name-highlight">Miriame Aboudou</span>.
        </motion.p>
        <motion.p className="hero-description" variants={itemVariants}>
          Étudiante en MMI, je fusionne design éditorial, développement créatif et 
          stratégie numérique pour concevoir des expériences web mémorables et impactantes.
        </motion.p>
        <motion.div className="hero-buttons" variants={itemVariants}>
          <a href="mailto:ab.miriame@gmail.com" className="btn btn-primary">Me contacter</a>
          <a href="#portfolio" className="btn btn-outline">Voir mes travaux</a>
        </motion.div>
      </motion.div>

      <div className="marquee-container">
        <div className="marquee-content">
          <span>UI/UX DESIGN</span>
          <span>•</span>
          <span>DÉVELOPPEMENT WEB</span>
          <span>•</span>
          <span>STRATÉGIE DIGITALE</span>
          <span>•</span>
          <span>GESTION DE PROJET</span>
          <span>•</span>
          <span>UI/UX DESIGN</span>
          <span>•</span>
          <span>DÉVELOPPEMENT WEB</span>
          <span>•</span>
          <span>STRATÉGIE DIGITALE</span>
          <span>•</span>
          <span>GESTION DE PROJET</span>
          <span>•</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
