import { useEffect, useRef, useState } from 'react'
import { Code2, LockKeyhole, Pause, Play, Volume2, VolumeX } from 'lucide-react'

type Props = { title: string; video?: string; poster?: string; privateDetails?: boolean }

export function ProjectMedia({ title, video, poster, privateDetails }: Props) {
  const ref = useRef<HTMLVideoElement>(null)
  const userPaused = useRef(false)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(true)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    userPaused.current = motion.matches
    let visible = false
    const sync = () => {
      if (visible && !document.hidden && !userPaused.current) {
        void element.play().catch(() => setPlaying(false))
      } else {
        element.pause()
        element.muted = true
        setMuted(true)
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= 0.25
      sync()
    }, { threshold: [0, 0.25] })
    const reduce = () => { userPaused.current = motion.matches; sync() }
    observer.observe(element)
    document.addEventListener('visibilitychange', sync)
    motion.addEventListener('change', reduce)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', sync)
      motion.removeEventListener('change', reduce)
      element.pause()
    }
  }, [video])

  return (
    <div className="project-media" data-playing={playing} data-muted={muted}>
      {video && !failed ? <>
        <video ref={ref} src={video} poster={poster} muted={muted} loop playsInline
          preload="metadata" aria-label={`${title} project explainer`}
          onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
          onError={() => setFailed(true)} />
        <div className="project-media-controls">
          <button type="button" aria-label={`${playing ? 'Pause' : 'Play'} ${title} preview`}
            onClick={() => {
              const element = ref.current
              if (!element) return
              userPaused.current = !element.paused
              if (element.paused) void element.play().catch(() => setPlaying(false))
              else element.pause()
            }}>
            {playing ? <Pause size={18} /> : <Play size={18} />}
          </button>
          <button type="button" aria-pressed={!muted}
            aria-label={muted ? `Enable sound for ${title}` : `Mute ${title}`}
            onClick={() => {
              const element = ref.current
              if (!element) return
              element.muted = !element.muted
              setMuted(element.muted)
            }}>
            {muted ? <VolumeX size={19} /> : <Volume2 size={19} />}
          </button>
        </div>
      </> : <div className="project-media-placeholder">
        {privateDetails ? <LockKeyhole size={28} aria-hidden="true" /> : <Code2 size={28} aria-hidden="true" />}
        <span>{privateDetails ? 'Private preview' : failed ? 'Video unavailable' : 'Explore the project below'}</span>
      </div>}
    </div>
  )
}
