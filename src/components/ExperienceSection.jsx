import { credentials, skillGroups } from '../data/portfolio.js';

function CredentialCard({ credential }) {
  return (
    <article className="grid gap-4 border-t border-white/15 py-7 sm:grid-cols-[1fr_1.45fr] sm:gap-8">
      <p className="h-fit w-fit border-l-[3px] border-lime bg-lime/10 px-3 py-2 font-mono text-[11px] tracking-widest text-lime">{credential.label}</p>
      <div>
        <h3 className="mb-1 text-xl font-semibold tracking-tight">{credential.title}</h3>
        <p className="text-sm text-white/65">{credential.organization}</p>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-white/65">{credential.detail}</p>
      </div>
    </article>
  );
}

export default function ExperienceSection() {
  return (
    <section className="mx-auto max-w-6xl border-t border-white/15 px-5 py-24 sm:px-8 sm:py-32" id="experience">
      <div className="mb-12 grid gap-5 md:mb-14 md:grid-cols-[1fr_1.45fr]">
        <p className="font-mono text-xs tracking-widest text-lime">03 / EXPERIENCE &amp; EDUCATION</p>
        <h2 className="text-4xl font-semibold leading-tight tracking-[-0.07em] sm:text-6xl">Always learning.<br /><em className="font-serif font-normal">Always building.</em></h2>
      </div>
      <div className="credential-list">
        {credentials.map((credential) => (
          <CredentialCard credential={credential} key={credential.label} />
        ))}
      </div>
      <div className="mt-16 rounded-3xl border border-cyan-300/15 bg-[#101016] p-6 shadow-[0_28px_90px_rgba(0,0,0,0.35)] backdrop-blur sm:p-8">
        <p className="mb-6 font-mono text-xs tracking-widest text-lime">CORE TOOLKIT</p>
        <div className="grid gap-6 sm:grid-cols-2">
          {skillGroups.map(({ category, skills: groupSkills }) => (
            <div key={category}>
              <h3 className="mb-3 text-sm font-semibold text-white/70">{category}</h3>
              <div className="flex flex-wrap gap-2">
                {groupSkills.map((skill) => (
                  <span className="rounded-full border border-lime/15 bg-white/[0.06] px-3 py-2 font-mono text-[11px] text-paper transition-colors hover:border-lime/45 hover:bg-lime/15" key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
