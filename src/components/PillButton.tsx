import Icon from "./Icon";
import { cx } from "../lib/cx";
/**
 * Pill button with a separate round arrow — the signature button of this design.
 * variant: "dark" (ink), "light" (white, for dark backgrounds), "lime", "outline"
 */

interface Props {
  children?: React.ReactNode;
  href: string;
  variant?: "dark" | "light" | "lime" | "outline";
  size?: "md" | "lg";
  className?: string;
  [key: string]: unknown;
}

export default function PillButton({ href, variant = "dark", size = "md", className, children, ...rest }: Props) {

const look = {
  dark: "bg-ink text-paper border-ink",
  light: "bg-paper text-ink border-paper",
  lime: "bg-lime text-ink border-lime",
  outline: "bg-transparent text-ink border-ink/25 group-hover:border-ink",
}[variant];
const pad = size === "lg" ? "h-14 px-8 text-[0.875rem]" : "h-12 px-6 text-[0.8125rem]";
const dot = size === "lg" ? "size-14" : "size-12";
  return (
    <>
<a href={href} className={cx(["group inline-flex items-center", className])} {...rest}>
  <span className={cx(["inline-flex items-center rounded-full border font-bold tracking-[0.04em] uppercase", look, pad])}>
    {children}
  </span>
  <span
    className={cx([
      "-ml-px inline-flex shrink-0 items-center justify-center rounded-full border transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:rotate-45 motion-reduce:transition-none",
      look,
      dot,
    ])}
    aria-hidden="true"
  >
    <Icon name="arrow-up-right" className="size-5" />
  </span>
</a>
    </>
  );
}
