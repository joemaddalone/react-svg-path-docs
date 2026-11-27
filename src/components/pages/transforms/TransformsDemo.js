import React, { useState } from 'react';
import {
  Svg,
  Square,
  Rect,
  Circle,
  Line,
  PathMerge
} from 'react-svg-path';

export const TransformsDemo = () => {
  const [rotate, setRotate] = useState(30);
  const [scale, setScale] = useState(1);
  const [tx, setTx] = useState(0);
  const [ty, setTy] = useState(0);
  const [reverse, setReverse] = useState(false);
  const [coordinateMode, setCoordinateMode] = useState('absolute');

  return (
    <>
      <h1>Transforms &amp; Manipulation Props</h1>
      <p class="inline-code">
        Every shape component and <code>&lt;PathMerge&gt;</code> accepts baked
        geometric transform and normalization props:{' '}
        <b>rotate</b>, <b>scale</b>, <b>translate</b>, <b>matrix</b>,{' '}
        <b>reverse</b>, and <b>coordinateMode</b>. Unlike SVG{' '}
        <code>transform=&quot;...&quot;</code> attributes, these are baked
        directly into the path&apos;s <code>d</code> attribute so output stays
        flat and works with <code>&lt;PathMerge&gt;</code>,{' '}
        <code>getBBox()</code>, and Canvas.
      </p>

      <h2>Interactive Playground</h2>
      <p  class="inline-code">
        <code>rotate</code> and <code>scale</code> default their pivot to the
        shape&apos;s center (<code>cx</code>/<code>cy</code> or bounding-box
        center) when given a number. Pass a tuple like{' '}
        <code>rotate={`{[45, 0, 0]}`}</code> for an explicit pivot.
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginBottom: 16 }}>
        <label>
          rotate: <b>{rotate}°</b>
          <br />
          <input
            type='range'
            min={-180}
            max={180}
            value={rotate}
            onChange={(e) => setRotate(Number(e.target.value))}
          />
        </label>
        <label>
          scale: <b>{scale}</b>
          <br />
          <input
            type='range'
            min={0.4}
            max={2}
            step={0.1}
            value={scale}
            onChange={(e) => setScale(Number(e.target.value))}
          />
        </label>
        <label>
          translate X: <b>{tx}</b>
          <br />
          <input
            type='range'
            min={-60}
            max={60}
            value={tx}
            onChange={(e) => setTx(Number(e.target.value))}
          />
        </label>
        <label>
          translate Y: <b>{ty}</b>
          <br />
          <input
            type='range'
            min={-60}
            max={60}
            value={ty}
            onChange={(e) => setTy(Number(e.target.value))}
          />
        </label>
        <label>
          <input
            type='checkbox'
            checked={reverse}
            onChange={(e) => setReverse(e.target.checked)}
          />{' '}
          reverse
        </label>
        <label>
          coordinateMode:{' '}
          <select
            value={coordinateMode}
            onChange={(e) => setCoordinateMode(e.target.value)}
          >
            <option value='absolute'>absolute</option>
            <option value='relative'>relative</option>
          </select>
        </label>
      </div>

      <div>

      <Svg width={240} height={240} scale>
        <Square
          size={90}
          cx={120}
          cy={120}
          rotate={rotate}
          scale={scale}
          translate={[tx, ty]}
          reverse={reverse}
          coordinateMode={coordinateMode}
          fill='rgba(53, 126, 221, 0.2)'
          stroke='#224367'
          strokeWidth={2}
        />
        </Svg>
      </div>

      <code>
        {`<Square
  size={90}
  cx={120}
  cy={120}
  rotate={${rotate}}
  scale={${scale}}
  translate={[${tx}, ${ty}]}${reverse ? '\n  reverse' : ''}
  coordinateMode="${coordinateMode}"
/>`}
      </code>

      <h2>Cutouts with reverse &amp; PathMerge</h2>
      <p class="inline-code">
        Reversing an inner shape flips its winding order, making compound
        cutouts with <code>fillRule=&quot;evenodd&quot;</code> (or{' '}
        <code>nonzero</code>) declarative and single-path.
      </p>
      <div>
      <Svg width={220} height={220} scale>
        <PathMerge fillRule='evenodd' fill='#224367' rotate={15}>
          <Rect width={130} height={130} cx={110} cy={110} />
          <Circle size={60} cx={110} cy={110} reverse />
        </PathMerge>
        </Svg>
      </div>
      <code>
        {`<PathMerge fillRule="evenodd" fill="#224367" rotate={15}>
  <Rect width={130} height={130} cx={110} cy={110} />
  <Circle size={60} cx={110} cy={110} reverse />
</PathMerge>`}
      </code>

      <h2>Transforms + Nested Children</h2>
      <p>
        Nesting anchors are derived <em>after</em> transforms are applied, so
        nested children automatically follow rotated or translated endpoints.
      </p>
      <div>
      <Svg width={240} height={160} scale>
        <Line
          sx={40}
          sy={80}
          ex={200}
          ey={80}
          rotate={[rotate / 2, 120, 80]}
          stroke='#224367'
          strokeWidth={2}
        >
          <Circle size={14} attach='start' fill='#19a974' />
          <Circle size={14} attach='end' fill='#ff4136' />
        </Line>
        </Svg>
      </div>
      <code>
        {`<Line sx={40} sy={80} ex={200} ey={80} rotate={[${rotate / 2}, 120, 80]} stroke="#224367">
  <Circle size={14} attach="start" fill="#19a974" />
  <Circle size={14} attach="end" fill="#ff4136" />
</Line>`}
      </code>
    </>
  );
};
