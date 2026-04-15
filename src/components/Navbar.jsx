import React from 'react';

export default function Navbar({ children }) {
  return (
    <header className="topbar">
      <div className="search-placeholder">Search and commands</div>
      <div className="top-actions">{children}</div>
    </header>
  );
}
