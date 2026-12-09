import Icon from './Icon.jsx';

export const navigation = [
  ['home', 'Genel Bakış', 'home'], ['sessions', 'Ders Programı', 'calendar'],
  ['rooms', 'Salonlar', 'rooms'], ['trainers', 'Eğitmenler', 'trainers'],
  ['lessons', 'Ders Türleri', 'lessons'], ['members', 'Üyeler', 'members'],
  ['registrations', 'Ders Kayıtları', 'check'], ['dues', 'Aidatlar', 'dues'],
];
export default function Sidebar({ page, onNavigate, open }) {
  return <aside id="main-navigation" className={`sidebar ${open ? 'is-open' : ''}`}><a className="brand" href="#home" onClick={onNavigate}><span className="brand-mark">s.</span><span>studio<span className="brand-caption">YÖNETİM PANELİ</span></span></a><p className="nav-label">ÇALIŞMA ALANI</p><nav aria-label="Ana menü">{navigation.map(([id, label, icon]) => <a key={id} href={`#${id}`} onClick={onNavigate} aria-current={page === id ? 'page' : undefined} className={page === id ? 'active' : ''}><Icon name={icon}/>{label}</a>)}</nav><div className="sidebar-bottom"><span className="avatar">SY</span><div><strong>Stüdyo yönetimi</strong><small>Günlük çalışma alanınız</small></div></div></aside>;
}
