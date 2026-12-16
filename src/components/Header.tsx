import Logo from "./Logo";
import PillButton from "./PillButton";
import Icon from "./Icon";
import { nav, site, whatsappLink, emailLink } from "../data/site";


export default function Header() {

  return (
    <>
<header className="on-dark sticky top-0 z-50 border-b border-paper/10 bg-ink/95 text-paper backdrop-blur-sm" data-header>
  <div className="wrap flex h-[4.5rem] items-center justify-between gap-6 lg:h-20">
    <Logo dark />

    <nav aria-label="Main" className="hidden lg:block">
      <ul className="flex items-center gap-8">
        {
          nav.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="text-[0.9375rem] font-medium transition-colors hover:text-lime">
                {item.label}
              </a>
            </li>
          ))
        }
      </ul>
    </nav>

    <div className="flex items-center gap-3">
      <PillButton href="#contact" variant="light" className="[.js_&]:max-lg:hidden">Let's talk</PillButton>
      <button
        type="button"
        className="hidden size-12 items-center justify-center rounded-full bg-lime text-ink [.js_&]:inline-flex lg:[.js_&]:hidden"
        aria-haspopup="dialog"
        aria-controls="mobile-menu"
        aria-label="Open menu"
        data-menu-open
      >
        <svg className="size-5" viewBox="0 0 20 20" aria-hidden="true">
          <path d="M3 7h14M3 13h9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"></path>
        </svg>
      </button>
    </div>
  </div>
</header>

<dialog id="mobile-menu" aria-label="Menu" className="on-dark m-0 h-dvh max-h-none w-full max-w-none bg-ink p-0 text-paper backdrop:bg-ink">
  <div className="wrap flex h-full flex-col">
    <div className="flex h-[4.5rem] shrink-0 items-center justify-between border-b border-paper/15">
      <Logo dark href="#top" data-menu-link />
      <button
        type="button"
        className="inline-flex size-12 items-center justify-center rounded-full bg-lime text-ink"
        aria-label="Close menu"
        data-menu-close
      >
        <svg className="size-5" viewBox="0 0 20 20" aria-hidden="true">
          <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"></path>
        </svg>
      </button>
    </div>

    <nav aria-label="Mobile" className="flex-1 overflow-y-auto py-8">
      <ol>
        {
          nav.map((item, i) => (
            <li key={item.href} className="border-b border-paper/10">
              <a href={item.href} className="group flex items-baseline justify-between py-3" data-menu-link>
                <span className="caps text-5xl leading-none transition-colors group-hover:text-lime sm:text-6xl">
                  {item.label}
                </span>
                <span className="text-sm text-mute-dark tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              </a>
            </li>
          ))
        }
      </ol>
    </nav>

    <div className="shrink-0 space-y-5 py-6">
      <PillButton href="#contact" variant="lime" size="lg" data-menu-link>Start a project</PillButton>
      <div className="flex flex-wrap gap-x-6 gap-y-2 text-[0.9375rem] text-paper/80">
        <a href={whatsappLink} className="link-arrow" rel="noopener" target="_blank">WhatsApp <Icon name="arrow-up-right" className="size-4" /></a>
        <a href={emailLink} className="link-arrow">{site.email}</a>
      </div>
    </div>
  </div>
</dialog>
    </>
  );
}
