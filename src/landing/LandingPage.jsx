import React, { useEffect } from 'react';
import LandingNavbar from './LandingNavbar';
import Landing from './Landing';
import Footer from './Footer';
import { APP_URL, goToCoop } from '../utils/appNav';

/**
 * Kopkad's detailed sections moved to its own home page, app.kopkad.ng.
 * Old links to them (/#wealth-builder, shared on social or in old posts)
 * go there instead of landing on a section that no longer exists here.
 */
export const MOVED_SECTIONS = {
  features: 'features',
  'wealth-builder': 'wealth-builder',
  'how-it-works': 'how-it-works',
  merchants: 'merchants',
  'field-agents': 'field-agents',
};

const LandingPage = () => {
  // Arriving from another page at a section (/#runns, from the blog or the
  // terms): the section only exists once this page has rendered.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    if (MOVED_SECTIONS[id]) {
      window.location.replace(`${APP_URL}/#${MOVED_SECTIONS[id]}`);
      return;
    }
    document.getElementById(id)?.scrollIntoView();
  }, []);

  return (
    <>
      <LandingNavbar onCoopClick={() => goToCoop('/')} />
      <Landing />
      <Footer />
    </>
  );
};

export default LandingPage;
