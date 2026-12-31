import * as React from 'react';
import { DynamicIsland } from '@mercuryui/ui';
import styles from './LiveActivities.module.css';

export function LiveActivities() {
  const [open, expand] = React.useState(false);
  const [timer, show] = React.useState(true);
  const [playing, play] = React.useState(true);
  const [seconds, seek] = React.useState(84);
  const [remaining, count] = React.useState(300);
  React.useEffect(() => {
    if (!playing && !timer) return;
    const id = setInterval(() => {
      if (playing) seek(t => (t + 1) % 216);
      if (timer) count(t => Math.max(0, t - 1));
    }, 1000);
    return () => clearInterval(id);
  }, [playing, timer]);
  const time = (t: number) => Math.floor(t/60) + '′' + String(t%60).padStart(2,'0') + '″';
  return <section className={styles.studio} aria-label="Live activities">
      <div className={styles.stage}>
        <DynamicIsland state={open ? 'expanded' : 'idle'} title="Night Swim"
          subtitle={time(seconds)} onExpandedChange={expand}
          secondary={timer ? { label: 'Remove timer', onClick: () => show(false),
            icon: <svg aria-hidden="true" width="34" height="34" viewBox="0 0 34 34">
              <circle cx="17" cy="17" r="15" fill="none" stroke="#48331f" strokeWidth="2"/>
              <circle cx="17" cy="17" r="15" fill="none" stroke="currentColor" strokeWidth="2" pathLength="300" strokeDasharray={remaining + ' 300'} transform="rotate(-90 17 17)"/>
              <text x="17" y="20" textAnchor="middle" fill="currentColor" fontSize="10">{Math.floor(remaining/60)}:{String(remaining%60).padStart(2,'0')}</text>
            </svg> } : undefined}
          actions={<>
            <input aria-label="Playback position" type="range" min="0" max="215" value={seconds} onChange={e => seek(+e.target.value)} />
            <div className={styles.transport}>
              <button type="button" onClick={() => seek(t => Math.max(0,t-15))} aria-label="Back 15 seconds">−15</button>
              <button type="button" aria-label={playing ? 'Pause' : 'Play'} onClick={() => play(!playing)}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20"><path fill="currentColor" d={playing ? 'M4 2h4v16H4zM12 2h4v16h-4z' : 'M4 2L18 10 4 18Z'}/></svg>
              </button>
              <button type="button" onClick={() => seek(t => Math.min(215,t+15))} aria-label="Forward 15 seconds">+15</button>
            </div>
          </>} />
      </div>
      <button type="button" className={styles.toggle} onClick={() => { if (!timer) count(300); show(!timer) }}>
        {timer ? '−  Remove timer' : '+  Add timer'}
      </button>
      <p>Tap or drag the waveform to open</p>
    </section>;
}
