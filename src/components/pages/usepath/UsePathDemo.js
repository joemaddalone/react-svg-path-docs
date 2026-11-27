import React, { useState } from 'react';
import { Svg, usePath } from 'react-svg-path';

export const UsePathDemo = () => {
  const [progress, setProgress] = useState(0.65);

  const { d, length, bbox, pointAtPercent, tangentAtPercent } = usePath(
    (p) => p.M(30, 140).C(110, 10, 290, 10, 370, 140),
    []
  );

  const pt = pointAtPercent(progress);
  const tangent = tangentAtPercent(progress);

  return (
    <>
      <h1>usePath</h1>
      <p class="inline-code">
        <code>usePath(builder, deps)</code> memoizes a <code>Path</code>{' '}
        instance and returns SSR-safe geometry metrics synchronously during
        render—no DOM refs or <code>useEffect</code> required.
      </p>

      <h2>Returned Properties</h2>
      <ul class="inline-code">
        <li><code>path</code> — the memoized <code>Path</code> instance</li>
        <li><code>d</code> — generated SVG path string</li>
        <li><code>bbox</code> — tight mathematical bounding box (<code>minX</code>, <code>minY</code>, <code>maxX</code>, <code>maxY</code>, <code>width</code>, <code>height</code>)</li>
        <li><code>length</code> — total arc length</li>
        <li><code>startPoint</code> / <code>currentPoint</code> — cursor anchors</li>
        <li><code>pointAt(distance)</code> / <code>pointAtPercent(0..1)</code></li>
        <li><code>tangentAt(distance)</code> / <code>tangentAtPercent(0..1)</code></li>
        <li><code>descriptor(attributes?)</code> — JSON-serializable path descriptor</li>
        <li><code>toComponent(props?)</code> — renders a <code>&lt;path&gt;</code> element</li>
      </ul>

      <h2>Interactive Stroke Draw-In &amp; Tangent Tracking</h2>
      <div style={{ marginBottom: 12 }}>
        <label>
          progress: <b>{Math.round(progress * 100)}%</b>{' '}
          <input
            type='range'
            min={0}
            max={1}
            step={0.01}
            value={progress}
            onChange={(e) => setProgress(Number(e.target.value))}
          />
        </label>
      </div>
      <div>

      <Svg width={400} height={180} scale>
        <rect
          x={bbox.minX}
          y={bbox.minY}
          width={bbox.width}
          height={bbox.height}
          fill='none'
          stroke='#ccc'
          strokeDasharray='4 4'
        />
        <path d={d} fill='none' stroke='#eee' strokeWidth={4} />
        <path
          d={d}
          fill='none'
          stroke='#224367'
          strokeWidth={4}
          strokeDasharray={length}
          strokeDashoffset={length * (1 - progress)}
        />
        <g transform={`translate(${pt.x}, ${pt.y}) rotate(${tangent.angle})`}>
          <polygon points='8,0 -6,-5 -6,5' fill='#ff4136' />
        </g>
        </Svg>
      </div>

      <p>
        <b>length:</b> {length.toFixed(1)}px &nbsp;|&nbsp;{' '}
        <b>bbox:</b> {Math.round(bbox.width)}×{Math.round(bbox.height)} &nbsp;|&nbsp;{' '}
        <b>point:</b> ({pt.x.toFixed(1)}, {pt.y.toFixed(1)}) &nbsp;|&nbsp;{' '}
        <b>angle:</b> {tangent.angle.toFixed(1)}°
      </p>

      <code>
        {`import { Svg, usePath } from 'react-svg-path';

const { d, length, bbox, pointAtPercent, tangentAtPercent } = usePath(
  (p) => p.M(30, 140).C(110, 10, 290, 10, 370, 140),
  []
);

const pt = pointAtPercent(progress);
const tangent = tangentAtPercent(progress);

<Svg width={400} height={180}>
  <path
    d={d}
    fill="none"
    stroke="#224367"
    strokeWidth={4}
    strokeDasharray={length}
    strokeDashoffset={length * (1 - progress)}
  />
  <g transform={\`translate(\${pt.x}, \${pt.y}) rotate(\${tangent.angle})\`}>
    <polygon points="8,0 -6,-5 -6,5" fill="#ff4136" />
  </g>
</Svg>`}
      </code>
    </>
  );
};
