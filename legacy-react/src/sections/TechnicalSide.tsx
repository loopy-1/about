export const TechnicalSide = () => {
  return (
    <section className="relative py-24 bg-[var(--bg)]">
      <div className="max-w-6xl">
        <h2 className="font-bold text-3xl sm:text-4xl mb-6 tracking-tighter">
          Technical Side
        </h2>
        
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <div className="text-[var(--silver)] text-sm mb-2">Programming</div>
          <div className="text-[var(--silver)] text-sm mb-2">Systems</div>
          <div className="text-[var(--silver)] text-sm mb-2">Development & Infrastructure</div>
          <div className="text-[var(--silver)] text-sm mb-2">Cybersecurity</div>
          
          <div className="group relative flex flex-col py-2 px-3 rounded border border-[var(--silver)]/10 text-[var(--silver)] text-xs transition-colors group-hover:text-[var(--white)]">
            <span className="font-medium">C </span>
            <span>Learning and practicing fundamentals</span>
          </div>
          <div className="group relative flex flex-col py-2 px-3 rounded border border-[var(--silver)]/10 text-[var(--silver)] text-xs transition-colors group-hover:text-[var(--white)]">
            <span className="font-medium">JavaScript </span>
            <span>Intermediate</span>
          </div>
          <div className="group relative flex flex-col py-2 px-3 rounded border border-[var(--silver)]/10 text-[var(--silver)] text-xs transition-colors group-hover:text-[var(--white)]">
            <span className="font-medium">Python </span>
            <span>Learning</span>
          </div>
          <div className="group relative flex flex-col py-2 px-3 rounded border border-[var(--silver)]/10 text-[var(--silver)] text-xs transition-colors group-hover:text-[var(--white)]">
            <span className="font-medium">Bash </span>
            <span>Exploring</span>
          </div>
          
          <div className="group relative flex flex-col py-2 px-3 rounded border border-[var(--silver)]/10 text-[var(--silver)] text-xs transition-colors group-hover:text-[var(--white)]">
            <span className="font-medium">Linux </span>
            <span>Beginner, actively learning</span>
          </div>
          <div className="group relative flex flex-col py-2 px-3 rounded border border-[var(--silver)]/10 text-[var(--silver)] text-xs transition-colors group-hover:text-[var(--white)]">
            <span className="font-medium">Networking </span>
            <span>Learning</span>
          </div>
          <div className="group relative flex flex-col py-2 px-3 rounded border border-[var(--silver)]/10 text-[var(--silver)] text-xs transition-colors group-hover:text-[var(--white)]">
            <span className="font-medium">Databases & SQL </span>
            <span>Learning</span>
          </div>
          <div className="group relative flex flex-col py-2 px-3 rounded border border-[var(--silver)]/10 text-[var(--silver)] text-xs transition-colors group-hover:text-[var(--white)]">
            <span className="font-medium">OS & Architecture </span>
            <span>Exploring</span>
          </div>
        </div>
      </div>
    </section>
  )
}