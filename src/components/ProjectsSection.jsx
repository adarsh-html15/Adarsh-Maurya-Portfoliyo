import { projects } from '../data/portfolio.js';

function ProjectArtwork({ project }) {
  if (project.visual === 'system') {
    return (
      <div className={`relative flex min-h-[300px] items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#191c3b] to-[#272054] p-7 transition-colors group-hover:border-lime sm:min-h-[410px] ${project.wide ? '' : 'sm:min-h-[330px]'}`}>
        <span className="absolute left-7 top-7 font-mono text-sm text-lime">{project.number}</span>
        <span className="text-[clamp(5rem,17vw,12rem)] font-extrabold tracking-[-0.1em] text-white/90">{project.visualLabel}</span>
        <span className="absolute bottom-7 right-7 font-mono text-[10px] tracking-widest text-white/60">{project.visualNote}</span>
      </div>
    );
  }

  if (project.visual === 'webapp') {
    return (
      <div className="relative min-h-[300px] overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#173f38] to-[#182b29] p-7 transition-colors group-hover:border-lime sm:min-h-[330px]">
        <div className="flex gap-1.5"><i className="h-2 w-2 rounded-full bg-coral" /><i className="h-2 w-2 rounded-full bg-amber-300" /><i className="h-2 w-2 rounded-full bg-lime" /></div>
        <div className="mt-10 grid grid-cols-[0.7fr_1.3fr] gap-3">
          <div className="h-36 bg-white/10" /><div className="h-36 bg-[#31584d]" />
        </div>
        <strong className="absolute bottom-7 right-7 text-right text-2xl font-semibold leading-tight tracking-tight">Responsive<br />web apps</strong>
      </div>
    );
  }

  return (
    <div className="relative min-h-[300px] overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#2a1e4a] to-[#171b39] p-7 pt-16 transition-colors group-hover:border-lime sm:min-h-[330px]">
      <div className="font-mono text-lg"><span className="text-lime">$</span> build --portfolio</div>
      <div className="mt-7 h-px w-full bg-white/20" />
      <span className="mt-5 inline-block rounded bg-lime/10 px-3 py-1.5 font-mono text-sm text-lime">Done.</span>
    </div>
  );
}

function ProjectCard({ project }) {
  return (
    <a href="#contact" className={`group block text-paper transition-transform duration-300 hover:-translate-y-1 ${project.wide ? 'md:col-span-2' : ''}`}>
      <ProjectArtwork project={project} />
      <div className="flex justify-between gap-4 pt-5">
        <div>
          <p className="font-mono text-[10px] text-lime">{project.number}</p>
          <h3 className="my-1 text-lg font-semibold tracking-tight sm:text-xl">{project.title} <span className="text-lime">↗</span></h3>
          <p className="text-xs text-muted">{project.technologies}</p>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-white/65">{project.summary}</p>
        </div>
        <span className="h-fit rounded-full border border-white/15 px-2 py-1 font-mono text-[10px]">{project.year}</span>
      </div>
    </a>
  );
}

export default function ProjectsSection() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32" id="work">
      <div className="mb-12 grid gap-5 md:mb-14 md:grid-cols-[1fr_1.4fr_1fr] md:items-end">
        <p className="font-mono text-xs tracking-widest text-lime">01 / SELECTED WORK</p>
        <h2 className="text-5xl font-semibold leading-none tracking-[-0.07em] sm:text-6xl">Things I've <em className="font-serif font-normal">built.</em></h2>
        <p className="max-w-xs leading-relaxed text-white/65 md:pl-5">Practical, responsive applications engineered for real-world use.</p>
      </div>
      <div className="grid gap-x-6 gap-y-12 md:grid-cols-2">
        {projects.map((project) => <ProjectCard project={project} key={project.number} />)}
      </div>
    </section>
  );
}
