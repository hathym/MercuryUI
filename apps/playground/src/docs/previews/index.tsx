import * as React from 'react';
import { useTheme } from '@mercuryui/ui';
import type { ComponentDocEntry } from '../componentDocs.generated';
import { ACTIONS_AND_FORMS_PREVIEWS } from './actionsAndForms';
import { EXPRESSIVE_SIGNATURE_EXP_PREVIEWS } from './expressiveSignatureExp';
import { LAYOUT_AND_DATA_PREVIEWS } from './layoutAndData';
import { MEDIA_AND_SYSTEM_PREVIEWS } from './mediaAndSystem';
import { OVERLAYS_AND_NAV_PREVIEWS } from './overlaysAndNav';
import { PICKERS_AND_FEEDBACK_PREVIEWS } from './pickersAndFeedback';
import type { PreviewRegistry } from './shared';
import styles from '../../sections/DocsSection.module.css';

export const PREVIEW_REGISTRY: PreviewRegistry = {
  ...ACTIONS_AND_FORMS_PREVIEWS,
  ...OVERLAYS_AND_NAV_PREVIEWS,
  ...PICKERS_AND_FEEDBACK_PREVIEWS,
  ...LAYOUT_AND_DATA_PREVIEWS,
  ...MEDIA_AND_SYSTEM_PREVIEWS,
  ...EXPRESSIVE_SIGNATURE_EXP_PREVIEWS,
};

class PreviewErrorBoundary extends React.Component<
  { name: string; children: React.ReactNode },
  { error: Error | null }
> {
  state: { error: Error | null } = { error: null };

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  componentDidUpdate(prevProps: { name: string }) {
    if (prevProps.name !== this.props.name && this.state.error) {
      this.setState({ error: null });
    }
  }

  render() {
    if (this.state.error) {
      return (
        <div className={styles.previewError} role="alert">
          Preview unavailable for {this.props.name}: {this.state.error.message}
        </div>
      );
    }
    return this.props.children;
  }
}

export function ComponentLivePreview({ entry }: { entry: ComponentDocEntry }) {
  const { resolvedTheme } = useTheme();
  const [resetKey, setResetKey] = React.useState(0);
  const [inverted, setInverted] = React.useState(false);

  const renderer =
    PREVIEW_REGISTRY[entry.name] ??
    (entry.aliasOf ? PREVIEW_REGISTRY[entry.aliasOf] : undefined);

  if (!renderer) return null;

  const contrastLabel = resolvedTheme === 'dark' ? 'Milk surface' : 'Ink surface';
  const stageClass = inverted
    ? resolvedTheme === 'dark'
      ? `${styles.previewStage} ${styles.previewStageLight}`
      : `${styles.previewStage} ${styles.previewStageInk} mx-ink`
    : styles.previewStage;

  return (
    <section className={styles.sectionBlock} aria-label={`${entry.name} live preview`}>
      <div className={styles.previewHeader}>
        <h2 className={styles.sectionHeading}>Live Preview</h2>
        <div className={styles.previewControls}>
          <button
            type="button"
            className={styles.previewControlBtn}
            aria-pressed={inverted}
            onClick={() => setInverted((v) => !v)}
          >
            {inverted ? 'Default surface' : contrastLabel}
          </button>
          <button
            type="button"
            className={styles.previewControlBtn}
            onClick={() => setResetKey((k) => k + 1)}
          >
            Reset
          </button>
        </div>
      </div>

      <div
        className={stageClass}
        data-preview-surface={inverted ? (resolvedTheme === 'dark' ? 'milk' : 'ink') : 'canvas'}
      >
        <PreviewErrorBoundary name={entry.name}>
          <React.Fragment key={`${entry.slug}-${resetKey}`}>
            {renderer()}
          </React.Fragment>
        </PreviewErrorBoundary>
      </div>
    </section>
  );
}
