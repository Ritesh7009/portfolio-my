/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { MotionConfig } from 'motion/react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { RecentWork } from './components/RecentWork';
import { ParallaxShowcase } from './components/ParallaxShowcase';
import { Footer } from './components/Footer';
import { CustomCursor } from './components/CustomCursor';
import { InitialPreloader, RouteTransitionCurtain } from './components/PageTransition';
import { WorkView } from './components/views/WorkView';
import { ProjectDetailView } from './components/views/ProjectDetailView';
import { AboutView } from './components/views/AboutView';
import { ResumeView } from './components/views/ResumeView';
import { ContactView } from './components/views/ContactView';

function PortfolioShell() {
  const { route } = useApp();

  return (
    <div className="min-h-screen bg-white text-[#1C1D20] transition-colors duration-300 dark:bg-[#0E0F11] dark:text-[#F4F5F6]">
      <InitialPreloader />
      <RouteTransitionCurtain />
      <CustomCursor />
      <Navbar />

      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        {route === 'home' && (
          <>
            <Hero />
            <RecentWork />
            <ParallaxShowcase />
          </>
        )}
        {route === 'work' && <WorkView />}
        {route === 'project' && <ProjectDetailView />}
        {route === 'about' && <AboutView />}
        {route === 'resume' && <ResumeView />}
        {route === 'contact' && <ContactView />}
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AppProvider>
        <PortfolioShell />
      </AppProvider>
    </MotionConfig>
  );
}
