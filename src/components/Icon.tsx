/** Simple line icons drawn for this site (24 × 24 grid, stroke = currentColor). */
export type IconName =
  | "pen"
  | "layout"
  | "code"
  | "cursor"
  | "megaphone"
  | "arrow-right"
  | "arrow-up-right"
  | "arrow-down"
  | "arrow-left"
  | "star"
  | "quote"
  | "search"
  | "compass"
  | "rocket"
  | "chart";

interface Props {
  name: IconName;
  className?: string;
  strokeWidth?: number;
}


const paths: Record<IconName, string> = {
  pen: '<path d="M4 20l4.5-1 10-10a2.1 2.1 0 0 0-3-3l-10 10L4 20z"/><path d="M13.5 7.5l3 3"/>',
  layout: '<rect x="3" y="4" width="18" height="16" rx="1.5"/><path d="M3 9h18M9 9v11"/>',
  code: '<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>',
  cursor: '<path d="M5 3l14 7-6 2-2 6L5 3z"/><path d="M13 13l5 5"/>',
  megaphone: '<path d="M3 10v4h3l7 4V6L6 10H3z"/><path d="M17 9a4 4 0 0 1 0 6M7 14l1 5h2.5"/>',
  "arrow-right": '<path d="M4 12h15M13 6l6 6-6 6"/>',
  "arrow-up-right": '<path d="M7 17L17 7M8 7h9v9"/>',
  "arrow-down": '<path d="M12 4v15M6 13l6 6 6-6"/>',
  "arrow-left": '<path d="M20 12H5M11 6l-6 6 6 6"/>',
  star: '<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8-4.3-4.1 5.9-.9L12 3.5z" fill="currentColor" stroke="none"/>',
  quote: '<path d="M4 18V12c0-3 1.5-5.5 5-6.5M14 18V12c0-3 1.5-5.5 5-6.5" stroke-width="3"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5 5-2z"/>',
  rocket: '<path d="M14 4c3.5 0 6 2.5 6 6-2 3-5 5.5-8 7l-5-5c1.5-3 4-6 7-8z"/><path d="M7 12l-3 1 2 2M12 17l-1 3-2-2"/><circle cx="15" cy="9" r="1.5"/>',
  chart: '<path d="M4 20V4M4 20h16"/><path d="M8 16v-4M12 16V8M16 16v-6"/>',
};

export default function Icon({ name, className = "size-6", strokeWidth = 1.6 }: Props) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: paths[name] }}
    />
  );
}
