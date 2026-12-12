import { StrictMode, useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import { useImmer } from 'use-immer';
import { BookOpen, Clock3, Heart, Mail, MapPin, Menu, X } from 'lucide-react';
import { books, editions, projects } from './data';
import { liveForms, readStored, sendForm, storeValue } from './forms';
import './style.css';

const nav = [['/', 'Inici'], ['/projectes', 'Catàleg i projectes'], ['/contacte', 'Contacte'], ['/butlleti', 'Butlletí']];
const euros = new Intl.NumberFormat('ca-ES', { style: 'currency', currency: 'EUR' });

function usePage(title) {
  useEffect(() => { document.title = title + ' · Lletra Oberta'; }, [title]);
}

function Brand() {
  return <Link to="/" className="brand"><BookOpen size={25} aria-hidden="true" /><span>Lletra Oberta<small>LLIBRERIA INDEPENDENT</small></span></Link>;
}

function Layout() {
  const [menu, setMenu] = useState(false);
  const { pathname } = useLocation();
  const previous = useRef(pathname);
  useEffect(() => {
    if (previous.current !== pathname) {
      window.scrollTo(0, 0);
      document.getElementById('contingut')?.focus({ preventScroll: true });
      previous.current = pathname;
    }
  }, [pathname]);

  return <>
    <a className="skip" href="#contingut">Ves al contingut</a>
    <header className="header"><div className="wrap header-inner">
      <Brand />
      <button type="button" className="menu-toggle" aria-label={menu ? 'Tanca el menú' : 'Obre el menú'} aria-expanded={menu} aria-controls="navegacio" onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button>
      <nav id="navegacio" aria-label="Navegació principal" className={menu ? 'nav open' : 'nav'} onKeyDown={event => { if (event.key === 'Escape') { setMenu(false); document.querySelector('.menu-toggle')?.focus(); } }}>
        {nav.map(([url, label]) => <NavLink key={url} to={url} end={url === '/'} onClick={() => setMenu(false)}>{label}</NavLink>)}
      </nav>
    </div></header>
    <main id="contingut" tabIndex={-1}><Routes>
      <Route path="/" element={<Home />} />
      <Route path="/projectes" element={<Catalog />} />
      <Route path="/contacte" element={<Contact />} />
      <Route path="/butlleti" element={<Newsletter />} />
      <Route path="*" element={<Missing />} />
    </Routes></main>
    <footer><div className="wrap footer-inner"><Brand /><p>Projecte acadèmic fictici de DigitalEvolution S.A. · 2n ASIX</p><Link to="/contacte">Contacte</Link></div></footer>
  </>;
}

function Book({ book, saved, onSave, onDetails }) {
  return <article className="book">
    <div className={'cover-back ' + book.art}>
      <div className="cover" aria-hidden="true"><div className="cover-mark" /><span>{book.title}</span><small>{book.author}</small></div>
      {onSave && <button type="button" className="heart" aria-label={'Desa ' + book.title} aria-pressed={saved} onClick={onSave}><Heart size={20} fill={saved ? 'currentColor' : 'none'} aria-hidden="true" /></button>}
    </div>
    <div className="book-info"><div className="metadata"><span>{book.genre}</span><span>{euros.format(book.price)}</span></div>
      <h3>{onDetails ? <button type="button" className="title-button" onClick={onDetails}>{book.title}</button> : <Link to="/projectes">{book.title}</Link>}</h3><p>{book.author}</p>
    </div>
  </article>;
}

function Home() {
  usePage('Inici');
  const [showBio, setShowBio] = useState(false);
  const [saved, updateSaved] = useImmer(() => readStored('lletra.saved', []));
  useEffect(() => { storeValue('lletra.saved', saved); }, [saved]);

  return <>
    <section className="wrap hero">
      <div className="hero-copy"><p className="eyebrow"><MapPin size={15} aria-hidden="true" /> Palma, Mallorca</p><h1>Un lloc per<br />perdre’t <em>llegint.</em></h1>
        <p>Una llibreria independent amb històries de prop i de lluny, lectures compartides i temps per triar el pròxim llibre.</p>
        <div className="actions"><Link className="btn" to="/projectes">Explora el catàleg</Link><Link className="btn outline" to="/butlleti">Llegeix el butlletí</Link></div>
      </div>
      <figure className="hero-image"><img src="/llibreria.jpg" alt="Prestatgeries plenes de llibres en un interior amb llum càlida" width="1400" height="950" fetchPriority="high" /><figcaption>Interior de llibreria · Imatge d’ambient</figcaption></figure>
    </section>
    <section className="selection"><div className="wrap"><div className="section-heading"><div><p className="eyebrow">A la taula de novetats</p><h2>Lectures de la casa</h2></div><Link className="text-link" to="/projectes">Tot el catàleg</Link></div>
      <div className="book-grid">{books.slice(0, 3).map(book => <Book key={book.title} book={book} saved={saved.includes(book.title)} onSave={() => updateSaved(draft => { const index = draft.indexOf(book.title); if (index >= 0) draft.splice(index, 1); else draft.push(book.title); })} />)}</div>
    </div></section>
    <section className="wrap bio"><p className="eyebrow">DigitalEvolution S.A.</p><h2>Hola, som na Laia.</h2><p>Som Laia Vidal, desenvolupadora web a DigitalEvolution. He creat Lletra Oberta per mostrar com una llibreria de barri pot fer arribar les seves lectures i activitats més enllà de la botiga.</p>
      <button type="button" className="btn outline" aria-expanded={showBio} aria-controls="bio-detalls" onClick={() => setShowBio(!showBio)}>{showBio ? 'Amaga el perfil' : 'Més sobre el meu perfil'}</button>
      <p id="bio-detalls" hidden={!showBio}>Treball amb React, CSS i Git. En aquest projecte m’he encarregat de la navegació, el catàleg, els formularis i el disseny adaptable.</p>
    </section>
  </>;
}

function Catalog() {
  usePage('Catàleg i projectes');
  const [query, setQuery] = useState('');
  const [filters, updateFilters] = useImmer({ genre: 'Tots', project: 'Tots' });
  const [activeBook, setActiveBook] = useState(null);
  const dialog = useRef(null);
  useEffect(() => {
    if (activeBook && !dialog.current.open) dialog.current.showModal();
  }, [activeBook]);
  const normalized = text => text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLocaleLowerCase('ca');
  const matchingBooks = books.filter(book => (filters.genre === 'Tots' || filters.genre === book.genre) && normalized(book.title + ' ' + book.author).includes(normalized(query.trim())));
  const matchingProjects = projects.filter(project => filters.project === 'Tots' || filters.project === project.type);

  return <div className="wrap page">
    <div className="intro"><p className="eyebrow">Lletra Oberta</p><h1>Catàleg i projectes</h1><p>Cerca la pròxima lectura i descobreix els projectes web de Laia Vidal.</p></div>
    <section aria-labelledby="cataleg"><h2 id="cataleg">Catàleg de llibres</h2><div className="filters">
      <label>Cerca per títol o autoria<input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Per exemple, La llum…" /></label>
      <label>Gènere<select value={filters.genre} onChange={event => updateFilters(draft => { draft.genre = event.target.value; })}>{['Tots', 'Narrativa', 'Assaig', 'Infantil', 'Poesia'].map(genre => <option key={genre}>{genre}</option>)}</select></label>
    </div><p className="results" role="status">{matchingBooks.length} {matchingBooks.length === 1 ? 'llibre' : 'llibres'}</p>
      {matchingBooks.length ? <div className="book-grid">{matchingBooks.map(book => <Book key={book.title} book={book} onDetails={() => setActiveBook(book)} />)}</div> : <p>Cap llibre coincideix amb la cerca.</p>}
    </section>
    <section className="projects" aria-labelledby="portafoli"><div className="section-heading"><h2 id="portafoli">Projectes de DigitalEvolution</h2><label>Tipus<select value={filters.project} onChange={event => updateFilters(draft => { draft.project = event.target.value; })}>{['Tots', 'Cultura', 'Comerç'].map(type => <option key={type}>{type}</option>)}</select></label></div>
      <div className="project-grid">{matchingProjects.map(project => <article key={project.title} className="panel"><p className="eyebrow">{project.type}</p><h3>{project.title}</h3><p>{project.text}</p><small>{project.stack}</small></article>)}</div>
    </section>
    <dialog ref={dialog} onClose={() => setActiveBook(null)} aria-labelledby="book-title">
      {activeBook && <><form method="dialog"><button className="close" aria-label="Tanca la fitxa"><X aria-hidden="true" /></button></form><p className="eyebrow">{activeBook.genre}</p><h2 id="book-title">{activeBook.title}</h2><p>{activeBook.author} · {euros.format(activeBook.price)}</p><p>{activeBook.description}</p></>}
    </dialog>
  </div>;
}

const emptyContact = { nom: '', correu: '', assumpte: '', missatge: '' };

function Contact() {
  usePage('Contacte');
  const [values, updateValues] = useImmer(() => ({ ...emptyContact, ...readStored('lletra.contact', {}) }));
  const [status, setStatus] = useState('idle');
  useEffect(() => { storeValue('lletra.contact', values); }, [values]);
  const field = name => ({ name, value: values[name], onChange: event => { const value = event.target.value; updateValues(draft => { draft[name] = value; }); if (status !== 'sending') setStatus('idle'); } });
  async function submit(event) {
    event.preventDefault();
    if (status === 'sending') return;
    if (Object.values(values).some(value => !value.trim())) { setStatus('invalid'); return; }
    setStatus('sending');
    try {
      await sendForm('contacte', { ...values, 'bot-field': new FormData(event.currentTarget).get('bot-field') ?? '' });
      updateValues(emptyContact);
      setStatus('done');
    } catch { setStatus('error'); }
  }
  return <div className="wrap page">
    <div className="intro"><p className="eyebrow">Parlem de llibres</p><h1>Contacte</h1><p>Tens un dubte sobre una lectura o vols proposar una activitat?</p></div>
    <div className="two-column"><aside className="panel contact-info"><h2>La llibreria</h2>
      <p><MapPin size={20} aria-hidden="true" /><span>Carrer de la Tinta, 14<br />Santa Catalina · 07013 Palma</span></p>
      <p><Clock3 size={20} aria-hidden="true" /><span>Dimarts a divendres, 10–14 h i 16.30–20 h<br />Dissabte, 10–14 h</span></p>
      <p><Mail size={20} aria-hidden="true" /><span>hola@lletraoberta.example</span></p>
    </aside>
    <form className="panel form" onSubmit={submit}><h2>Escriu-nos</h2>
      {!liveForms && <p className="muted">Mode demostració. L’enviament es simula en aquest navegador.</p>}
      <label hidden>Deixa aquest camp buit<input name="bot-field" tabIndex={-1} autoComplete="off" /></label>
      <fieldset disabled={status === 'sending'}>
        <label>Nom<input {...field('nom')} autoComplete="name" required maxLength={100} /></label>
        <label>Correu electrònic<input {...field('correu')} type="email" autoComplete="email" required maxLength={200} /></label>
        <label>Assumpte<input {...field('assumpte')} required maxLength={120} /></label>
        <label>Missatge<textarea {...field('missatge')} rows={5} required maxLength={1500} /></label>
        <button className="btn">{status === 'sending' ? 'Enviant…' : 'Envia el missatge'}</button>
      </fieldset>
      <p className="status" role="status">{({ done: liveForms ? 'Hem rebut el teu missatge.' : 'Simulació completada.', invalid: 'Omple tots els camps amb text.', error: 'Hi ha hagut un error. Torna-ho a provar.' })[status]}</p>
    </form></div>
  </div>;
}

function Newsletter() {
  usePage('Butlletí');
  const [editionIndex, setEditionIndex] = useState(0);
  const [addresses, setAddresses] = useState(() => readStored('lletra.newsletter', []));
  const [values, updateValues] = useImmer({ correu: '', consentiment: false });
  const [status, setStatus] = useState('idle');
  const edition = editions[editionIndex];
  useEffect(() => { storeValue('lletra.newsletter', addresses); }, [addresses]);

  async function subscribe(event) {
    event.preventDefault();
    if (status === 'sending') return;
    const correu = values.correu.trim().toLowerCase();
    if (addresses.includes(correu)) { setStatus('duplicate'); return; }
    setStatus('sending');
    try {
      await sendForm('butlleti', { correu, consentiment: 'sí', 'bot-field': new FormData(event.currentTarget).get('bot-field') ?? '' });
      setAddresses(previous => [...previous, correu]);
      updateValues({ correu: '', consentiment: false });
      setStatus('done');
    } catch { setStatus('error'); }
  }

  return <div className="wrap page">
    <div className="intro"><p className="eyebrow">Una carta cada mes</p><h1>El butlletí</h1><p>Lectures recomanades, una trobada a la llibreria i petites notes al marge.</p></div>
    <div className="two-column newsletter">
      <article className="panel edition"><label>Edició<select value={editionIndex} onChange={event => setEditionIndex(Number(event.target.value))}>{editions.map((item, index) => <option value={index} key={item.month}>{item.month}</option>)}</select></label>
        <h2>{edition.title}</h2><p>{edition.intro}</p><h3>Les dues lectures del mes</h3><ul>{edition.picks.map(pick => <li key={pick}>{pick}</li>)}</ul><h3>{edition.event}</h3><p>{edition.note}</p>
      </article>
      <form className="panel form" onSubmit={subscribe}><Mail size={28} aria-hidden="true" /><h2>Subscriu-t’hi</h2>
        {!liveForms && <p className="muted">Mode demostració. La subscripció es desa en aquest navegador.</p>}
        <label hidden>Deixa aquest camp buit<input name="bot-field" tabIndex={-1} autoComplete="off" /></label>
        <fieldset disabled={status === 'sending'}><label>Correu electrònic<input type="email" name="correu" autoComplete="email" required maxLength={200} value={values.correu} onChange={event => { const value = event.target.value; updateValues(draft => { draft.correu = value; }); setStatus('idle'); }} /></label>
        <label className="checkbox"><input type="checkbox" name="consentiment" required checked={values.consentiment} onChange={event => { const checked = event.target.checked; updateValues(draft => { draft.consentiment = checked; }); }} />Accept rebre el butlletí mensual.</label>
        <button className="btn">{status === 'sending' ? 'Enviant…' : 'Subscriu-m’hi'}</button></fieldset>
        <p className="status" role="status">{({ done: liveForms ? 'Hem rebut la teva subscripció.' : 'Subscripció de demostració desada.', duplicate: 'Aquest correu ja està registrat en aquest navegador.', error: 'Hi ha hagut un error. Torna-ho a provar.' })[status]}</p>
      </form>
    </div>
  </div>;
}

function Missing() {
  usePage('Pàgina no trobada');
  return <div className="wrap page"><h1>Pàgina no trobada</h1><Link className="btn" to="/">Torna a l’inici</Link></div>;
}

createRoot(document.getElementById('root')).render(<StrictMode><BrowserRouter><Layout /></BrowserRouter></StrictMode>);
