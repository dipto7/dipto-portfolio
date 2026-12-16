import Logo from "./Logo";
import { site, nav, emailLink, whatsappLink } from "../data/site";
import { footer } from "../data/content";
import { services } from "../data/services";

const year = new Date().getFullYear();

export default function Footer() {

  return (
    <>
<footer className="on-dark overflow-hidden bg-ink text-paper">
  {/* big "Let's talk" */}
  <div className="wrap pt-20 text-center md:pt-28">
    <p className="caps flex items-center justify-center gap-3 text-3xl leading-none">
      <span className="inline-block size-3 rounded-full bg-lime" aria-hidden="true"></span>
      {footer.hello}
    </p>
    <a href="#contact" className="group mt-6 block" data-footer-big>
      <span className="caps block text-[clamp(4.5rem,16vw,15rem)] leading-[0.82] transition-colors duration-500 group-hover:text-lime">
        {footer.big.map((line) => <span key={line} className="block">{line}</span>)}
      </span>
    </a>
  </div>

  {/* columns */}
  <div className="wrap mt-20 grid gap-10 border-t border-paper/15 pt-14 pb-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-6">
    <div className="lg:col-span-4">
      <Logo dark />
      <p className="mt-5 max-w-[20rem] text-[0.9375rem] text-paper/70">{site.description}</p>
    </div>
    <div className="lg:col-span-3">
      <h2 className="text-xl">Services</h2>
      <ul className="mt-4 space-y-2 text-[0.9375rem] text-paper/75">
        {services.map((s) => <li key={s.title}><a href="#services" className="transition-colors hover:text-lime">{s.title}</a></li>)}
      </ul>
    </div>
    <div className="lg:col-span-2">
      <h2 className="text-xl">Explore</h2>
      <ul className="mt-4 space-y-2 text-[0.9375rem] text-paper/75">
        {nav.map((item) => <li key={item.href}><a href={item.href} className="transition-colors hover:text-lime">{item.label}</a></li>)}
      </ul>
    </div>
    <div className="lg:col-span-3">
      <h2 className="text-xl">Contact</h2>
      <ul className="mt-4 space-y-2 text-[0.9375rem] text-paper/75">
        <li><a href={emailLink} className="break-all transition-colors hover:text-lime">{site.email}</a></li>
        <li><a href={whatsappLink} target="_blank" rel="noopener" className="transition-colors hover:text-lime">WhatsApp<span className="sr-only"> (opens in a new tab)</span></a></li>
        <li>{site.city}, {site.country}</li>
      </ul>
      <ul className="mt-6 flex flex-wrap gap-2" aria-label="Social links">
        {
          site.social.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noopener me" className="inline-flex h-9 items-center rounded-full border border-paper/20 px-4 text-sm transition-colors hover:border-lime hover:bg-lime hover:text-ink">
                {s.label}
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          ))
        }
      </ul>
    </div>
  </div>

  <div className="wrap flex flex-col gap-3 border-t border-paper/15 py-6 text-sm text-mute-dark sm:flex-row sm:justify-between">
    <p>&copy; {year} {site.name}. All rights reserved.</p>
    <a href="#top" className="transition-colors hover:text-lime">Back to top ↑</a>
  </div>
</footer>
    </>
  );
}
