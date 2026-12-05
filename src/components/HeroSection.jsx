import { techHighlights } from '../data/portfolio.js';
import profileImage from '../../Profile.png';

export default function HeroSection() {
  return (
    <>
      <section className="mx-auto grid min-h-[calc(100svh-5rem)] max-w-6xl items-center gap-10 px-5 py-16 sm:px-8 md:grid-cols-2 md:py-20">
        <div>
          <p className="mb-7 flex items-center gap-3 font-mono text-xs tracking-[0.16em] text-lime"><span className="h-2 w-2 rounded-full bg-lime shadow-[0_0_0_5px_rgba(215,255,55,0.12)]" />HELLO, I'M ADARSH</p>
          <h1 className="text-6xl font-bold leading-[0.95] tracking-[-0.075em] sm:text-7xl lg:text-[6.5rem]">Full-Stack<br /><span className="text-lime">Developer.</span></h1>
          <p className="my-8 max-w-lg text-base leading-7 text-white/70 sm:text-lg">
            Final-year B.Tech CSE student and developer with strong Java and OOP fundamentals,
            comfortable with DSA, SQL, Git, and full-stack web development.
          </p>
          <div className="flex flex-wrap items-center gap-7">
            <a className="rounded-full bg-lime px-5 py-3.5 text-sm font-bold text-ink transition-transform hover:-translate-y-0.5 hover:bg-[#efff9d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime" href="#contact">Get a project? <b className="ml-2 text-base">↗</b></a>
            <a className="border-b border-white/40 pb-1 text-sm font-bold text-paper transition-colors hover:text-lime" href="#work">My work <span className="ml-1 text-lime">↓</span></a>
          </div>
        </div>
        <div className="relative mx-auto h-[420px] w-full max-w-[450px] sm:h-[520px]" aria-label="Portrait of Adarsh Maurya">
          <div className="absolute left-[8%] top-[8%] aspect-square w-[82%] rounded-full bg-gradient-to-br from-coral to-violet" />
          <div className="absolute left-[5%] top-[3%] aspect-square w-[82%] rounded-full border-2 border-lime" />
          <img className="absolute bottom-0 left-[13%] h-[95%] w-[74%] rounded-t-[50%] border border-white/30 object-cover object-[center_27%] saturate-90 contrast-105 transition-transform duration-500 hover:-translate-y-2" src={profileImage} alt="Adarsh Maurya" />
          <div className="absolute bottom-4 right-1 flex h-20 w-20 rotate-6 flex-col items-center justify-center bg-lime text-ink">
            <span className="font-mono text-[9px]">FULL-STACK</span><strong className="text-2xl leading-none">DEV</strong>
          </div>
          <p className="absolute bottom-5 left-1 font-mono text-[10px] leading-relaxed tracking-widest text-paper">BASED IN<br />NOIDA, INDIA</p>
        </div>
      </section>

      <div className="border-y border-white/15 bg-[#13171c]" aria-label="Skills">
        <div className="mx-auto flex max-w-6xl flex-wrap px-5 sm:px-8">
          {techHighlights.map((skill) => (
            <span className="flex-1 border-r border-white/10 px-4 py-4 font-mono text-[11px] tracking-widest text-white/70 first:border-l sm:px-6" key={skill}>{skill}</span>
          ))}
        </div>
      </div>
    </>
  );
}
