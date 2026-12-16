import { cx } from "../lib/cx";
/** One labelled form field. */
interface Props {
  children?: React.ReactNode;
  name: string;
  label: string;
  type?: "text" | "email" | "select" | "textarea";
  options?: readonly string[];
  required?: boolean;
  autoComplete?: string;
  className?: string;
}

export default function Field({ name, label, type = "text", options = [], required = false, autoComplete, className }: Props) {
const id = `field-${name}`;
const control =
  "mt-2 block w-full rounded-none border-0 border-b border-ink/40 bg-transparent px-0 py-3 text-lg text-ink transition-colors focus:border-ink focus:outline-none focus:ring-0";
  return (
    <>
<div className={className}>
  <label htmlFor={id} className="kicker text-ink">
    {label}{required ? <span aria-hidden="true"> *</span> : <span className="font-normal tracking-normal normal-case text-body"> (optional)</span>}
  </label>
  {
    type === "select" ? (
      <div className="relative">
        <select defaultValue="" id={id} name={name} required={required} className={cx([control, "appearance-none pr-8"])}>
          <option value="">Choose one</option>
          {options.map((o) => (
            <option key={o} value={o}>{o}</option>
          ))}
        </select>
        <svg className="pointer-events-none absolute top-1/2 right-1 size-4 -translate-y-1/4" viewBox="0 0 16 16" aria-hidden="true">
          <path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      </div>
    ) : type === "textarea" ? (
      <textarea id={id} name={name} rows={4} required={required} className={cx([control, "resize-y"])} />
    ) : (
      <input id={id} name={name} type={type} required={required} autoComplete={autoComplete} className={control} />
    )
  }
</div>
    </>
  );
}
