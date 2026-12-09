import { useState } from 'react';
import { money, request, studioDate } from '../api.js';
import useResource from '../hooks/useResource.js';
import { PageHeading, Resource } from '../components/Feedback.jsx';
import EditForm, { amountField } from '../components/EditForm.jsx';
import Icon from '../components/Icon.jsx';

function Lessons({ memberId }) {
  const options = useResource('/api/lesson-types');
  const lessons = useResource(`/api/members/${memberId}/lessons`);
  const [notice, setNotice] = useState('');
  return <section className="panel form-panel"><h2>Kayıtlı ders türleri</h2><p className="muted">Üyenin ders türü kayıtlarıdır; tek bir oturuma katılım listesi değildir.</p>{notice && <p className="success" role="status">{notice}</p>}<Resource resource={options}>{(items) => <Resource resource={lessons}>{(data) => <><p className="selection-summary">{data.lessons.length ? data.lessons.map((lesson) => lesson.name).join(' · ') : 'Bu üyenin henüz ders kaydı yok.'}</p><EditForm initial={{ lessonTypeIds: data.lessons.map((lesson) => lesson.id) }} fields={[{ name: 'lessonTypeIds', label: 'Ders seçimi', type: 'checks', options: items, help: 'Tüm seçimleri kaldırıp kaydetmek, üyenin tüm ders kayıtlarını kaldırır.' }]} onSave={async (values) => { await request(`/api/members/${memberId}/lessons`, { method: 'PUT', body: values }); setNotice('Ders kayıtları güncellendi.'); lessons.reload(); }}/></>}</Resource>}</Resource></section>;
}
function PeriodDue({ memberId, period }) {
  const due = useResource(`/api/members/${memberId}/dues/${period}`);
  const [notice, setNotice] = useState('');
  return <Resource resource={due}>{(data) => <><div className="due-state"><span className={`badge ${data.isRecorded ? data.isPaid ? 'paid' : 'unpaid' : 'unrecorded'}`}>{!data.isRecorded ? 'Henüz kaydedilmedi' : data.isPaid ? 'Ödendi' : 'Ödenmedi'}</span><strong>{money(data.amount)}</strong></div><p className="muted">{data.isRecorded ? 'Bu dönemin tutarı ve ödeme durumu kayıtlı.' : 'Gösterilen tutar aylık aidat önerisidir. Henüz dönem veya ödeme kaydı oluşmadı.'}</p>{notice && <p className="success" role="status">{notice}</p>}<EditForm initial={{ amount: data.amount, isPaid: data.isPaid }} fields={[amountField('amount', 'Dönem tutarı (₺)'), { name: 'isPaid', label: 'Bu dönem ödendi', type: 'checkbox' }]} label="Dönem kaydını kaydet" onSave={async (values) => { await request(`/api/members/${memberId}/dues/${period}`, { method: 'PUT', body: { amount: Number(values.amount), isPaid: values.isPaid } }); setNotice('Dönem tutarı ve ödeme durumu kaydedildi.'); due.reload(); }}/></>}</Resource>;
}
function Dues({ memberId }) {
  const monthly = useResource(`/api/members/${memberId}/monthly-fee`);
  const [period, setPeriod] = useState(studioDate().slice(0, 7));
  const [notice, setNotice] = useState('');
  const [dueRevision, setDueRevision] = useState(0);
  return <div className="dues-grid"><section className="panel form-panel"><h2>Aylık aidat tanımı</h2><p className="muted">Yeni dönemlere önerilecek tutar. Kaydetmek ödeme kaydı oluşturmaz; kayıtlı dönemleri değiştirmez.</p>{notice && <p className="success" role="status">{notice}</p>}<Resource resource={monthly}>{(data) => <><p className="amount-display">{money(data.monthlyFee)} <small>/ ay</small></p><EditForm initial={{ monthlyFee: data.monthlyFee }} fields={[amountField('monthlyFee', 'Aylık aidat (₺)')]} onSave={async (values) => { await request(`/api/members/${memberId}/monthly-fee`, { method: 'PUT', body: { monthlyFee: Number(values.monthlyFee) } }); setNotice('Aylık aidat tanımı güncellendi.'); monthly.reload(); setDueRevision((v) => v + 1); }}/></>}</Resource></section><section className="panel form-panel"><h2>Dönem ödemesi</h2><label className="field period-field"><span>Aidat dönemi</span><input type="month" min="0001-01" max="9999-12" required value={period} onChange={(e) => setPeriod(e.target.value)}/></label>{/^\d{4}-(0[1-9]|1[0-2])$/.test(period) && Number(period.slice(0, 4)) > 0 ? <PeriodDue key={`${period}:${dueRevision}`} memberId={memberId} period={period}/> : <div className="feedback empty">Ödeme bilgisi için geçerli bir dönem seçin.</div>}</section></div>;
}
export default function MemberRecordsPage({ kind, memberId }) {
  const members = useResource('/api/members');
  const [revision, setRevision] = useState(0);
  const isDues = kind === 'dues';
  return <><PageHeading title={isDues ? 'Aidatlar' : 'Ders Kayıtları'} description={isDues ? 'Üye aidatlarını ve aylık ödeme durumlarını takip edin.' : 'Üyelerin katıldığı ders türlerini yönetin.'}><button className="button secondary" onClick={() => { members.reload(); setRevision((v) => v + 1); }}><Icon name="refresh" size={17}/>Yenile</button></PageHeading><Resource resource={members} empty="İşlem yapmak için önce Üyeler ekranından üye ekleyin.">{(items) => {
    const selected = memberId ? items.find((member) => member.id === Number(memberId)) : items[0];
    return <><section className="panel filter-panel"><label className="field member-picker"><span>İşlem yapılacak üye</span><select value={selected?.id || ''} onChange={(e) => { window.location.hash = `${kind}/${e.target.value}`; }}><option value="" disabled>Üye seçin</option>{items.map((member) => <option key={member.id} value={member.id}>{member.name} · #{member.id}</option>)}</select></label></section>{selected ? <div key={`${selected.id}:${revision}`}>{isDues ? <Dues memberId={selected.id}/> : <Lessons memberId={selected.id}/>}</div> : <div className="feedback empty">İstenen üye bulunamadı. Listeden bir üye seçin.</div>}</>;
  }}</Resource></>;
}
