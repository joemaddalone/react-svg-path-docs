import React, { useState } from 'react';
import Path, { Svg, TextPath, Circle, Quad } from 'react-svg-path';
import { translate as t } from '../../../i18n/i18n';
import './TextPathDemo.css';

export const TextPathDemo = () => {
  const [reverse, setReverse] = useState(true);
  const exampleText = t('pages.textPath.exampleText');
  const arcPath = new Path().M(60, 120).A(120, 80, 0, 0, 1, 340, 120);
  return (
    <>
      <h1>{t('pages.textPath.title')}</h1>
      <p>{t('pages.textPath.intro')}</p>
      <div className='text-path '>
        <h2>With existing components</h2>
        <p>{t('pages.textPath.withCircle')}</p>
        <Svg width={500} height={250} scale>
          <TextPath id='my-path' path={<Circle cx={250} cy={125} size={125} />}>
            {exampleText}
          </TextPath>
        </Svg>
        <code>
          {`
<Svg width={500} height={250}>
  <TextPath id='my-path' path={<Circle cx={250} cy={125} size={125} />}>
    ${exampleText}
  </TextPath>
</Svg>`.trim()}
        </code>
        <p>{t('pages.textPath.withQuad')}</p>
        <Svg width={500} height={200} scale>
          <TextPath
            startOffset={20}
            path={
              <Quad
                sx={0}
                sy={100}
                cx={50}
                cy={0}
                ex={100}
                ey={100}
                t={[
                  [100, 0],
                  [100, 0],
                  [100, 0],
                  [100, 0]
                ]}
                fill='none'
              />
            }
          >
            {exampleText} {exampleText}
          </TextPath>
        </Svg>
        <code>
          {`
<Svg width={500} height={200}>
  <TextPath
    startOffset={20}
    path={
      <Quad
        sx={0}
        sy={100}
        cx={50}
        cy={0}
        ex={100}
        ey={100}
        t={[
          [100, 0],
          [100, 0],
          [100, 0],
          [100, 0]
        ]}
        fill='none'
      />
    }
  >
    ${exampleText}
    ${exampleText}
  </TextPath>
</Svg>`.trim()}
        </code>
        <h2>{t('pages.textPath.withCustom')}</h2>
        <p>{t('pages.textPath.withCustomDescription')}</p>
        <Svg width={500} height={250} scale>
          <TextPath
            textLength={450}
            path='M25,100 h150 q25 0 40 50 t50 50 t50 -50 v-100'
          >
            {'→'.repeat(25)}
          </TextPath>
        </Svg>
        <code>
          {`
<Svg width={500} height={250}>
  <TextPath
    textLength={450}
    path='M25 100 h150 q25 0 40 50 t50 50 t50 -50 v-100'
  >
    {"→".repeat(20)}
  </TextPath>
</Svg>`.trim()}
        </code>
        <h2>With a Path Instance &amp; reverse</h2>
        <p class="inline-code">
          <code>TextPath</code> also accepts a <code>Path</code> instance
          directly and supports a <code>reverse</code> prop to flip text
          direction along curves or circles.
        </p>
        <div style={{ marginBottom: 10 }}>
          <label>
            <input
              type='checkbox'
              checked={reverse}
              onChange={(e) => setReverse(e.target.checked)}
            />{' '}
            reverse
          </label>
        </div>
        <Svg width={400} height={180} scale>
          <TextPath path={arcPath} reverse={reverse} startOffset='10%'>
            Text following a Path instance!
          </TextPath>
        </Svg>
        <code>
          {`
const arcPath = new Path().M(60, 120).A(120, 80, 0, 0, 1, 340, 120);

<Svg width={400} height={180}>
  <TextPath path={arcPath} reverse={${reverse}} startOffset="10%">
    Text following a Path instance!
  </TextPath>
</Svg>`.trim()}
        </code>
      </div>
    </>
  );
};
