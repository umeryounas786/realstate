
import React from 'react';
import ProposalIntro from '@/components/ProposalIntro';
import ScopeOfWork from '@/components/ScopeOfWork';
import SystemOverview from '@/components/SystemOverview';
import Benefits from '@/components/Benefits';
import ImplementationTimeline from '@/components/ImplementationTimeline';
import Investment from '@/components/Investment';
import CallToAction from '@/components/CallToAction';
import Footer from '@/components/Footer';

const ProposalPage = () => {
  return (
    <>
      <ProposalIntro />
      <SystemOverview />
      <ScopeOfWork />
      <Benefits />
      <ImplementationTimeline />
      <Investment />
      <CallToAction />
      <Footer />
    </>
  );
};

export default ProposalPage;
