import Tag from "./Tag";
import { cx } from "../lib/cx";
/** "● Label" tag + big title on the left, short intro on the right. */
interface Props {
  children?: React.ReactNode;
  id: string;
  kicker: string;
  title: string;
  intro?: string;
  dark?: boolean;
  className?: string;
}

export default function SectionHead({ id, kicker, title, intro, dark = false, className }: Props) {

  return (
    <>
<header className={cx(["grid gap-6 lg:grid-cols-12 lg:items-end", className])}>
  <div className="lg:col-span-7">
    <Tag text={kicker} dark={dark} />
    <h2 id={id} className="title-xl mt-5 max-w-[16ch]">{title}</h2>
  </div>
  {
    intro && (
      <p className={cx(["max-w-[22rem] lg:col-span-4 lg:col-start-9 lg:pb-2", dark ? "text-paper/75" : "text-body"])}>
        {intro}
      </p>
    )
  }
</header>
    </>
  );
}
