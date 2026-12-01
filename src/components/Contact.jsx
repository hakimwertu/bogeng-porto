import { useState } from 'react';
import { site } from '../data/site';
import { sfx } from '../lib/sound';
import { useToast } from './Toast';
import Magnetic from './Magnetic';
import Scramble from './Scramble';
import WeightText from './WeightText';

const c = site.contacts;
const items = [
  { k: 'Email', v: c.email, href: `mailto:${c.email}`, copy: c.email },
  { k: 'WhatsApp', v: c.whatsappDisplay, href: `https://wa.me/${c.whatsapp}`, copy: c.whatsappDisplay },
  { k: 'LinkedIn', v: 'Lukmanul Hakim', href: c.linkedin },
  { k: 'Instagram', v: `@${site.handle}`, href: c.instagram },
];

export default function Contact() {
  const toast = useToast();
  const [f, setF] = useState({ name: '', email: '', body: '' });


  const viaWA = () => {
    const text = `Halo Bogeng, saya ${f.name || '-'}${f.email ? ` (${f.email})` : ''}.\n\n${f.body}`;
    window.open(`https://wa.me/${c.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  };

  const viaEmail = () => {
    const subject = `Halo Bogeng, dari ${f.name || 'pengunjung portofolio'}`;
    location.href = `mailto:${c.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(f.body)}`;
  };

  // tanpa server: pesan langsung dibuka di WhatsApp (atau email) milik pengunjung
  const submit = (e) => {
    e.preventDefault();
    if (!f.body.trim()) return toast('Tulis pesannya dulu ya.', 'warn');
    sfx.key('Enter');
    viaWA();
  };

  const copy = async (txt) => {
    try {
      await navigator.clipboard.writeText(txt);
      toast(`Disalin: ${txt}`);
      sfx.click();
    } catch {}
  };

  return (
    <section className="contact section" id="kontak">
      <p className="eyebrow mono">
        <span>07</span> Kontak
      </p>
      <h2 className="contact-title">
        <WeightText text="Ayo" className="display" /> <span className="serif it">ngobrol</span>
        <span className="accent">.</span>
      </h2>

      <div className="contact-grid">
        <ul className="contact-list">
          {items.map((it) => (
            <li key={it.k}>
              <a href={it.href} target={it.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" data-cursor="Buka">
                <span className="mono muted">{it.k}</span>
                <Scramble text={it.v} trigger="hover" className="contact-v" />
                <span className="arrow" aria-hidden="true">↗</span>
              </a>
              {it.copy && (
                <button className="copy mono" onClick={() => copy(it.copy)} aria-label={`Salin ${it.k}`}>
                  salin
                </button>
              )}
            </li>
          ))}
        </ul>

        <form className="contact-form" onSubmit={submit}>
          <p className="mono muted">{'>'} kirim pesan langsung</p>
          <label>
            <span className="mono">Nama</span>
            <input value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} placeholder="Nama kamu" />
          </label>
          <label>
            <span className="mono">Email</span>
            <input type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} placeholder="kamu@email.com" />
          </label>
          <label>
            <span className="mono">Pesan</span>
            <textarea rows={4} value={f.body} onChange={(e) => setF({ ...f, body: e.target.value })} placeholder="Ceritakan proyekmu…" />
          </label>
          <div className="form-actions">
            <Magnetic>
              <button className="btn btn-solid" data-cursor="Kirim">
                Kirim via WhatsApp
              </button>
            </Magnetic>
            <button type="button" className="btn btn-ghost" onClick={() => (f.body.trim() ? viaEmail() : toast('Tulis pesannya dulu ya.', 'warn'))}>
              atau kirim Email
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
