import { useId } from 'react';

const ARCH =
  'M0,1 L0,0.42 C0,0.2 0.18,0.03 0.5,0.03 C0.82,0.03 1,0.2 1,0.42 L1,1 Z';

export default function Jharokha({ children, className = '' }) {
  const clipId = `${useId().replaceAll(':', '')}-jharokha`;

  return (
    <div className={`jharokha ${className}`.trim()}>
      <svg className="jharokha-defs" width="0" height="0" aria-hidden="true" focusable="false">
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path d={ARCH} />
          </clipPath>
        </defs>
      </svg>
      <div className="jharokha-clip" style={{ clipPath: `url(#${clipId})` }}>
        {children}
      </div>
      <svg
        className="jharokha-outline"
        viewBox="0 0 100 140"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <path
          d="M0 140 L0 58.8 C0 28 18 4.2 50 4.2 C82 4.2 100 28 100 58.8 L100 140"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.8"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}
