const email = 'mauryadarsh15@gmail.com';

function ContactForm() {
  return (
    <form className="grid gap-5 pt-2" action={`mailto:${email}`} method="post" encType="text/plain">
      <label className="font-mono text-[10px] tracking-widest text-white/60">
        Name
        <input className="mt-2 block w-full resize-y border-0 border-b border-white/25 bg-transparent py-2 font-display text-sm text-paper outline-none transition-colors placeholder:text-white/35 focus:border-lime focus:ring-0" name="name" type="text" placeholder="Your name" required />
      </label>
      <label className="font-mono text-[10px] tracking-widest text-white/60">
        Email
        <input className="mt-2 block w-full border-0 border-b border-white/25 bg-transparent py-2 font-display text-sm text-paper outline-none transition-colors placeholder:text-white/35 focus:border-lime focus:ring-0" name="email" type="email" placeholder="your@email.com" required />
      </label>
      <label className="font-mono text-[10px] tracking-widest text-white/60">
        Message
        <textarea className="mt-2 block w-full resize-y border-0 border-b border-white/25 bg-transparent py-2 font-display text-sm text-paper outline-none transition-colors placeholder:text-white/35 focus:border-lime focus:ring-0" name="message" rows="3" placeholder="Tell me about your project" required />
      </label>
      <button className="mt-1 w-fit rounded-full bg-lime px-5 py-3.5 text-sm font-bold text-ink transition-transform hover:-translate-y-0.5 hover:bg-[#efff9d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime" type="submit">Send message <b className="ml-2 text-base">↗</b></button>
    </form>
  );
}

function SiteFooter() {
  return (
    <footer className="mx-auto mt-16 flex max-w-6xl flex-col gap-5 border-t border-white/15 pt-8 font-mono text-[10px] tracking-widest text-white/60 sm:mt-24 sm:flex-row sm:items-center sm:justify-between">
      <p>© 2026 ADARSH MAURYA · NOIDA, UP</p>
      <div className="flex flex-wrap gap-x-5 gap-y-3">
        <a className="transition-colors hover:text-lime" href="tel:+918808052111">+91 8808052111</a>
        <a className="transition-colors hover:text-lime" href="https://linkedin.com/in/adarsh-maurya-317932241" target="_blank" rel="noreferrer">LinkedIn</a>
        <a className="transition-colors hover:text-lime" href="https://github.com/adarsh-html15" target="_blank" rel="noreferrer">GitHub</a>
      </div>
    </footer>
  );
}

export default function ContactSection() {
  return (
    <section className="bg-[#141414] px-5 py-20 sm:px-8 sm:py-28" id="contact">
      <div className="mx-auto max-w-6xl">
        <p className="mb-8 font-mono text-xs tracking-widest text-lime">04 / GET IN TOUCH</p>
        <div className="grid gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <h2 className="text-5xl font-semibold leading-none tracking-[-0.07em] sm:text-7xl">Have a project?<br /><em className="font-serif font-normal text-lime">Let's talk.</em></h2>
            <a className="mt-10 inline-block break-all border-b-2 border-lime pb-1 text-2xl font-bold tracking-tight text-paper transition-colors hover:text-lime sm:text-3xl" href={`mailto:${email}`}>
              {email} <span className="text-lime">↗</span>
            </a>
          </div>
          <ContactForm />
        </div>
        <SiteFooter />
      </div>
    </section>
  );
}
