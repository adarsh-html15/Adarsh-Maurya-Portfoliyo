import { services, stats } from '../data/portfolio.js';

export default function AboutSection() {
  return (
    <section className="mx-auto max-w-6xl border-t border-white/15 px-5 py-24 sm:px-8 sm:py-32" id="about">
      <p className="mb-8 font-mono text-xs tracking-widest text-lime">02 / A LITTLE ABOUT ME</p>
      <div className="grid gap-10 md:grid-cols-[1.4fr_0.6fr] md:items-end md:gap-20">
        <h2 className="text-4xl font-semibold leading-tight tracking-[-0.07em] sm:text-6xl">Turning technical<br />challenges into <em className="font-serif font-normal">solutions.</em></h2>
        <div className="space-y-4 text-sm leading-7 text-white/70 sm:text-base">
          <p>
            I build responsive web interfaces and backend APIs with React, Node.js, and Express.
            My core foundation includes Java, object-oriented programming, data structures, SQL,
            and database systems.
          </p>
          <p>
            During my internship, I worked in a four-member team to digitize inventory workflows.
            I also use Cursor IDE, Claude Code, and Antigravity in my development workflow.
          </p>
          <a href="#contact" className="inline-block border-b border-white/40 pb-1 pt-2 text-sm font-bold text-paper transition-colors hover:text-lime">More about me <span className="ml-1 text-lime">↗</span></a>
        </div>
      </div>
      <div className="mt-16 grid gap-12 border-t border-white/15 pt-10 lg:grid-cols-[1.4fr_0.6fr] lg:gap-20">
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3">
          {services.map((service, index) => (
            <div className="border-l-2 border-coral pl-3" key={service.line1}>
              <span className="font-mono text-[10px] text-lime">{String(index + 1).padStart(2, '0')}</span>
              <p className="mt-2 text-xs font-semibold leading-relaxed">{service.line1}<br />{service.line2}</p>
            </div>
          ))}
        </div>
        <div className="flex max-w-md justify-between gap-5">
          {stats.map(({ value, suffix, label }) => (
            <div key={label}>
              <strong className="text-3xl tracking-tight text-lime">{value}<span className="text-coral">{suffix}</span></strong>
              <p className="mt-1 text-[10px] leading-snug text-white/60">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
