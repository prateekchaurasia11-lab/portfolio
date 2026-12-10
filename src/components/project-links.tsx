import { ExternalLink, Github } from 'lucide-react'

type ProjectLinksProps = {
  github?: string
  githubPrivate?: boolean
  liveUrl?: string
  linkNote?: string
  compact?: boolean
}

export function ProjectLinks({ github, githubPrivate, liveUrl, linkNote, compact }: ProjectLinksProps) {
  if (!github && !liveUrl) return null

  return (
    <div className="project-links">
      <div className="project-link-actions">
        {liveUrl && (
          <a className="text-link" href={liveUrl} target="_blank" rel="noreferrer">
            Open project <ExternalLink size={16} aria-hidden="true" />
          </a>
        )}
        {github && (
          <a className="text-link" href={github} target="_blank" rel="noreferrer">
            <Github size={16} aria-hidden="true" /> GitHub{githubPrivate ? ' (private)' : ''}
          </a>
        )}
      </div>
      {linkNote && !compact && <p className="project-link-note">{linkNote}</p>}
    </div>
  )
}
