import { Link, NavLink } from 'react-router-dom';
import { Compass, LayoutDashboard, ReceiptText, UserRound } from 'lucide-react';

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `inline-flex min-h-[44px] items-center gap-2 border-b-2 px-1 font-body text-[15px] font-medium transition-colors ${
    isActive
      ? 'border-signal text-ink'
      : 'border-transparent text-ink/60 hover:border-mist hover:text-ink'
  }`;

export default function Navbar() {
  return (
    <header className="border-b border-mist bg-paper">
      <div className="mx-auto flex max-w-[1120px] items-center justify-between gap-4 px-4 sm:px-6">
        <Link to="/" className="flex min-h-[44px] items-center gap-2" aria-label="InternConnect home">
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-dashed border-signal font-display text-sm font-bold text-signal"
            style={{ transform: 'rotate(-6deg)' }}
          >
            iC
          </span>
          <span className="font-display text-lg font-bold tracking-tight">
            InternConnect
          </span>
        </Link>

        <nav aria-label="Primary" className="flex items-center gap-4 overflow-x-auto sm:gap-6">
          <NavLink to="/discover" className={linkClass}>
            <Compass size={17} aria-hidden="true" />
            <span>Discover</span>
          </NavLink>
          <NavLink to="/dashboard" className={linkClass}>
            <LayoutDashboard size={17} aria-hidden="true" />
            <span>Dashboard</span>
          </NavLink>
          <NavLink to="/applications" className={linkClass}>
            <ReceiptText size={17} aria-hidden="true" />
            <span>Applications</span>
          </NavLink>
          <NavLink to="/start" className={linkClass}>
            <UserRound size={17} aria-hidden="true" />
            <span>Profile</span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
