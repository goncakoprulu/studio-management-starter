import { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar.jsx';
import Toolbar from '../components/Toolbar.jsx';
import AppFooter from '../components/AppFooter.jsx';

export default function DashboardLayout({ page, children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const close = (event) => { if (event.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, []);
  return <div className="app-shell"><a className="skip-link" href="#main-content">İçeriğe geç</a><Sidebar page={page} open={menuOpen} onNavigate={() => setMenuOpen(false)}/>{menuOpen && <button className="menu-backdrop" aria-label="Menüyü kapat" onClick={() => setMenuOpen(false)}/>}<div className="workspace"><Toolbar studio={{ name: 'Studio Pilates' }} menuOpen={menuOpen} toggleMenu={() => setMenuOpen((v) => !v)}/><main id="main-content" tabIndex="-1">{children}</main><AppFooter/></div></div>;
}
