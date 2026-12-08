import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Terminal, FileText, Sun, Moon } from 'lucide-react';
import { profileConfig } from '@/data/profile';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useTheme } from '@/context/ThemeContext';
import { cn } from '@/lib/utils';

const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'github', label: 'GitHub' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';
  const activeSection = useActiveSection(navLinks.map((l) => l.id));
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const handleNavClick = (sectionId: string) => {
    setMobileOpen(false);
    if (!isHome) {
      navigate(`/#${sectionId}`);
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-300',
        scrolled
          ? 'border-b border-slate-200/80 bg-white/85 backdrop-blur-xl shadow-sm shadow-slate-200/50 dark:border-slate-800/80 dark:bg-obsidian/85 dark:shadow-lg dark:shadow-black/20'
          : 'border-b border-transparent bg-white/60 backdrop-blur-md dark:bg-obsidian/60'
      )}
    >
      <div className="section-container flex h-16 items-center justify-between">
        <Link
          to="/"
          onClick={() => isHome && window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="group flex items-center gap-2.5 text-slate-900 dark:text-white focus-visible:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-indigo-500/40 bg-gradient-to-br from-blue-600/15 to-purple-600/15 text-indigo-600 transition-colors group-hover:border-indigo-500 dark:from-blue-600/20 dark:to-purple-600/20 dark:text-indigo-300 dark:group-hover:border-indigo-400">
            <Terminal className="h-4 w-4" />
          </span>
          <span className="font-display text-base font-bold tracking-tight">
            {profileConfig.name}
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const isActive = isHome && activeSection === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNavClick(link.id)}
                className={cn(
                  'rounded-lg px-3 py-1.5 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-indigo-500/10 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300'
                    : 'text-slate-600 hover:bg-slate-200/60 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/60 dark:hover:text-slate-100'
                )}
              >
                {link.label}
              </button>
            );
          })}
          <Link
            to="/resume"
            className={cn(
              'ml-2 inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors',
              location.pathname === '/resume'
                ? 'border-indigo-500/60 bg-indigo-500/10 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-200'
                : 'border-slate-300 bg-white text-slate-700 hover:border-indigo-400 hover:text-slate-900 dark:border-slate-700/80 dark:bg-navy-900/70 dark:text-slate-200 dark:hover:border-indigo-500/50 dark:hover:text-white'
            )}
          >
            <FileText className="h-3.5 w-3.5" />
            Resume
          </Link>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="ml-1.5 flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 transition-colors hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-700/80 dark:bg-navy-900/70 dark:text-slate-200 dark:hover:border-indigo-500/50 dark:hover:text-indigo-300"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </nav>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-300 bg-white text-slate-700 hover:border-slate-400 dark:border-slate-800 dark:bg-navy-900/80 dark:text-slate-200 dark:hover:border-slate-700"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-300 bg-white text-slate-700 hover:border-slate-400 dark:border-slate-800 dark:bg-navy-900/80 dark:text-slate-200 dark:hover:border-slate-700"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-slate-200 bg-white/95 px-4 py-4 backdrop-blur-xl dark:border-slate-800/80 dark:bg-obsidian/95 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const isActive = isHome && activeSection === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleNavClick(link.id)}
                  className={cn(
                    'w-full rounded-xl px-4 py-2.5 text-left text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-indigo-500/10 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300'
                      : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-navy-900 dark:hover:text-white'
                  )}
                >
                  {link.label}
                </button>
              );
            })}
            <Link
              to="/resume"
              className="mt-2 flex items-center justify-center gap-2 rounded-xl border border-indigo-500/40 bg-indigo-500/10 px-4 py-2.5 text-sm font-medium text-indigo-700 dark:text-indigo-200"
            >
              <FileText className="h-4 w-4" />
              Resume &amp; Download
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
