import React, { useState } from 'react';
import Path, { CanvasPath, Star, Circle } from 'react-svg-path';

export const CanvasPathDemo = () => {
  const [points, setPoints] = useState(5);
  const [rotate, setRotate] = useState(0);

  const customPath = new Path()
    .M(20, 100)
    .C(80, 10, 160, 190, 220, 100)
    .S(320, 10, 380, 100);

  return (
    <>
      <h1>CanvasPath</h1>
      <p class="inline-code">
        <code>&lt;CanvasPath&gt;</code> replays any <code>Path</code> instance
        or <code>react-svg-path</code> shape children directly onto an HTML5{' '}
        <code>&lt;canvas&gt;</code> 2D context using <code>path.toCanvas(ctx)</code>.
      </p>

      <h2>Rendering Shape Components to Canvas</h2>
      <div style={{ display: 'flex', gap: 16, marginBottom: 12 }}>
        <label>
          points: <b>{points}</b>{' '}
          <input
            type='range'
            min={3}
            max={12}
            value={points}
            onChange={(e) => setPoints(Number(e.target.value))}
          />
        </label>
        <label>
          rotate: <b>{rotate}°</b>{' '}
          <input
            type='range'
            min={0}
            max={360}
            value={rotate}
            onChange={(e) => setRotate(Number(e.target.value))}
          />
        </label>
      </div>
      <div>
      <CanvasPath
        width={220}
        height={220}
        fill='rgba(255, 183, 0, 0.35)'
        stroke='#224367'
        lineWidth={2}
        style={{ outline: '1px solid #ccc' }}
      >
        <Star
          outerSize={150}
          innerSize={70}
          points={points}
          cx={110}
          cy={110}
          rotate={rotate}
        />
        <Circle size={30} cx={110} cy={110} />
      </CanvasPath>
</div>
      <code>
        {`<CanvasPath
  width={220}
  height={220}
  fill="rgba(255, 183, 0, 0.35)"
  stroke="#224367"
  lineWidth={2}
>
  <Star outerSize={150} innerSize={70} points={${points}} cx={110} cy={110} rotate={${rotate}} />
  <Circle size={30} cx={110} cy={110} />
</CanvasPath>`}
      </code>

      <h2>Custom Drawing with onDraw</h2>
      <p class="inline-code">
        Pass an <code>onDraw(ctx, path)</code> callback for custom gradients,
        shadows, or composite operations.
      </p>
      <div>
      <CanvasPath
        path={customPath}
        width={400}
        height={200}
        style={{ outline: '1px solid #ccc' }}
        onDraw={(ctx) => {
          const gradient = ctx.createLinearGradient(20, 0, 380, 0);
          gradient.addColorStop(0, '#357edd');
          gradient.addColorStop(1, '#ff4136');
          ctx.strokeStyle = gradient;
          ctx.lineWidth = 6;
          ctx.lineCap = 'round';
          ctx.stroke();
        }}
        />
      </div>

      <code>
        {`const customPath = new Path()
  .M(20, 100)
  .C(80, 10, 160, 190, 220, 100)
  .S(320, 10, 380, 100);

<CanvasPath
  path={customPath}
  width={400}
  height={200}
  onDraw={(ctx) => {
    const gradient = ctx.createLinearGradient(20, 0, 380, 0);
    gradient.addColorStop(0, '#357edd');
    gradient.addColorStop(1, '#ff4136');
    ctx.strokeStyle = gradient;
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.stroke();
  }}
/>`}
      </code>
    </>
  );
};
