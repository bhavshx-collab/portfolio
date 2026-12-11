import React, { useEffect, useState, Component } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Journey from './components/Journey';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';
import CommandPalette from './components/CommandPalette';

// ─── Top-level Error Boundary ────────────────────────────────
class AppErrorBoundary extends Component<
  { children: React.ReactNode },
  { error: Error | null }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error: Error) {
    return { error };
  }
  componentDidCatch(err: Error, info: React.ErrorInfo) {
    console.error('[AppErrorBoundary] Caught error:', err, info);
  }
  render() {
    if (this.state.error) {
      return (
        <div
          style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            background: '#F8F8F5',
            color: '#111111',
            fontFamily: "'Inter', sans-serif",
            gap: '1rem',
            padding: '2rem',
            textAlign: 'center',
          }}
        >
          <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#2457FF' }}>BK</div>
          <h1 style={{ fontSize: '1.25rem', fontWeight: 600, margin: 0 }}>Something went wrong</h1>
          <p style={{ fontSize: '0.88rem', color: '#737373', margin: 0 }}>
            {this.state.error.message}
          </p>
          <button
            type="button"
            onClick={() => {
              this.setState({ error: null });
              window.location.reload();
            }}
            className="btn btn-primary"
          >
            Reload page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  const [cmdOpen, setCmdOpen] = useState(false);

  // Ctrl/Cmd + K command palette
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  return (
    <AppErrorBoundary>
      <ScrollProgress />
      <Navbar />

      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Journey />
        <Achievements />
        <Contact />
      </main>

      <Footer />

      <CommandPalette isOpen={cmdOpen} onClose={() => setCmdOpen(false)} />
      <CmdKHint />
    </AppErrorBoundary>
  );
}

// Restrained Cmd/Ctrl + K hint on first session visit
function CmdKHint() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.innerWidth < 900) return;
    const seen = sessionStorage.getItem('cmd-hint-seen');
    if (!seen) {
      const timer = setTimeout(() => {
        setVisible(true);
        sessionStorage.setItem('cmd-hint-seen', '1');
      }, 3200);
      return () => clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    if (visible) {
      const timer = setTimeout(() => setVisible(false), 3800);
      return () => clearTimeout(timer);
    }
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.25 }}
          style={{
            position: 'fixed',
            bottom: '1.5rem',
            right: '1.5rem',
            background: '#FFFFFF',
            border: '1px solid #E5E5E5',
            borderRadius: 4,
            padding: '0.6rem 0.9rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            zIndex: 1500,
            boxShadow: '0 8px 24px rgba(17,17,17,0.08)',
          }}
          aria-live="polite"
        >
          <span style={{ fontSize: '0.76rem', color: '#737373' }}>Press</span>
          <kbd
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '0.68rem',
              background: '#F8F8F5',
              color: '#111111',
              border: '1px solid #E5E5E5',
              borderRadius: 2,
              padding: '0.12rem 0.4rem',
            }}
          >
            Ctrl + K
          </kbd>
          <span style={{ fontSize: '0.76rem', color: '#737373' }}>to navigate</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
