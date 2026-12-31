export const Projects = () => {
  return (
    <section className="relative py-24 bg-[var(--bg)]">
      <div className="max-w-6xl">
        <h2 className="font-bold text-3xl sm:text-4xl mb-6 tracking-tighter">
          Projects & Experiments
        </h2>
        
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          <ProjectCard>
            <h3>LO_OPY1 — Private Communication Platform</h3>
            <p>A personal concept for a private messaging and file-sharing platform. Exploring secure architecture, backend development, databases, and self-hosting.</p>
            <span className="text-[var(--rose)] text-xs uppercase tracking-wider">concept</span>
          </ProjectCard>
          <ProjectCard>
            <h3>Linux System Monitor</h3>
            <p>A planned system-monitoring project focused on understanding Linux processes, memory, CPU, and system information.</p>
            <span className="text-[var(--rose)] text-xs uppercase tracking-wider">planned</span>
          </ProjectCard>
          <ProjectCard>
            <h3>Minecraft Server Engineering</h3>
            <p>Exploring Minecraft server configuration, administration, optimization, and plugin development.</p>
            <span className="text-[var(--rose)] text-xs uppercase tracking-wider">exploring</span>
          </ProjectCard>
          <ProjectCard>
            <h3>AI Coding Infrastructure</h3>
            <p>Experimenting with the idea of running local AI coding models on a dedicated desktop server and connecting to it from a laptop.</p>
            <span className="text-[var(--rose)] text-xs uppercase tracking-wider">experimenting</span>
          </ProjectCard>
        </div>
      </div>
    </section>
  )
}

const ProjectCard = ({
  title,
  description,
  status,
}: {
  title: string
  description: string
  status: string
}) => {
  return (
    <div className="group relative rounded border border-[var(--silver)]/10 p-6 hover:border-[var(--rose)]/50 transition-colors">
      <h3 className="font-medium mb-2">{title}</h3>
      <p className="text-[var(--silver)] text-sm line-clamp-2">{description}</p>
      <span className="text-[var(--rose)] text-xs uppercase tracking-wider">{status}</span>
    </div>
  )
}