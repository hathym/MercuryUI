import * as React from 'react';

export type PreviewRenderer = () => React.ReactNode;
export type PreviewRegistry = Record<string, PreviewRenderer>;

export function PreviewIcon({ d, size = 16 }: { d: string; size?: number }) {
  return (
    <svg
      viewBox="0 0 20 20"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}

export const PREVIEW_ICONS = {
  home: <PreviewIcon d="M3.5 9.5L10 4l6.5 5.5v6.5a1 1 0 0 1-1 1H4.5a1 1 0 0 1-1-1V9.5z" />,
  inbox: <PreviewIcon d="M3.5 11.5l2-6.5h9l2 6.5v3.5a1.5 1.5 0 0 1-1.5 1.5H5a1.5 1.5 0 0 1-1.5-1.5v-3.5zm0 0H7l1.2 2h3.6l1.2-2h3.5" />,
  search: <PreviewIcon d="M9 14.5a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11zm4.2-1.3L16.5 16.5" />,
  folder: <PreviewIcon d="M3.5 6.5a1.5 1.5 0 0 1 1.5-1.5h3.5l1.5 2h5a1.5 1.5 0 0 1 1.5 1.5v6a1.5 1.5 0 0 1-1.5 1.5H5a1.5 1.5 0 0 1-1.5-1.5v-8z" />,
  sliders: <PreviewIcon d="M4 6h12M4 10h12M4 14h12M7.5 4.5v3M12.5 8.5v3M8.5 12.5v3" />,
  plus: <PreviewIcon d="M10 4.5v11M4.5 10h11" />,
  heart: <PreviewIcon d="M10 16.5L4 10.8a4 4 0 0 1 5.8-5.5l.2.3.2-.3a4 4 0 0 1 5.8 5.5L10 16.5z" />,
  star: <PreviewIcon d="M10 3l2.1 4.3 4.7.7-3.4 3.3.8 4.7L10 13.8 5.8 16l.8-4.7L3.2 8l4.7-.7L10 3z" />,
  share: <PreviewIcon d="M10 13V3.5m0 0L6.5 7M10 3.5L13.5 7M4.5 11.5v3.5a1.5 1.5 0 0 0 1.5 1.5h8a1.5 1.5 0 0 0 1.5-1.5v-3.5" />,
  edit: <PreviewIcon d="M13.5 3.5l3 3-9.5 9.5H4v-3l9.5-9.5z" />,
  bookmark: <PreviewIcon d="M6 3.5h8a1 1 0 0 1 1 1v12l-5-3-5 3v-12a1 1 0 0 1 1-1z" />,
  reply: <PreviewIcon d="M8.5 5L4 9.5 8.5 14M4.5 9.5H12a4 4 0 0 1 4 4V15" />,
  chart: <PreviewIcon d="M4 15.5V9.5M8.5 15.5V5.5M13 15.5V11M16.5 15.5V7.5" />,
  spark: <PreviewIcon d="M10 3l1.6 4.4L16 9l-4.4 1.6L10 15l-1.6-4.4L4 9l4.4-1.6L10 3z" />,
};

export function PreviewNote({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        fontSize: 12.5,
        color: 'var(--mx-color-text-muted)',
        fontFamily: 'var(--mx-font-mono)',
      }}
    >
      {children}
    </div>
  );
}
