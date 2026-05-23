import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

import Home from './components/Home';
import ProjectDetail from './components/ProjectDetail';
import PageTransition from './components/PageTransition';

const AppRoutes = () => {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo(0, 0)}>
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={
          <PageTransition>
            <Home />
          </PageTransition>
        } />
        <Route path="/projet/:id" element={
          <PageTransition>
            <ProjectDetail />
          </PageTransition>
        } />
      </Routes>
    </AnimatePresence>
  );
};

export default AppRoutes;
