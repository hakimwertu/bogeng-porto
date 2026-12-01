import { Link } from 'react-router-dom';
import PageWrap from '../components/PageWrap';
import Scramble from '../components/Scramble';
import Typewriter from '../components/Typewriter';

export default function NotFound() {
  return (
    <PageWrap className="nf">
      <section className="section nf-inner">
        <h1 className="display nf-code"><Scramble text="404" duration={1400} /></h1>
        <p className="mono"><Typewriter lines={['> halaman ini tidak ada.', '> mungkin salah ketik?', '> ayo pulang.']} loop speed={55} /></p>
        <Link to="/" className="btn btn-solid">← Ke beranda</Link>
      </section>
    </PageWrap>
  );
}
