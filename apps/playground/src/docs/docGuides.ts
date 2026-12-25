export type DocGuideSlug =
  | 'getting-started'
  | 'theming-and-expression'
  | 'motion-and-sound'
  | 'accessibility';

export interface DocGuideMeta {
  slug: DocGuideSlug;
  title: string;
  summary: string;
}

export const DOC_GUIDES: ReadonlyArray<DocGuideMeta> = [
  {
    slug: 'getting-started',
    title: 'Getting Started',
    summary: 'Install @mercuryui/ui, import tokens.css with CSS layers, and wire up root providers.',
  },
  {
    slug: 'theming-and-expression',
    title: 'Theming & Expression',
    summary: 'Configure light/dark polarity, 10 color-block materials, accents, density, and 3 expression levels.',
  },
  {
    slug: 'motion-and-sound',
    title: 'Motion & Sound',
    summary: 'Work with MotionProvider, analytical springs, tactile hooks, reduced motion, and opt-in audio cues.',
  },
  {
    slug: 'accessibility',
    title: 'Accessibility',
    summary: 'Keyboard navigation, Base UI primitives, focus trapping, touch targets, and WCAG AA+ contrast.',
  },
];
