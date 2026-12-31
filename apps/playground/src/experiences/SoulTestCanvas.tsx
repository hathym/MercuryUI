import * as React from 'react';
import {
  Button,
  Checkbox,
  Input,
  Slider,
  Switch,
  useTheme,
  type ButtonState,
  type ExpressionLevel,
} from '@mercuryui/ui';
import styles from '../App.module.css';

/**
 * Five core Mercury controls on a neutral canvas with expression and audio toggles.
 */
export function SoulTestCanvas() {
  const { expression, setExpression, sound, setSound } = useTheme();
  const [btnState, setBtnState] = React.useState<ButtonState>('idle');
  const [sw, setSw] = React.useState(true);
  const [sl, setSl] = React.useState(68);
  const [chk, setChk] = React.useState(true);
  const [txt, setTxt] = React.useState('Mercury UI');

  const triggerBtn = () => {
    setBtnState('loading');
    window.setTimeout(() => {
      setBtnState('success');
      window.setTimeout(() => setBtnState('idle'), 1300);
    }, 620);
  };

  return (
    <section
      aria-label="Five component tactile canvas"
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 20,
        padding: 'clamp(20px, 3vw, 28px)',
        borderRadius: 'var(--mx-radius-xl)',
        background: 'var(--mx-color-surface)',
        boxShadow: 'inset 0 0 0 1px var(--mx-color-rim)',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
        }}
      >
        <label className={styles.expressionPicker}>
          <span>Expression level</span>
          <select value={expression} onChange={(event) => setExpression(event.currentTarget.value as ExpressionLevel)}>
            <option value="essential">Essential</option>
            <option value="expressive">Expressive</option>
            <option value="experimental">Experimental</option>
          </select>
        </label>

        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
          <span
            style={{
              fontFamily: 'var(--mx-font-display)',
              fontSize: 13,
              fontWeight: 750,
              color: 'var(--mx-color-text-muted)',
            }}
          >
            Acoustic Feel
          </span>
          <Switch checked={sound} onCheckedChange={setSound} aria-label="Toggle tactile acoustic feel" />
        </div>
      </div>

      {/* The Pure 5-Component Stage */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(220px, 100%), 1fr))',
          gap: 20,
          alignItems: 'center',
          padding: 'clamp(20px, 3vw, 32px)',
          borderRadius: 'var(--mx-radius-xl)',
          background: 'var(--mx-color-surface-subtle)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <Button
            variant="accent"
            size="lg"
            status={btnState}
            loadingLabel="Compressing…"
            successLabel="Felt it!"
            rightIcon={<span aria-hidden="true">→</span>}
            onClick={triggerBtn}
          >
            Touch me
          </Button>
          <Button
            shape="asymmetric"
            material="butter"
            size="lg"
            onClick={triggerBtn}
          >
            Hold
          </Button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <Switch checked={sw} onCheckedChange={setSw} aria-label="Canvas elastic switch" />
          <label style={{ display: 'inline-flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
            <Checkbox checked={chk} onCheckedChange={setChk} material="pistachio" aria-label="Canvas morphing checkbox" />
            <span style={{ fontFamily: 'var(--mx-font-display)', fontWeight: 700, fontSize: 15 }}>
              {chk ? 'Stamped' : 'Stamp'}
            </span>
          </label>
        </div>

        <Slider
          label="Tension"
          value={sl}
          ticks={7}
          onValueChange={(v) => setSl(Array.isArray(v) ? v[0] : v)}
          formatValue={(v) => `${v}%`}
        />

        <Input
          label="Project name"
          value={txt}
          onChange={(e) => setTxt(e.target.value)}
          clearable
          onClear={() => setTxt('')}
          showCount
          maxLength={24}
        />
      </div>
    </section>
  );
}
