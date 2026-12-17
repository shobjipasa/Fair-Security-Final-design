import { useMemo, useState, type CSSProperties } from 'react';
import { DIVISION_XY, DOTS, MAP_H, MAP_W } from '../data/map';
import { deployment } from '../data/content';
import { fmt } from '../lib/motion';

/**
 * Bangladesh as a field of dots, one pin per division sized by headcount.
 * On first paint a searchlight passes west to east and lights the dots it crosses.
 */
export default function BdMap() {
  const [active, setActive] = useState('Dhaka');
  const current = deployment.find((d) => d.name === active)!;

  const dots = useMemo(
    () =>
      DOTS.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={4.3} />
      )),
    [],
  );

  return (
    <figure className="bdmap">
      <div className="bdmap-stage" style={{ aspectRatio: `${MAP_W} / ${MAP_H}` }}>
        <svg className="bdmap-dots" viewBox={`0 0 ${MAP_W} ${MAP_H}`} aria-hidden="true" focusable="false">
          {dots}
        </svg>
        <span className="bdmap-beam" aria-hidden="true" />
        <div className="bdmap-pins" role="group" aria-label="Deployment by division">
          {deployment.map((d) => {
            const [x, y] = DIVISION_XY[d.name];
            const total = d.guards + d.support;
            const size = Math.round(12 + Math.sqrt(total) * 1.15);
            return (
              <button
                key={d.name}
                type="button"
                className="pin"
                aria-pressed={active === d.name}
                aria-label={`${d.name}: ${fmt.format(total)} on duty`}
                onMouseEnter={() => setActive(d.name)}
                onFocus={() => setActive(d.name)}
                onClick={() => setActive(d.name)}
                style={
                  {
                    left: `${(x / MAP_W) * 100}%`,
                    top: `${(y / MAP_H) * 100}%`,
                    '--s': `${size}px`,
                    '--d': Math.round(x * 1.25 + 260),
                  } as CSSProperties
                }
              >
                <span className="pin-disc" aria-hidden="true" />
                <span className="pin-label" aria-hidden="true">
                  {d.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
      <figcaption className="bdmap-readout" aria-live="polite">
        <span className="readout-name">{current.name} division</span>
        <dl>
          <div>
            <dt>Guards</dt>
            <dd className="num">{fmt.format(current.guards)}</dd>
          </div>
          <div>
            <dt>Support</dt>
            <dd className="num">{fmt.format(current.support)}</dd>
          </div>
          <div>
            <dt>On duty</dt>
            <dd className="num">{fmt.format(current.guards + current.support)}</dd>
          </div>
        </dl>
      </figcaption>
    </figure>
  );
}
