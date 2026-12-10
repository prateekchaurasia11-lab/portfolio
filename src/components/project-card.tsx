import type { Project } from 'content-collections'
import { marked } from 'marked'
import { ProjectMedia } from './project-media'
import { ProjectLinks } from './project-links'

export function ProjectCard({ project, showDetails = false }: { project: Project; showDetails?: boolean }) {
  const id = project.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '')
  return (
    <article className="project-card" id={id}>
      <ProjectMedia {...project} />
      <div className="project-card-body">
        <span className="project-status">{project.status}</span>
        <h3>{project.title}</h3>
        <p className="project-description">{project.description}</p>
        <div className="project-tags">
          {project.tags.slice(0, 3).map(tag => <span key={tag}>{tag}</span>)}
        </div>
        <ProjectLinks {...project} compact />
      </div>
      {project.privateDetails ? <p className="project-private-note">Details and demo kept private</p> : showDetails ? (
        <details className="project-card-details">
          <summary>Project details</summary>
          <div className="project-expanded">
            {project.linkNote && <p className="project-link-note">{project.linkNote}</p>}
            {project.progress.length > 0 && <ul className="project-progress">
              {project.progress.map(item => <li key={item}>{item}</li>)}
            </ul>}
            <div className="rich-text" dangerouslySetInnerHTML={{ __html: marked(project.content) }} />
          </div>
        </details>
      ) : <a className="project-card-more" href={`/projects#${id}`}>Project details →</a>}
    </article>
  )
}
