import React, { useEffect, useState, Component, ErrorInfo, ReactNode } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import FullGallery from './pages/FullGallery';
import { db } from './lib/db';
import { motion } from 'framer-motion';

// --- Error Boundary ---
interface ErrorBoundaryProps { children: ReactNode; }
interface ErrorBoundaryState { hasError: boolean; }

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(_: Error): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  handleReset = () => {
    localStorage.clear();
    window.location.reload();
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-8 text-center">
          <h2 className="text-4xl font-bold uppercase italic text-red-500 mb-4">Something went wrong</h2>
          <p className="text-zinc-400 mb-8 max-w-md">The application encountered an error, likely due to corrupted local data or a version mismatch.</p>
          <button 
            onClick={this.handleReset}
            className="px-8 py-4 bg-yellow-400 text-black font-bold uppercase rounded hover:bg-white transition-colors"
          >
            Reset Website Data
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

const CustomCursor = () => {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [isHovering, setIsHovering] = useState(false);

    useEffect(() => {
        const mouseMove = (e: MouseEvent) => {
            setMousePosition({ x: e.clientX, y: e.clientY });
        };
        const mouseOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            setIsHovering(target.tagName === 'BUTTON' || target.tagName === 'A' || target.closest('button') !== null || target.closest('a') !== null);
        };

        window.addEventListener("mousemove", mouseMove);
        window.addEventListener("mouseover", mouseOver);

        return () => {
            window.removeEventListener("mousemove", mouseMove);
            window.removeEventListener("mouseover", mouseOver);
        };
    }, []);

    return (
        <motion.div
            className="fixed top-0 left-0 w-8 h-8 border border-[var(--accent)] rounded-full pointer-events-none z-[100] hidden md:flex items-center justify-center mix-blend-difference"
            animate={{
                x: mousePosition.x - 16,
                y: mousePosition.y - 16,
                scale: isHovering ? 2 : 1,
                backgroundColor: isHovering ? 'var(--accent)' : 'transparent'
            }}
            transition={{ type: "spring", stiffness: 500, damping: 28 }}
        >
             <div className="w-1 h-1 bg-[var(--accent)] rounded-full"></div>
        </motion.div>
    );
};

const App: React.FC = () => {
  const [config, setConfig] = useState(db.config.get());

  useEffect(() => {
    const handleUpdate = () => {
        setConfig(db.config.get());
    };
    window.addEventListener('db-update', handleUpdate);
    return () => window.removeEventListener('db-update', handleUpdate);
  }, []);

  return (
    <ErrorBoundary>
      <Router>
        <style>{`
          :root {
            --accent: ${config.colors.accent};
            --bg-primary: ${config.colors.background};
            --text-primary: ${config.colors.text};
          }
          body {
              background-color: var(--bg-primary);
              color: var(--text-primary);
              cursor: none; /* Hide default cursor */
          }
          a, button, input, select, textarea {
              cursor: none;
          }
        `}</style>
        <CustomCursor />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/gallery" element={<FullGallery />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </ErrorBoundary>
  );
};

export default App;