import { createFileRoute } from '@tanstack/react-router'
import { allProjects } from 'content-collections'
import { ProjectCard } from '@/components/project-card'

export const Route = createFileRoute('/projects')({ component: Projects })
const projects = [...allProjects].sort((a, b) => a.order - b.order)

function Projects() {
  return (
    <div className="inner-page">
      <header className="page-intro reveal">
        <h1 className="page-title">Recent work.<br /><em>Built to be useful.</em></h1>
        <p>Explore my projects, watch the available previews, and open the public demos and repositories. EcoSort AI includes a video preview and development progress; deployment is still ahead. Updated December 2026.</p>
      </header>
      <div className="project-grid">
        {projects.map(project => <ProjectCard project={project} showDetails key={project.title} />)}
      </div>
    </div>
  )
}
