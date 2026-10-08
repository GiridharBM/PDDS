import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import EmptyState from './components/EmptyState';
import { ToastProvider } from './components/Toast';
import { AppProvider } from './state/AppContext';
import Landing from './pages/Landing';
import Onboarding from './pages/Onboarding';
import Discover from './pages/Discover';
import Detail from './pages/Detail';
import Dashboard from './pages/Dashboard';
import Applications from './pages/Applications';

function NotFound() {
  return (
    <div className="py-10">
      <EmptyState
        title="Page not found"
        body="That departure left without us. Let's get you back on track."
        actionLabel="Back home"
        actionTo="/"
      />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
    <ToastProvider>
    <BrowserRouter>
      <div className="min-h-screen bg-paper font-body text-ink">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main" className="mx-auto w-full max-w-[1120px] px-4 sm:px-6">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/start" element={<Onboarding />} />
            <Route path="/discover" element={<Discover />} />
            <Route path="/internships/:id" element={<Detail />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/applications" element={<Applications />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <footer className="mt-16 border-t border-mist">
          <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-3 px-4 py-6 sm:px-6">
            <p className="font-mono text-xs text-ink/55">
              INTERNCONNECT · FIND WORK THAT FITS
            </p>
            <p className="font-body text-sm text-ink/55">
              Prototype demo listings — <Link to="/discover" className="text-signal hover:underline">browse internships</Link>
            </p>
          </div>
        </footer>
      </div>
    </BrowserRouter>
    </ToastProvider>
    </AppProvider>
  );
}
