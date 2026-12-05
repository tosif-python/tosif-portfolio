import technology from './project-technologies.json';

export default function ProjectTechnology({ project, compact = false, overview = false }) {
  if (overview) return (
    <div className="tech-overview">
      <p className="profile-index">DEVELOPMENT TOOLKIT</p>
      <h3>Development tools &amp; platforms</h3>
      <p>Tools and platforms I use across software development, design, testing, automation and deployment. Separate from the suggested stacks for individual projects.</p>
      <div className="tech-tool-grid">{technology.portfolioTools.map(([group, tools]) => <div className="tech-tool-group" key={group}><h4>{group}</h4><div className="tech-tags">{tools.map(tool => <span key={tool}>{tool}</span>)}</div></div>)}</div>
    </div>
  );
  const tools = technology.projects[project];
  if (!tools || !tools.length) return null;
  return (
    <div className={`project-tech ${compact ? 'project-tech-compact' : 'project-tech-detail'}`}>
      <div className="tech-label">Suggested technology stack</div>
      {!compact && <p className="tech-disclaimer">Potential implementation options based on project functionality. Actual implementation technologies are not confirmed.</p>}
      <div className="tech-tags">{(compact ? tools.slice(0, 3) : tools).map(tool => <span key={tool}>{tool}</span>)}{compact && tools.length > 3 && <span className="tech-more">+{tools.length - 3}</span>}</div>
    </div>
  );
}