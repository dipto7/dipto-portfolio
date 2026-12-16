import Icon from "./Icon";
import { cx } from "../lib/cx";
/** Large round "Explore more" style link with an arrow. */
interface Props {
  children?: React.ReactNode;
  href: string;
  dark?: boolean;
  className?: string;
}

export default function CircleLink({ href, dark = false, className, children }: Props) {

  return (
    <>
<a
  href={href}
  className={cx([
    "group relative inline-flex size-32 items-center justify-center rounded-full border text-[0.8125rem] leading-tight font-bold tracking-[0.04em] uppercase transition-colors duration-500 md:size-36",
    dark ? "border-paper/25 text-paper hover:bg-lime hover:text-ink hover:border-lime" : "border-ink/15 text-ink hover:bg-ink hover:text-paper",
    className,
  ])}
>
  <span className="flex items-end gap-1.5 px-6 text-center">
    {children}
    <Icon name="arrow-up-right" className="mb-0.5 size-4 shrink-0 transition-transform duration-500 group-hover:rotate-45" />
  </span>
</a>
    </>
  );
}
