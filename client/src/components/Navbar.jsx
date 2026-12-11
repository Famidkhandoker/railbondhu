import { useState } from 'react';
import { Link } from 'react-router-dom';
import { navLinks } from '../data/content.js';
import { TrainMark } from './Icons.jsx';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <div className="container-page flex h-14 items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-sm font-semibold">
          <span className="grid h-7 w-7 place-items-center rounded-md bg-brand text-white"><TrainMark className="h-4 w-4" /></span>
          RailBondhu
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {navLinks.map((l) => (
            <a key={l.label} href={l.href} className="text-[13px] text-ink-soft hover:text-ink">{l.label}</a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link to="/login" className="px-2 text-[13px] font-medium">Log in</Link>
          <Link to="/signup" className="btn-outline !py-1.5 text-[13px]">Sign up</Link>
        </div>

        <button className="md:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
        </button>
      </div>

      {open && (
        <div className="border-t border-line bg-white px-5 py-4 md:hidden">
          {navLinks.map((l) => (
            <a key={l.label} href={l.href} onClick={() => setOpen(false)} className="block py-2 text-sm">{l.label}</a>
          ))}
          <div className="mt-3 flex gap-3">
            <Link to="/login" className="btn-outline flex-1">Log in</Link>
            <Link to="/signup" className="btn-primary flex-1">Sign up</Link>
          </div>
        </div>
      )}
    </header>
  );
}
