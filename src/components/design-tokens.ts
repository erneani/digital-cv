export const tokenGroups = [
  {
    title: 'Color',
    description:
      'Use the accent for links, focus and the notebook margin. Keep body copy in ink; use muted ink for dates and supporting text.',
    tokens: [
      ['--cv-bg', 'Page and control backgrounds', 'paper'],
      ['--cv-ink', 'Primary text', 'ink'],
      ['--cv-ink-muted', 'Secondary information', 'muted'],
      ['--cv-rule', 'Decorative dividers', 'rule'],
      ['--cv-control-rule', 'Interactive control edges', 'control'],
      ['--cv-accent', 'Links, active marks and focus', 'accent'],
      ['--cv-control-fill', 'Tinted background for both preference controls', 'control-fill'],
    ],
  },
  {
    title: 'Typography',
    description:
      'Use Space Grotesk for headings and paragraphs. Use Inter for small text such as dates, controls, and contact details.',
    tokens: [
      ['--cv-font-body', 'Body copy'],
      ['--cv-font-display', 'Name and section titles'],
      ['--cv-font-small', 'Small text and controls'],
      ['--cv-size-hero', 'Responsive name'],
      ['--cv-size-heading', 'Responsive section heading'],
      ['--cv-size-role', 'Profile role and introduction'],
      ['--cv-text-sm', 'Dates, controls and metadata'],
      ['--cv-leading-body', 'Prose leading'],
      ['--cv-leading-display', 'Display leading'],
    ],
  },
  {
    title: 'Spacing and layout',
    description:
      'Keep the CV in one reading column. Below the sidebar breakpoint, present the current section horizontally in the compact top bar.',
    tokens: [
      ['--cv-space-xs', 'Tight gaps'],
      ['--cv-space-sm', 'Related labels and values'],
      ['--cv-space-md', 'Default gaps'],
      ['--cv-space-lg', 'Component separation'],
      ['--cv-space-xl', 'Section separation'],
      ['--cv-space-xxl', 'Wide page insets'],
      ['--cv-measure', 'Maximum reading measure'],
      ['--cv-shell-max', 'Page frame'],
      ['--cv-sidebar-breakpoint', 'Switch to desktop navigation'],
    ],
  },
  {
    title: 'Borders and elevation',
    description:
      'The page is flat. Use rules to separate entries, and the accent mark to communicate the current section.',
    tokens: [
      ['--cv-rule-width', 'Decorative dividers'],
      ['--cv-mark-width', 'Current-section marker'],
      ['--cv-elevation-flat', 'Flat surfaces and controls'],
    ],
  },
  {
    title: 'Focus and interaction',
    description:
      'Keep a visible focus ring and underline links. The current section also uses a border and weight, not just a different color.',
    tokens: [
      ['--cv-control-hit', 'Minimum control height'],
      ['--cv-icon-size', 'Control icon size'],
      ['--cv-radius-full', 'Circular button and language-selector pill'],
      ['--cv-focus-width', 'Keyboard focus outline'],
      ['--cv-focus-offset', 'Space outside the focused control'],
    ],
  },
  {
    title: 'Motion',
    description:
      'Smooth anchor navigation is optional for the reader. Reduced-motion preferences switch it to an immediate jump.',
    tokens: [['--cv-scroll', 'Anchor scrolling behaviour']],
  },
] as const
