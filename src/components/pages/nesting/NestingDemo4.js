import React, { useState } from 'react';
import { Svg, Line, Rect, Circle, Triangle, Text } from 'react-svg-path';

const NestingDemo4 = () => {
  const [t, setT] = useState(0.5);

  return (
    <div>
      <h2>Parametric Attachment, BBox Anchors &amp; Tangent Orientation</h2>
      <p class="inline-code">
        In addition to <code>&quot;start&quot;</code> and{' '}
        <code>&quot;end&quot;</code>, <code>attach</code> accepts a number from{' '}
        <code>0</code> to <code>1</code> (parametric position along the path) or
        any bounding-box anchor (<code>&quot;top&quot;</code>,{' '}
        <code>&quot;bottom&quot;</code>, <code>&quot;left&quot;</code>,{' '}
        <code>&quot;right&quot;</code>, <code>&quot;topLeft&quot;</code>,{' '}
        <code>&quot;topRight&quot;</code>, <code>&quot;bottomLeft&quot;</code>,{' '}
        <code>&quot;bottomRight&quot;</code>, <code>&quot;center&quot;</code>).
        Add <code>orientToPath</code> to rotate the child along the path&apos;s
        tangent.
      </p>

      <div style={{ marginBottom: 10 }}>
        <label>
          attach: <b>{t.toFixed(2)}</b>{' '}
          <input
            type='range'
            min={0}
            max={1}
            step={0.05}
            value={t}
            onChange={(e) => setT(Number(e.target.value))}
          />
        </label>
      </div>

      <Svg width={420} height={180} scale>
        <Line sx={30} sy={140} ex={210} ey={40} stroke='#224367' strokeWidth={2}>
          <Triangle size={16} attach={t} orientToPath fill='#ff4136' />
        </Line>
        <Rect
          width={110}
          height={70}
          cx={320}
          cy={95}
          fill='rgba(53, 126, 221, 0.15)'
          stroke='#224367'
        >
          <Text attach='top' oy={-8} textAnchor='middle' fontSize={12}>
            attach=&quot;top&quot;
          </Text>
          <Circle size={10} attach='topLeft' fill='#19a974' />
          <Circle size={10} attach='bottomRight' fill='#ff4136' />
        </Rect>
      </Svg>

      <code>
        {`<Line sx={30} sy={140} ex={210} ey={40} stroke="#224367">
  <Triangle size={16} attach={${t.toFixed(2)}} orientToPath fill="#ff4136" />
</Line>

<Rect width={110} height={70} cx={320} cy={95}>
  <Text attach="top" oy={-8} textAnchor="middle">attach="top"</Text>
  <Circle size={10} attach="topLeft" fill="#19a974" />
  <Circle size={10} attach="bottomRight" fill="#ff4136" />
</Rect>`}
      </code>
    </div>
  );
};

export default NestingDemo4;
