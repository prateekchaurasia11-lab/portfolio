import { createFileRoute } from '@tanstack/react-router'
import { allProjects } from 'content-collections'
import { marked } from 'marked'
import { ProjectLinks } from '@/components/project-links'

export const Route = createFileRoute('/projects')({ component: Projects })

const projects = [...allProjects].sort((a, b) => a.order - b.order)

function Projects() {
  return (
    <div className="inner-page">
      <header className="page-intro reveal">
        <h1 className="page-title">Recent work.<br /><em>Progress you can follow.</em></h1>
        <p>
          Projects, current capabilities, and the next steps in my work. Open the
          available demos and repositories below; EcoSort AI is a progress-only
          entry while development continues. Updated December 2026.
        </p>
      </header>

      <div className="detail-list">
        {projects.map((project) => (
          <article className="detail-card" key={project.title}>
            <div className="detail-meta">{project.status}</div>
            <div>
              <h2>{project.title}</h2>
              <p>{project.description}</p>
              <div className="tag-row">
                {project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
              </div>
              {project.progress.length > 0 && (
                <ul className="project-progress" aria-label={`${project.title} progress`}>
                  {project.progress.map((item) => <li key={item}>{item}</li>)}
                </ul>
              )}
              <div
                className="rich-text"
                dangerouslySetInnerHTML={{ __html: marked(project.content) }}
              />
              <ProjectLinks {...project} />
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
