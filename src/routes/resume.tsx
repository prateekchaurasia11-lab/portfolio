import { createFileRoute } from '@tanstack/react-router'
import { allEducations, allJobs } from 'content-collections'
import { marked } from 'marked'
import { formatDateRange } from '@/lib/utils'

export const Route = createFileRoute('/resume')({ component: Resume })

const technicalSkills = [
  {
    label: 'Frontend',
    values: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'TanStack Start', 'Tailwind CSS', 'HTML5 / CSS3', 'Responsive Design'],
  },
  {
    label: 'Backend',
    values: ['Python', 'Node.js', 'Express.js', 'REST APIs', 'Next.js API Routes', 'Document Parsing', 'Streaming Responses', 'Scheduled Jobs'],
  },
  {
    label: 'Machine learning / Vision',
    values: ['PyTorch', 'TensorFlow / Keras', 'Streamlit', 'Transfer Learning', 'Image Classification', 'YOLO Object Detection', 'Model Evaluation'],
  },
  {
    label: 'AI / Search integrations',
    values: ['Groq Whisper', 'OpenRouter', 'Tavily', 'Academic Source Discovery', 'Text Similarity', 'Prompt Engineering'],
  },
  {
    label: 'Databases',
    values: ['SQL', 'PostgreSQL', 'SQLite', 'Supabase'],
  },
  {
    label: 'Deployment',
    values: ['Netlify', 'Render', 'Vercel', 'AWS EC2', 'Docker', 'DNS / SSL', 'Environment Configuration'],
  },
  {
    label: 'Tools',
    values: ['Git', 'GitHub', 'Vite', 'Python unittest', 'Playwright', 'API Testing'],
  },
]

const achievements = [
  {
    title: '2nd Place',
    detail: 'College-Level Hackathon, 2023. Recognized for innovative problem-solving and technical execution.',
  },
  {
    title: 'Top Performer',
    detail: 'Notion Referral Program, 2024. Recognized for digital outreach and referral performance.',
  },
]

function Resume() {
  return (
    <div className="inner-page">
      <header className="page-intro reveal">
        <span className="eyebrow">Resume / Prateek Chaurasiya</span>
        <h1 className="page-title">Full-stack developer by practice.<br /><em>AI product builder by focus.</em></h1>
        <p>
          Full stack developer and B.Tech Information Technology student with
          hands-on experience in React, TypeScript, Python, Node.js, REST APIs,
          PostgreSQL, and cloud deployment. Recent projects cover document
          similarity, website monitoring, ecommerce, and computer vision.
        </p>
      </header>

      <section className="detail-list">
        {allJobs.map((job) => (
          <article className="detail-card" key={job.jobTitle}>
            <div className="detail-meta">{formatDateRange(job.startDate, job.endDate)}</div>
            <div>
              <h2>{job.jobTitle}</h2>
              <p><strong>{job.company}</strong>{job.location ? ` - ${job.location}` : ''}</p>
              <p>{job.summary}</p>
              <div className="tag-row">
                {job.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
              </div>
              <div className="rich-text" dangerouslySetInnerHTML={{ __html: marked(job.content) }} />
            </div>
          </article>
        ))}
      </section>

      <section className="section" style={{ paddingInline: 0 }}>
        <span className="eyebrow">Technical skills</span>
        <div className="detail-list" style={{ marginTop: '30px' }}>
          {technicalSkills.map((skillGroup) => (
            <article className="detail-card" key={skillGroup.label}>
              <div className="detail-meta">{skillGroup.label}</div>
              <div className="tag-row" style={{ marginTop: 0 }}>
                {skillGroup.values.map((skill) => <span className="tag" key={skill}>{skill}</span>)}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section" style={{ paddingInline: 0 }}>
        <span className="eyebrow">Achievements</span>
        <div className="detail-list" style={{ marginTop: '30px' }}>
          {achievements.map((achievement) => (
            <article className="detail-card" key={achievement.title}>
              <div className="detail-meta">Recognition</div>
              <div>
                <h2>{achievement.title}</h2>
                <p>{achievement.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section" style={{ paddingInline: 0 }}>
        <span className="eyebrow">Education</span>
        <div className="detail-list" style={{ marginTop: '30px' }}>
          {allEducations.map((education) => (
            <article className="detail-card" key={education.school}>
              <div className="detail-meta">{education.startDate} - {education.endDate}</div>
              <div>
                <h2>{education.school}</h2>
                <p>{education.summary}</p>
                <div className="rich-text" dangerouslySetInnerHTML={{ __html: marked(education.content) }} />
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
