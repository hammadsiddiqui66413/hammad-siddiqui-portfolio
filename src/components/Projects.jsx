import { projects } from '../data/projects.js'
import ProjectCard from './ProjectCard.jsx'
import SectionHeader from './ui/SectionHeader.jsx'

export default function Projects() {
  const ordered = [...projects].sort((a, b) => Number(b.featured) - Number(a.featured))
  return (
    <section id="projects" aria-labelledby="projects-title" className="border-t border-line bg-ink-900/40 py-24 md:py-32">
      <div className="container-x">
        <SectionHeader
          id="projects-title"
          index="02"
          label="Selected projects"
          title={['Products I have', 'helped build.']}
          intro="Production platforms where I worked on the backend: features, APIs, integrations and the queries underneath them."
        />
        <div className="mt-20 space-y-28">
          {ordered.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
