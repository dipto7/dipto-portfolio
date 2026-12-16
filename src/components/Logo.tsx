import { site } from "../data/site";
import { cx } from "../lib/cx";
/** Wordmark logo: a small lime/ink mark plus the agency name. */
interface Props {
  children?: React.ReactNode;
  dark?: boolean;
  className?: string;
  href?: string;
  [key: string]: unknown;
}

export default function Logo({ dark = false, className, href = "#top", ...rest }: Props) {

  return (
    <>
<a href={href} className={cx(["inline-flex items-center gap-2.5", className])} aria-label={`${site.name}, home`} {...rest}>
  <svg className="size-8 shrink-0" viewBox="0 0 32 32" aria-hidden="true">
    <rect width="32" height="32" rx="8" fill={dark ? "#c8f31d" : "#121212"}></rect>
    <path d="M9 22L19 10h4L13 22z" fill={dark ? "#121212" : "#c8f31d"}></path>
  </svg>
  <span className="font-display text-[1.75rem] leading-none font-semibold tracking-[0.01em] uppercase">{site.name}</span>
</a>
    </>
  );
}
