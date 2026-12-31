export const Hero = () => {
  return (
    <section className="relative min-h-screen bg-[var(--bg)] overflow-hidden min-h-screen">
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--charcoal)] via-[var(--burgundy)] to-[var(--charcoal)]"></div>
      
      <div className="relative z-10 flex flex-col items-center justify-center text-center min-h-screen pt-12">
        <h1 className="font-extrabold tracking-tighter text-[4.5rem] sm:text-[6rem] text-[var(--white)] mb-4 drop-shadow-2xl drop-shadow-10px 0 20px rgba(143, 35, 72, 0.3)">
          LO_OPY1
        </h1>
        <p className="text-[var(--silver)] text-lg mb-8">
          NOT A GLITCH, JUST LOOPY.
        </p>
        
        <p className="text-[var(--lavender)] text-base mb-12 max-w-2xl leading-relaxed">
          Welcome to my loop. I build, break, learn, and rebuild. Systems, code, Linux, and a little chaos. I don't need to fit the pattern. I have my own.
        </p>
        
        <div className="relative flex items-center gap-3">
          <ScrollButton />
        </div>
      </div>
      
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 animate-bloom">
        <svg className="w-32 h-32 opacity-80 text-[var(--rose)]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 3l5 5-1.4 1.4a2 2 0 0 1-2.8 0L12 12l-3.3 1.7a2 2 0 0 1-2.8-2.8L3 5l5-5ZM12 3v3h3v7l-3 3h7v3H5v-7h3V5h7V3H12Z"/>
        </svg>
      </div>
    </section>
  )
}