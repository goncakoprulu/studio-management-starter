import Icon from './Icon.jsx';
export default function Toolbar({ studio, menuOpen, toggleMenu }) {
  return <header className="toolbar"><div className="toolbar-title"><button className="icon-button menu-button" aria-label={menuOpen ? 'Menüyü kapat' : 'Menüyü aç'} aria-expanded={menuOpen} aria-controls="main-navigation" onClick={toggleMenu}><Icon name={menuOpen ? 'close' : 'menu'}/></button><span className="studio-icon"><Icon name="rooms"/></span><strong>{studio.name}</strong></div><span className="toolbar-caption">Stüdyo Yönetim Paneli</span></header>;
}
