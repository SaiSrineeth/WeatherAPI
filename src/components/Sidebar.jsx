import React from 'react';
import { NavLink } from 'react-router-dom';

const items = [
  { to: '/', label: 'Dashboard', key: 'home' },
  { to: '/forecast', label: 'Forecast', key: 'forecast' },
  { to: '/hourly', label: 'Hourly', key: 'hourly' },
  { to: '/compare', label: 'Compare', key: 'compare' },
  { to: '/settings', label: 'Settings', key: 'settings' },
];

function Icon({ name }) {
  switch (name) {
    case 'home':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M3 11.5L12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-8.5z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'forecast':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M3 3v18h18" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M7 14V7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M12 14V4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M17 14v-2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'hourly':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.2" />
          <path d="M12 7v6l4 2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'compare':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M3 7h6v10H3zM15 5h6v12h-6z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'settings':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 15.5A3.5 3.5 0 1 0 12 8.5a3.5 3.5 0 0 0 0 7z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06A2 2 0 1 1 3.3 16.9l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09c.7 0 1.3-.4 1.51-1a1.65 1.65 0 0 0-.33-1.82l-.06-.06A2 2 0 1 1 8.1 3.3l.06.06a1.65 1.65 0 0 0 1.82.33H10a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09c0 .7.4 1.3 1 1.51h.06a1.65 1.65 0 0 0 1.82-.33l.06-.06A2 2 0 1 1 20.7 7.1l-.06.06a1.65 1.65 0 0 0-.33 1.82V10c.09.7.49 1.3 1 1.51H21a2 2 0 1 1 0 4h-.09c-.7 0-1.3.4-1.51 1z" stroke="currentColor" strokeWidth="0.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return null;
  }
}

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-inner">
        <div className="brand">Weather<span className="accent">Pro</span></div>
        <nav className="nav">
          {items.map((it) => (
            <NavLink key={it.to} to={it.to} end className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
              <span className="icon"><Icon name={it.key} /></span>
              <span className="label">{it.label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-footer">v0.1 • Offline cache</div>
      </div>
    </aside>
  );
}
