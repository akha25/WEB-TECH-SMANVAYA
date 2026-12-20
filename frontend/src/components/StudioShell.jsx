import React, { useEffect, useState } from 'react';
import { Activity, ArrowUpRight, BookOpen, BarChart3 as ChartNoAxesColumn, Dumbbell, HeartHandshake, LayoutDashboard, Leaf, LogOut, Menu, Plus, Shield, Trophy, User as UserRound, Users, Utensils, X } from 'lucide-react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const groups = [
  ['Overview', [['Dashboard', '/dashboard', LayoutDashboard], ['Daily log', '/log', Activity], ['Progress', '/progress', ChartNoAxesColumn]]],
  ['Your routine', [['Nutrition', '/nutrition', Utensils], ['Workouts', '/workouts', Dumbbell], ['Mindfulness', '/mindfulness', Leaf], ['Badges', '/badges', Trophy]]],
  ['Connection', [['Community', '/community', Users], ['Support requests', '/requests', HeartHandshake], ['Profile', '/profile', UserRound]]],
];

export function Wordmark() {
  return <Link className="studio-brand" to="/">
    <span className="studio-brand-mark"><Leaf size={19} aria-hidden="true" /></span>
    <span>SAMANVAYA<small>HEALTH CONNECT</small></span>
  </Link>;
}

function PublicHeader() {
  const { user, authAvailable } = useAuth();
  return <header className="studio-header">
    <div className="studio-header-inner">
      <Wordmark />
      <nav aria-label="Main navigation" className="studio-public-nav">
        <a href="/#features">Features</a>
        <a href="/#how-it-works">How it works</a>
      </nav>
      <Link className="studio-button studio-button-small" to={user ? '/dashboard' : '/auth'}>
        {user ? 'Dashboard' : authAvailable ? 'Sign in' : 'Demo access'} <ArrowUpRight size={15} />
      </Link>
    </div>
  </header>;
}

export default function StudioShell({ children }) {
  const { pathname, hash } = useLocation();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const workspace = Boolean(user) && !['/', '/auth'].includes(pathname);
  const navigation = user?.role === 'admin'
    ? [...groups, ['Administration', [['Admin panel', '/admin', Shield], ['Analytics', '/analytics', ChartNoAxesColumn]]]]
    : groups;
  const currentPage = navigation.flatMap(([, links]) => links).find(([, path]) => path === pathname)?.[0] || 'Workspace';

  useEffect(() => {
    setMenuOpen(false);
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  useEffect(() => {
    if (!menuOpen) return;
    const dismiss = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        document.querySelector('.studio-menu-toggle')?.focus();
      }
    };
    window.addEventListener('keydown', dismiss);
    return () => window.removeEventListener('keydown', dismiss);
  }, [menuOpen]);

  const signOut = () => {
    logout();
    navigate('/auth', { replace: true });
  };

  return <div className={workspace ? 'studio studio-workspace' : 'studio'}>
    <a className="studio-skip" href="#main-content">Skip to content</a>
    {workspace ? <>
      {menuOpen && <button type="button" className="studio-menu-overlay" aria-label="Dismiss navigation"
        tabIndex={-1} onClick={() => setMenuOpen(false)} />}
      <aside className={`studio-sidebar ${menuOpen ? 'is-open' : ''}`} id="workspace-menu">
        <div className="studio-sidebar-brand"><Wordmark /></div>
        <nav aria-label="Workspace" className="studio-workspace-nav">
          {navigation.map(([label, links]) => <section key={label}>
            <p>{label}</p>
            {links.map(([name, path, Icon]) => <NavLink key={path} to={path} onClick={() => setMenuOpen(false)}>
              <Icon size={17} aria-hidden="true" />{name}
            </NavLink>)}
          </section>)}
        </nav>
        <div className="studio-account">
          <span className="studio-avatar">{user.name?.trim().charAt(0).toUpperCase() || 'M'}</span>
          <div><strong>{user.name}</strong><small>{user.role === 'user' ? 'Member' : user.role}</small></div>
          <button type="button" onClick={signOut} aria-label="Sign out"><LogOut size={17} /></button>
        </div>
      </aside>
      <header className="studio-workspace-bar">
        <div>
          <button type="button" className="studio-menu-toggle" aria-expanded={menuOpen} aria-controls="workspace-menu"
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          <span><BookOpen size={16} aria-hidden="true" /> {currentPage}</span>
        </div>
        {pathname !== '/log' && <Link to="/log" className="studio-button studio-button-small"><Plus size={16} /> Log today</Link>}
      </header>
    </> : <PublicHeader />}
    <main id="main-content" tabIndex={-1} className={workspace ? 'studio-page' : 'studio-public-main'}>{children}</main>
  </div>;
}
