import { clients, clientsLabel } from "../data/clients";


export default function Clients() {

  return (
    <>
<section aria-label={clientsLabel} className="overflow-hidden bg-lime text-ink">
  <div className="flex items-stretch">
    {/* geometric block */}
    <div className="hidden shrink-0 grid-cols-3 md:grid" aria-hidden="true">
      <span className="size-20 rounded-tl-full bg-ink lg:size-24"></span>
      <span className="size-20 rounded-br-full bg-ink/15 lg:size-24"></span>
      <span className="size-20 bg-paper lg:size-24"></span>
      <span className="size-20 rounded-bl-full bg-ink/15 lg:size-24"></span>
      <span className="size-20 rounded-tr-full bg-ink lg:size-24"></span>
      <span className="size-20 rounded-tl-full bg-ink/15 lg:size-24"></span>
    </div>

    <div className="flex min-w-0 flex-1 flex-col justify-center py-8 md:py-0">
      <p className="kicker wrap mb-4 md:hidden">{clientsLabel}</p>
      <div className="marquee-wrap relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-lime to-transparent" aria-hidden="true"></div>
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-lime to-transparent" aria-hidden="true"></div>
        <div className="marquee">
          {
            [0, 1].map((copy) => (
              <ul key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1 ? "true" : undefined}>
                {clients.map((c) => (
                  <li key={c} className="flex h-16 w-48 shrink-0 items-center justify-center px-6 md:h-20 md:w-56">
                    <span className="caps flex items-center gap-2 text-2xl leading-none font-medium tracking-[0.06em] whitespace-nowrap text-ink/70">
                      <span className="size-5 rotate-45 border-2 border-current" aria-hidden="true" />
                      {c}
                    </span>
                  </li>
                ))}
              </ul>
            ))
          }
        </div>
      </div>
    </div>
  </div>
</section>
    </>
  );
}
