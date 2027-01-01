import * as React from 'react';
import { AbsoluteFill, useVideoConfig } from 'remotion';
import {
  MotionProvider, ThemeProvider, useTheme,
  type ExpressionLevel, type ThemeMode,
} from '@mercuryui/ui';
import { H, W } from '../timing/layout.ts';

/**
 * Renders the film on a fixed 1920×1080 design canvas, centred in whatever composition it is in.
 * 16:9 shows the whole canvas; the 1080×1080 square is a pixel-exact centre crop (the 1080-wide
 * "stage" holds every piece of essential content, the sides carry colour fields and parallax).
 */
export const DesignCanvas: React.FC<{ children: React.ReactNode; background?: string }> = ({ children, background }) => {
  const { width, height } = useVideoConfig();
  return (
    <AbsoluteFill style={{ overflow: 'hidden', background }}>
      <div
        style={{
          position: 'absolute',
          left: (width - W) / 2,
          top: (height - H) / 2,
          width: W,
          height: H,
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};

/** Pushes frame-derived theme / expression into Mercury's real ThemeProvider (idempotent every render). */
function Sync({ theme, expression }: { theme: ThemeMode; expression: ExpressionLevel }) {
  const t = useTheme();
  React.useLayoutEffect(() => {
    if (t.theme !== theme) t.setTheme(theme);
    if (t.expression !== expression) t.setExpression(expression);
  });
  return null;
}

/**
 * Real `ThemeProvider` + `MotionProvider` (reduced => Mercury's runtime springs resolve instantly,
 * so every pixel is a pure function of the frame; the film supplies the springs itself).
 */
export const MercuryShell: React.FC<{ theme: ThemeMode; expression: ExpressionLevel; children: React.ReactNode }> = ({
  theme,
  expression,
  children,
}) => (
  <ThemeProvider defaultTheme={theme} defaultExpression={expression}>
    <Sync theme={theme} expression={expression} />
    <MotionProvider mode="reduced">{children}</MotionProvider>
  </ThemeProvider>
);

/** Fills the design canvas edge to edge (also beyond the 1080 stage). */
export const Fill: React.FC<{ className?: string; style?: React.CSSProperties; children?: React.ReactNode }> = ({
  className,
  style,
  children,
}) => (
  <div className={className} style={{ position: 'absolute', left: 0, top: 0, width: W, height: H, ...style }}>
    {children}
  </div>
);

/** Positions a box by its CENTRE in design space. */
export const At: React.FC<{
  x: number;
  y: number;
  w?: number;
  h?: number;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}> = ({ x, y, w, h, className, style, children }) => (
  <div
    className={className}
    style={{
      position: 'absolute',
      left: x,
      top: y,
      width: w,
      height: h,
      transform: 'translate(-50%, -50%)',
      ...style,
    }}
  >
    {children}
  </div>
);
