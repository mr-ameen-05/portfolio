import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import Layout from './components/layout/Layout';
import HeroSection from './components/hero/HeroSection';
import { SITE } from './config/site.config';
import { SmoothScrollProvider } from './components/scroll/SmoothScrollContext';
import SectionTransitionWrapper from './components/scroll/SectionTransitionWrapper';
import LaserInterlockDivider from './components/scroll/LaserInterlockDivider';

import GlobalSprite from './components/sprite/GlobalSprite';
import ScrollTelemetryHUD from './components/scroll/ScrollTelemetryHUD';

const ProjectsSection = React.lazy(() => import('./components/projects/ProjectsSection'));
const ServicesSection = React.lazy(() => import('./components/services/ServicesSection'));
const TechStackSection = React.lazy(() => import('./components/stack/TechStackSection'));
const JourneySection = React.lazy(() => import('./components/journey/JourneySection'));
const FAQSection = React.lazy(() => import('./components/faq/FAQSection'));
const ContactSection = React.lazy(() => import('./components/contact/ContactSection'));
const FinalCTASection = React.lazy(() => import('./components/cta/FinalCTASection'));
const LearnAndGrowPage = React.lazy(() => import('./pages/LearnAndGrowPage'));
const BlogPage = React.lazy(() => import('./pages/BlogPage'));

class ErrorBoundary extends React.Component<{ children: React.ReactNode }, { hasError: boolean }> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error: any, errorInfo: any) {
    console.error('Portfolio ErrorBoundary caught an error:', error, errorInfo);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[200px] flex items-center justify-center font-mono text-xs text-text-muted">
          Telemetric section recovering...
        </div>
      );
    }
    return this.props.children;
  }
}

function SubdomainRedirect() {
  React.useEffect(() => {
    window.location.href = SITE.coursesUrl;
  }, []);

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary flex flex-col items-center justify-center p-6 text-center">
      <div className="w-12 h-12 border-2 border-accent border-t-transparent rounded-full animate-spin mb-4" />
      <h1 className="font-mono text-base font-bold mb-2">Redirecting to Cybersecurity Learning Platform...</h1>
      <p className="font-mono text-xs text-text-secondary max-w-md">
        The interactive 11-module course is hosted on its dedicated subdomain at{' '}
        <a href={SITE.coursesUrl} className="text-accent underline font-semibold">
          {SITE.coursesUrl}
        </a>
      </p>
    </div>
  );
}

function PortfolioHome() {
  return (
    <SmoothScrollProvider>
      <Layout>
        <GlobalSprite />
        <ScrollTelemetryHUD />
        <main className="min-h-screen">
          {/* 01. Hero & System Telemetry (Eagerly Rendered for Instant LCP) */}
          <SectionTransitionWrapper enableDepth={false} id="hero">
            <HeroSection />
          </SectionTransitionWrapper>

          {/* Below-the-fold sections stream in without delaying Hero render */}
          <ErrorBoundary>
            <React.Suspense fallback={<div className="min-h-[300px]" />}>
            <LaserInterlockDivider sectionCode="SEC_02" label="SELECTED_WORK" />

            {/* 02. Selected Work */}
            <SectionTransitionWrapper id="projects">
              <ProjectsSection />
            </SectionTransitionWrapper>

            <LaserInterlockDivider sectionCode="SEC_03" label="SERVICES_ENGAGEMENT" />

            {/* 03. Engineering Services */}
            <SectionTransitionWrapper id="services">
              <ServicesSection />
            </SectionTransitionWrapper>

            <LaserInterlockDivider sectionCode="SEC_04" label="TECHNICAL_STACK" />

            {/* 04. Technical Stack */}
            <SectionTransitionWrapper id="stack">
              <TechStackSection />
            </SectionTransitionWrapper>

            <LaserInterlockDivider sectionCode="SEC_05" label="EVOLUTION" />

            {/* 05. Evolution */}
            <SectionTransitionWrapper id="journey">
              <JourneySection />
            </SectionTransitionWrapper>

            <LaserInterlockDivider sectionCode="SEC_06" label="OPERATIONAL_ENQUIRY" />

            {/* 06. Operational FAQ & Project Enquiry */}
            <SectionTransitionWrapper id="faq">
              <FAQSection />
            </SectionTransitionWrapper>

            <SectionTransitionWrapper id="contact">
              <ContactSection />
              <FinalCTASection />
            </SectionTransitionWrapper>
          </React.Suspense>
          </ErrorBoundary>
        </main>
      </Layout>
    </SmoothScrollProvider>
  );
}

function LearnView() {
  return (
    <SmoothScrollProvider>
      <Layout>
        <GlobalSprite />
        <ScrollTelemetryHUD />
        <main className="min-h-screen">
          <ErrorBoundary>
            <React.Suspense fallback={
              <div className="min-h-screen flex items-center justify-center font-mono text-xs text-text-muted">
                <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin mb-2" />
              </div>
            }>
              <LearnAndGrowPage />
            </React.Suspense>
          </ErrorBoundary>
        </main>
      </Layout>
    </SmoothScrollProvider>
  );
}

function BlogView() {
  return (
    <SmoothScrollProvider>
      <Layout>
        <GlobalSprite />
        <ScrollTelemetryHUD />
        <main className="min-h-screen">
          <ErrorBoundary>
            <React.Suspense fallback={
              <div className="min-h-screen flex items-center justify-center font-mono text-xs text-text-muted">
                <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin mb-2" />
              </div>
            }>
              <BlogPage />
            </React.Suspense>
          </ErrorBoundary>
        </main>
      </Layout>
    </SmoothScrollProvider>
  );
}

function getSubdomainMode(): 'learn' | 'blog' | 'main' {
  if (typeof window === 'undefined') return 'main';
  const host = window.location.hostname.toLowerCase();
  if (host === 'learn.aiameen.online' || host.startsWith('learn.')) return 'learn';
  if (host === 'blog.aiameen.online' || host.startsWith('blog.')) return 'blog';
  return 'main';
}

function App() {
  const subdomain = getSubdomainMode();

  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          {/* Host-aware root route */}
          <Route
            path="/"
            element={
              subdomain === 'learn' ? (
                <LearnView />
              ) : subdomain === 'blog' ? (
                <BlogView />
              ) : (
                <PortfolioHome />
              )
            }
          />

          {/* Learn & Grow Academy Page */}
          <Route path="/learn/*" element={<LearnView />} />

          {/* Blog & Dispatches Page */}
          <Route path="/blog/*" element={<BlogView />} />

          {/* Subdomain Redirects for legacy course routes */}
          <Route path="/courses/*" element={<SubdomainRedirect />} />
          <Route path="/course/*" element={<SubdomainRedirect />} />

          {/* Catch-all fallback */}
          <Route
            path="*"
            element={
              subdomain === 'learn' ? (
                <LearnView />
              ) : subdomain === 'blog' ? (
                <BlogView />
              ) : (
                <Navigate to="/" replace />
              )
            }
          />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
