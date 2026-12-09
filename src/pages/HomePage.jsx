import useResource from '../hooks/useResource.js';
import { dateLabel, studioDate } from '../api.js';
import { PageHeading, Resource } from '../components/Feedback.jsx';
import StatCard from '../components/StatCard.jsx';
import ScheduleTable from '../components/ScheduleTable.jsx';
import Icon from '../components/Icon.jsx';

export default function HomePage() {
  const summary = useResource('/api/dashboard/summary');
  const sessions = useResource('/api/sessions/today');
  return <><PageHeading title="Genel Bakış" description="Stüdyonuzun bugünü, tek bir yerde."><button className="button secondary" onClick={() => { summary.reload(); sessions.reload(); }}><Icon name="refresh" size={17}/>Yenile</button></PageHeading>
    <Resource resource={summary}>{(data) => <div className="stats-grid"><StatCard label="Salon" value={data.rooms} icon="rooms" tone="purple" href="#rooms"/><StatCard label="Üye" value={data.members} icon="members" tone="blue" href="#members"/><StatCard label="Eğitmen" value={data.trainers} icon="trainers" tone="green" href="#trainers"/></div>}</Resource>
    <section className="panel schedule-panel"><div className="panel-heading"><div><span className="eyebrow">GÜNLÜK AKIŞ</span><h2>Bugünkü Program</h2><p className="muted">{dateLabel(studioDate())}</p></div><a className="button secondary" href="#sessions"><Icon name="calendar" size={17}/>Tüm program</a></div><Resource resource={sessions} empty="Bugün için planlanmış ders bulunmuyor. Ders Programı ekranından oturum ekleyebilirsiniz.">{(data) => <ScheduleTable sessions={data}/>}</Resource><div className="panel-footnote">Ders saatleri Türkiye saatine göredir.</div></section>
    <section className="quick-links" aria-label="Hızlı işlemler"><a href="#members"><Icon name="members"/><div><strong>Üyelerinizi yönetin</strong><span>Üye bilgileri ve yeni kayıt</span></div></a><a href="#registrations"><Icon name="lessons"/><div><strong>Ders kayıtlarını düzenleyin</strong><span>Üyelerin katıldığı ders türleri</span></div></a><a href="#dues"><Icon name="dues"/><div><strong>Aidatları takip edin</strong><span>Aylık tutarlar ve dönem ödemeleri</span></div></a></section>
  </>;
}
