export const TheLoop = () => {
  return (
    <section className="relative py-24 bg-[var(--burgundy)] overflow-hidden">
      <div className="absolute inset-0">
        <svg className="absolute top-0 -left-1/4 w-96 h-96 opacity-20" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="45" fill="none" stroke="var(--silver)" stroke-width="1" />
        </svg>
        <svg className="absolute bottom-10 right-1/4 w-64 h-64 opacity-10" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="35" fill="none" stroke="var(--lavender)" stroke-width="1" />
        </svg>
      </div>
      
      <div className="relative z-10 max-w-4xl px-4 text-center">
        <h2 className="font-bold text-3xl sm:text-4xl mb-6 tracking-tighter">
          The Loop
        </h2>
        <p className="text-[var(--silver)] text-lg leading-relaxed mb-8">
          Some call it repetition. I call it evolution.
        </p>
        <blockquote className="border-l-4 border-[var(--rose)] pl-6 text-[var(--lavender)] italic mb-8">
          <p>
            Every mistake becomes information.
            Every experiment becomes experience.
            Every ending becomes another beginning.
          </p>
        </blockquote>
        <p className="text-[var(--silver)] text-base">
          The loop continues — because I decide when it does.
        </p>
      </div>
    </section>
  )
}