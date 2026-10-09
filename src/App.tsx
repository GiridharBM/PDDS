import { BrowserRouter, Link, Route, Routes, useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import EmptyState from './components/EmptyState';
import { ToastProvider, useToast } from './components/Toast';
import { AppProvider, useApp } from './state/AppContext';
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

function ResetDemoButton() {
  const { resetAll } = useApp();
  const toast = useToast();
  const navigate = useNavigate();
  return (
    <button
      type="button"
      onClick={() => {
        resetAll();
        toast('Demo data cleared.');
        navigate('/');
      }}
      className="inline-flex min-h-[44px] items-center font-mono text-xs text-ink/55 underline decoration-ink/25 underline-offset-4 hover:text-signal"
    >
      Reset demo
    </button>
  );
}

export default function App() {
  // Matches vite `base` (/PDDS/ in production, / locally if unchanged).
  const basename = import.meta.env.BASE_URL.replace(/\/+$/, '');
  return (
    <AppProvider>
    <ToastProvider>
    <BrowserRouter basename={basename || undefined}>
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
            <ResetDemoButton />
          </div>
        </footer>
      </div>
    </BrowserRouter>
    </ToastProvider>
    </AppProvider>
  );
}
