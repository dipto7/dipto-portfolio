import { cx } from "../lib/cx";
/** "● Label" pill tag used above section titles. */
interface Props {
  children?: React.ReactNode;
  text: string;
  dark?: boolean;
  className?: string;
}

export default function Tag({ text, dark = false, className }: Props) {

  return (
    <>
<p className={cx(["tag", dark ? "text-paper/80" : "text-ink", className])}>
  <span className={cx(["size-2 rounded-full", dark ? "bg-lime" : "bg-ink"])} aria-hidden="true"></span>
  {text}
</p>
    </>
  );
}
