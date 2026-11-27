import React, { useState } from 'react';
import Path, { Svg, AlongPath, Quad, Triangle, Circle } from 'react-svg-path';

export const AlongPathDemo = () => {
  const [count, setCount] = useState(7);
  const [orient, setOrient] = useState(true);
  const [showPath, setShowPath] = useState(true);

  const wavePath = new Path().M(20, 90).Q(110, 10, 200, 90).T(380, 90);

  return (
    <>
      <h1>AlongPath</h1>
      <p class="inline-code">
        <code>&lt;AlongPath&gt;</code> distributes items evenly along any{' '}
        <code>Path</code> instance or <code>react-svg-path</code> shape
        component using <code>getTotalLength()</code>,{' '}
        <code>getPointAtLength()</code>, and <code>getTangentAt()</code>.
      </p>

      <h2>Template Mode with Tangent Orientation</h2>
      <div style={{ display: 'flex', gap: 16, alignItems: 'center', marginBottom: 12 }}>
        <label>
          count: <b>{count}</b>{' '}
          <input
            type='range'
            min={2}
            max={15}
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
          />
        </label>
        <label>
          <input
            type='checkbox'
            checked={orient}
            onChange={(e) => setOrient(e.target.checked)}
          />{' '}
          orient
        </label>
        <label>
          <input
            type='checkbox'
            checked={showPath}
            onChange={(e) => setShowPath(e.target.checked)}
          />{' '}
          showPath
        </label>
      </div>
      <div>
      <Svg width={400} height={180} scale>
        <AlongPath
          path={
            <Quad
              sx={20}
              sy={130}
              cx={200}
              cy={10}
              ex={380}
              ey={130}
            />
          }
          count={count}
          orient={orient}
          showPath={showPath}
          pathProps={{ fill: 'none', stroke: '#ccc', strokeWidth: 2 }}
        >
          <Triangle size={16} fill='#224367' />
        </AlongPath>
        </Svg>
      </div>

      <code>
        {`<AlongPath
  path={<Quad sx={20} sy={130} cx={200} cy={10} ex={380} ey={130} />}
  count={${count}}
  orient={${orient}}
  showPath={${showPath}}
  pathProps={{ fill: 'none', stroke: '#ccc', strokeWidth: 2 }}
>
  <Triangle size={16} fill="#224367" />
</AlongPath>`}
      </code>

      <h2>Render Function Mode</h2>
      <p class="inline-code">
        Pass a render function to receive{' '}
        <code>{`{ x, y, angle, index, progress, distance }`}</code> for each
        sampled point along a <code>Path</code>.
      </p>
      <div>
      <Svg width={400} height={180} scale>
        <AlongPath
          path={wavePath}
          count={9}
          showPath
          pathProps={{ fill: 'none', stroke: '#ddd', strokeWidth: 2 }}
        >
          {({ x, y, index, progress }) => (
            <Circle
              key={index}
              cx={x}
              cy={y}
              size={8 + progress * 14}
              fill={`hsl(${Math.round(progress * 220)}, 70%, 50%)`}
            />
          )}
        </AlongPath>
      </Svg>
      </div>
      <code>
        {`const wavePath = new Path().M(20, 90).Q(110, 10, 200, 90).T(380, 90);

<AlongPath path={wavePath} count={9} showPath pathProps={{ fill: 'none', stroke: '#ddd' }}>
  {({ x, y, index, progress }) => (
    <Circle
      key={index}
      cx={x}
      cy={y}
      size={8 + progress * 14}
      fill={\`hsl(\${Math.round(progress * 220)}, 70%, 50%)\`}
    />
  )}
</AlongPath>`}
      </code>
    </>
  );
};
