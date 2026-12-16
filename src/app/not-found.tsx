import type { Metadata } from "next";
import Logo from "../components/Logo";
import PillButton from "../components/PillButton";
import { site } from "../data/site";
import { asset } from "../lib/paths";

export const metadata: Metadata = { title: `Page not found — ${site.name}` };

export default function NotFound() {
  return (
    <main id="main" className="on-dark flex min-h-dvh flex-col bg-ink text-paper">
      <div className="wrap flex flex-1 flex-col justify-between py-8">
        <Logo dark href={asset("")} />
        <div>
          <p className="kicker text-lime">Error 404</p>
          <h1 className="caps mt-4 text-[clamp(5rem,18vw,16rem)] leading-[0.82]">Page not<br />found</h1>
          <p className="mt-6 max-w-[28rem] text-paper/75">The link may be old or mistyped. Everything is on the home page.</p>
          <PillButton href={asset("")} variant="lime" size="lg" className="mt-8">Back to home</PillButton>
        </div>
        <p className="text-sm text-mute-dark">&copy; {new Date().getFullYear()} {site.name}</p>
      </div>
    </main>
  );
}
