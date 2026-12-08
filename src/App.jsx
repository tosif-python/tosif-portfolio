import ProjectTechnology from './ProjectTechnology';
import ProfessionalProfile from './ProfessionalProfile';
import profilePortrait from './assets/tosif-profile-github.jpg';
import { useRef, useState } from 'react';
import { ArrowUpRight, ArrowDown, Search, X, Menu, Mail, Download } from 'lucide-react';
import { projects } from './projects';

// Add your real public profile URLs here when ready. Empty values hide the links.
const links = { github: 'https://github.com/tosif-python', linkedin: 'https://www.linkedin.com/in/tosif-python-dev/' };
const email = 'tosif.python@gmail.com';
const categories = ['All', 'AI', 'Web', 'Mobile', 'E-commerce'];
const portfolioStats = [
  ['AI', 'AI projects'],
  ['Web', 'Web platforms'],
  ['Mobile', 'Mobile applications'],
].map(([category, label]) => [projects.filter(project => project.category === category).length, label]);
const stats = [
  [projects.length, 'Portfolio projects'],
  ...portfolioStats,
];
const featured = ['Brain Stroke AI', 'Khud Sakht', 'Blood Group Detector', 'Urdu Scanner'];
const ordered = [...projects].sort((a,b) => (featured.includes(a.name) ? featured.indexOf(a.name) : 100 + a.id) - (featured.includes(b.name) ? featured.indexOf(b.name) : 100 + b.id));
const resume = import.meta.env.VITE_RESUME_AVAILABLE !== 'false' ? `${import.meta.env.BASE_URL}resume.pdf` : '';

export default function App() {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [menu, setMenu] = useState(false);
  const [selected, setSelected] = useState(null);
  const dialog = useRef(null);
  const visible = ordered.filter(p => (category === 'All' || p.category === category) && `${p.name} ${p.description} ${p.features}`.toLowerCase().includes(query.trim().toLowerCase()));
  function openProject(p) { setSelected(p); dialog.current.showModal(); }
  return (
    <>
      <a className="skip" href="#work">Skip to projects</a>
      <header className="header wrap">
        <a className="logo" href="#home" aria-label="Tosif Murtaza home">TM<span>.</span></a>
        <button className="menu-toggle" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} aria-controls="navigation" onClick={() => setMenu(!menu)}>{menu ? <X/> : <Menu/>}</button>
        <nav id="navigation" className={menu ? 'nav open' : 'nav'}>
          <a href="#home" onClick={() => setMenu(false)}>Home</a><a href="#work" onClick={() => setMenu(false)}>Work</a><a href="#about" onClick={() => setMenu(false)}>About</a><a href="#skills" onClick={() => setMenu(false)}>Skills</a><a href="#experience" onClick={() => setMenu(false)}>Experience</a><a href="#services" onClick={() => setMenu(false)}>Services</a><a className="nav-contact" href="#contact" onClick={() => setMenu(false)}>Contact <ArrowUpRight size={16}/></a>
        </nav>
      </header>
      <main id="home">
        <section className="hero wrap">
          <div className="hero-copy">
            <p className="eyebrow"><span className="dot"/> PYTHON DEVELOPER / SOFTWARE ENGINEER</p>
            <h1>I BUILD.<br/>I CREATE.<br/><em>I INNOVATE.</em></h1>
            <div className="intro"><h2>Hey, I'm Tosif Murtaza.</h2><p>Python Developer at Robonex, with experience in backend engineering, full-stack development, AI and enterprise software solutions.</p></div>
            <div className="actions"><a className="btn primary" href="#work">Explore my work <ArrowDown size={20}/></a><a className="btn outline" href="#contact">Let's connect <ArrowUpRight size={19}/></a></div>
            <div className="hero-socials" aria-label="Professional profiles"><a href={links.github} target="_blank" rel="noopener noreferrer"><span className="social-mark" aria-hidden="true">&lt;/&gt;</span> GitHub <ArrowUpRight size={16}/></a><a href={links.linkedin} target="_blank" rel="noopener noreferrer"><span className="social-mark in-mark" aria-hidden="true">in</span> LinkedIn <ArrowUpRight size={16}/></a></div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="art-caption"><span>FIG. 01 / DIGITAL ORBIT</span><span>TM — 001</span></div>
            <svg className="orbit" viewBox="0 0 440 440" fill="none"><circle cx="220" cy="220" r="202" stroke="currentColor" opacity=".16" strokeDasharray="2 8"/><circle cx="220" cy="220" r="173" stroke="currentColor" opacity=".18"/>{Array.from({length:18},(_,i)=><ellipse key={i} cx="220" cy="220" rx="89" ry="177" stroke="currentColor" strokeWidth="1.1" opacity=".76" transform={`rotate(${i*10} 220 220)`}/>)}<circle cx="220" cy="220" r="26" fill="currentColor"/><circle cx="220" cy="220" r="9" fill="#111111"/></svg>
            <div className="art-caption"><span>IDEAS IN MOTION.</span><span>01 / 04</span></div>
          </div>
        </section>
        <div className="strip" aria-hidden="true">{[0,1].map(n=><div className="strip-content" key={n}>ARTIFICIAL INTELLIGENCE <b>✳</b> WEB DEVELOPMENT <b>✳</b> MOBILE APPS <b>✳</b> E-COMMERCE <b>✳</b></div>)}</div>
        <section className="stats wrap" aria-label="Portfolio statistics">{stats.map(([count, label]) => <div key={label}><strong>{String(count).padStart(2, '0')}<span>.</span></strong><p>{label}</p></div>)}</section>
        <section id="work" className="work wrap">
          <p className="eyebrow"><span className="dot"/> 01 / PROJECT ARCHIVE</p>
          <div className="section-head"><h2>Selected work<span>.</span></h2><p>A collection of digital products across four areas of software engineering. Explore each project individually.</p></div>
          <div className="toolbar"><div className="filters" aria-label="Project categories">{categories.map(c=><button type="button" key={c} aria-pressed={category===c} className={category===c?'active':''} onClick={()=>setCategory(c)}>{c}</button>)}</div><label className="search"><Search size={18}/><input aria-label="Search projects" placeholder="Search projects..." value={query} onChange={e=>setQuery(e.target.value)}/></label></div>
          <p className="result-count" aria-live="polite">Showing {visible.length} of {projects.length} projects</p>
          <div className="project-grid">{visible.map(p=>{return <button key={p.id} className="project" onClick={()=>openProject(p)}><div className={`project-art tone-${p.id%3}`}><span className="project-number">{String(p.id).padStart(2,'0')} / {projects.length}</span><img className="project-thumb" src={`${import.meta.env.BASE_URL}project-thumbnails/${p.thumbnail}`} alt="" loading="lazy" decoding="async"/><ArrowUpRight className="project-arrow" size={26}/></div><div className="project-copy"><span className="tag">{p.category}</span><h3>{p.name}</h3><p>{p.description}</p><ProjectTechnology project={p.name} compact/><span className="detail-link">Project details <ArrowUpRight size={15}/></span></div></button>})}</div>
          {!visible.length && <p className="empty">No matching projects. Try another search or category.</p>}
        </section>
        <section id="about" className="about">
          <div className="wrap about-grid">
            <div>
              <p className="eyebrow">02 / ABOUT ME</p>
              <h2>Curiosity meets<br/>engineering<span>.</span></h2>
              <img
                className="about-portrait"
                src={profilePortrait}
                alt="Portrait of Tosif Murtaza"
                width="1254"
                height="1254"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div>
              <p>I'm Tosif Murtaza, a Software Engineering graduate from the University of Lahore. My portfolio explores how software can solve practical problems, connect people, and improve digital experiences.</p>
              <p>My project areas include conversational AI, computer vision, OCR, web platforms, mobile applications, and interactive commerce.</p>
              <div className="education"><span>EDUCATION</span><h3>Software Engineering</h3><p>University of Lahore</p></div>
              {resume && <a className="btn dark" href={resume} download>Download résumé <Download size={19}/></a>}
            </div>
          </div>
        </section>
        <ProfessionalProfile/>
        <section id="contact" className="contact wrap"><p className="eyebrow"><span className="dot"/> 06 / GET IN TOUCH</p><h2>Let's build<br/>something<span>.</span></h2><p>Have a project, collaboration or software engineering opportunity? Get in touch.</p><a className="email" href={`mailto:${email}`}><Mail size={25}/>{email}<ArrowUpRight size={25}/></a><div className="socials">{links.github && <a href={links.github} target="_blank" rel="noreferrer"><ArrowUpRight size={19}/> GitHub</a>}{links.linkedin && <a href={links.linkedin} target="_blank" rel="noreferrer"><ArrowUpRight size={19}/> LinkedIn</a>}</div></section>
      </main>
      <footer className="footer wrap"><span>© {new Date().getFullYear()} Tosif Murtaza</span><a href="#home">Back to top ↑</a></footer>
      <dialog ref={dialog} className="dialog" aria-labelledby="dialog-title" onClick={e=>{if(e.target===dialog.current) dialog.current.close()}}>{selected && <div className="dialog-inner"><button className="close" aria-label="Close project" onClick={()=>dialog.current.close()} autoFocus><X/></button><p className="eyebrow">PROJECT {String(selected.id).padStart(2,'0')} / {selected.category}</p><h2 id="dialog-title">{selected.name}<span>.</span></h2><p>{selected.description}</p><ProjectTechnology project={selected.name}/><h3>Project focus</h3><div className="features">{selected.features.split(' • ').map(f=><span key={f}>{f}</span>)}</div><a className="btn primary" href={`mailto:${email}?subject=${encodeURIComponent('Project inquiry: '+selected.name)}`}>Discuss this project <ArrowUpRight size={18}/></a></div>}</dialog>
    </>
  );
}
