import { useNavigate } from 'react-router-dom';
import DoodleCrewFooter from '@/components/ui/doodle-crew-footer';
import { site } from '../data/site';
import Magnetic from './Magnetic';
import BounceText from './BounceText';
import { Sunflower, Bee } from './ThemeScene';
import { sfx } from '../lib/sound';

/** Footer: ajakan besar "Hal hebat dimulai bersama" (ref. portfolio "Great Things Begin Together"). */
export default function Footer() {
  const c = site.contacts;
  const nav = useNavigate();
  return (
    <footer className="footer2">
      <div className="cta">
        <div className="cta-deco light-only" aria-hidden="true">
          <Sunflower size={90} className="cta-sf" />
          <Bee className="cta-bee" />
        </div>
        <p className="mono muted">punya ide? ayo wujudkan</p>
        <h2 className="cta-title">
          <BounceText text="Hal hebat" /> <br />
          <span className="serif it">dimulai bersama.</span>
        </h2>
        <div className="cta-actions">
          <Magnetic strength={0.5}>
            <a className="btn btn-solid big" href={`https://wa.me/${c.whatsapp}`} target="_blank" rel="noreferrer" data-cursor="Chat" onClick={() => sfx.click()}>
              Ngobrol via WhatsApp ↗
            </a>
          </Magnetic>
          <a className="btn btn-ghost big" href={`mailto:${c.email}`}>
            {c.email}
          </a>
        </div>
      </div>

      {/* Footer doodle: huruf BOGENG distempel, karakter coretan tinggal di atasnya */}
      <div
        className="foot-doodle"
        onClickCapture={(e) => {
          const a = e.target.closest?.('a[href^="/"]');
          if (a && !a.target) {
            e.preventDefault();
            sfx.click();
            nav(a.getAttribute('href'));
          }
        }}
      >
        <DoodleCrewFooter
          wordmark="BOGENG"
          brand={`${site.nickname} · ${site.name}`}
          blurb={site.headline + ' Web ini saya rancang sendiri, lengkap dengan animasi dan suaranya.'}
          tagline="Klik karakternya, mereka mau ngobrol :)"
          palette={{ background: 'var(--bg)', ink: 'var(--fg)', accent: 'var(--accent)' }}
          serifFamily="var(--f-serif)"
          height="620px"
          crew={[
            { kind: 'yeti', letter: 0, seat: 'front', offset: -0.32, name: 'Bobo', says: 'Halo! Sudah lihat proyeknya?' },
            { kind: 'bird', letter: 1, seat: 'top', offset: 0.02, name: 'Cici', says: 'Coba ganti tema, tekan T!' },
            { kind: 'mushroom', letter: 2, seat: 'front', offset: 0.1, scale: 0.95, name: 'Jamur', says: 'Saya tumbuh di semester 2.' },
            { kind: 'kid', letter: 3, seat: 'top', offset: -0.05, name: 'Bogeng kecil', says: 'Ayo bikin sesuatu bareng!' },
            { kind: 'ghost', letter: 4, seat: 'behind', offset: 0, name: 'Hantu', says: 'Boo! Jangan lupa mampir ke Album.' },
            { kind: 'cat', letter: 5, seat: 'front', offset: 0.4, flip: true, name: 'Meong', says: 'Kursornya lucu, meong.' },
          ]}
          doodles={['star', 'heart', 'sparkle', 'bolt', 'spiral', 'plane']}
          doodleCount={10}
          columns={[
            { title: 'Jelajahi', links: [{ label: 'Beranda', href: '/' }, { label: 'Proyek', href: '/proyek' }, { label: 'Kegiatan', href: '/kegiatan' }, { label: 'Album', href: '/album' }] },
            { title: 'Proyek nyata', links: [{ label: 'AspriPay', href: '/proyek/aspripay' }, { label: 'MyAspri Mitra', href: '/proyek/myaspri-mitra' }, { label: 'Toko Alkes', href: '/proyek/toko-alkes' }, { label: 'ILG Driver', href: '/proyek/ilg-driver' }, { label: 'Sekolah MyAspri', href: '/proyek/sistem-sekolah' }] },
            { title: 'Kuliah', links: [{ label: 'Siaga Bencana', href: '/proyek/siaga-bencana' }, { label: 'Bogeng Coffee', href: '/proyek/bogeng-coffee-shop' }, { label: 'EyeOn', href: '/proyek/eyeon' }, { label: 'Semua proyek', href: '/proyek' }] },
            { title: 'Sapa saya', links: [{ label: 'Instagram', href: c.instagram }, { label: 'LinkedIn', href: c.linkedin }, { label: 'WhatsApp', href: `https://wa.me/${c.whatsapp}` }, { label: 'Email', href: `mailto:${c.email}` }] },
          ]}
          actions={[
            { label: 'Ngobrol via WhatsApp', href: `https://wa.me/${c.whatsapp}`, icon: 'heart', variant: 'solid' },
            { label: 'Lihat proyek', href: '/proyek', icon: 'star', variant: 'outline' },
          ]}
          copyright={`© ${new Date().getFullYear()} ${site.name}`}
          legal={[]}
          socials={[]}
        />
      </div>
    </footer>
  );
}
