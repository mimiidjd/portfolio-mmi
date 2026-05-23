import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-wrapper">
      <div className="container">
        <div className="footer-cta-block">
          <h2>Prêt à collaborer sur votre prochain projet ?</h2>
          <p>Je suis actuellement à la recherche de nouvelles opportunités en stage ou alternance.</p>
          <div className="footer-buttons">
            <a href="mailto:ab.miriame@gmail.com" className="btn btn-outline">Me contacter</a>
          </div>
        </div>
        
        <div className="footer-bottom">
          <div className="footer-copyright">
            © 2026 MMIriame.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
