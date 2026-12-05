import ProjectTechnology from './ProjectTechnology';
import profile from './professional-profile.json';

export default function ProfessionalProfile() {
  return <>
    <section id="skills" className="profile-section wrap">
      <p className="eyebrow"><span className="dot"/> 03 / TECHNICAL EXPERTISE</p>
      <div className="section-head"><h2>Tools I build with<span>.</span></h2><p>My technical toolkit across intelligent systems, digital platforms and enterprise software.</p></div>
      <div className="profile-grid">{profile.skills.map(([group, skills], i) => <article className="profile-card" key={group}><span className="profile-index">0{i+1} / STACK</span><h3>{group}</h3><div className="profile-tags">{skills.map(skill => <span key={skill}>{skill}</span>)}</div></article>)}</div>
    <ProjectTechnology overview/>
    </section>
    <section id="experience" className="profile-section wrap">
      <p className="eyebrow"><span className="dot"/> 04 / PROFESSIONAL JOURNEY</p>
      <div className="section-head"><h2>Experience &amp; education<span>.</span></h2><p>My professional background and academic foundation.</p></div>
      <div className="profile-timeline">{profile.experience.map((job, i) => <article className="profile-job" key={`${job.company}-${i}`}><span className="profile-period">{job.period}</span><div><h3>{job.role}</h3><p className="profile-company">{job.company}</p>{job.description && <ul className="profile-description profile-bullets">{job.description.split(/\r?\n/).filter(Boolean).map((line, n) => <li key={n}>{line}</li>)}</ul>}</div></article>)}<article className="profile-job"><span className="profile-period">{profile.education.period}</span><div><h3>{profile.education.degree}</h3><p className="profile-company">{profile.education.institution}</p><span className="profile-index">EDUCATION</span></div></article></div>
    </section>
    <section id="services" className="profile-section wrap">
      <p className="eyebrow"><span className="dot"/> 05 / WHAT I OFFER</p>
      <div className="section-head"><h2>Solutions for your business<span>.</span></h2><p>Software development services for digital products and business workflows.</p></div>
      <div className="profile-grid">{profile.services.map(([name, description], i) => <article className="profile-card profile-service" key={name}><span className="profile-index">0{i+1} / SERVICE</span><h3>{name}</h3><p>{description}</p></article>)}</div>
      <a className="btn primary profile-cta" href="#contact">Discuss your project <span aria-hidden="true">&#8599;</span></a>
    </section>
  </>;
}