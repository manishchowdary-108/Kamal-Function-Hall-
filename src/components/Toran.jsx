export default function Toran({ className = '' }) {
  const flowers = Array.from({ length: 17 });

  return (
    <div className={`toran ${className}`.trim()} aria-hidden="true">
      <svg viewBox="0 0 640 120" fill="none" preserveAspectRatio="none">
        <path d="M0 8C160 40 480 40 640 8" stroke="rgba(240, 199, 123, 0.5)" strokeWidth="1" />
        {flowers.map((_, index) => {
          const t = index / (flowers.length - 1);
          const x = t * 640;
          const y = 8 + Math.sin(Math.PI * t) * 30;
          const scale = 0.62 + Math.sin(Math.PI * t) * 0.38;
          return (
            <g key={index} transform={`translate(${x} ${y}) scale(${scale})`}>
              <circle r="9" fill="#d98a2b" />
              <circle r="6" fill="#f0b44b" />
              <circle r="2.5" fill="#a83c31" />
              <path d="M0 9C-4 18 -3 27 0 36" stroke="#6f7a3c" strokeWidth="1.6" />
              <ellipse cx="-5" cy="23" rx="3.2" ry="6" fill="#6f7a3c" transform="rotate(-25 -5 23)" />
              <ellipse cx="5" cy="25" rx="3.2" ry="6" fill="#6f7a3c" transform="rotate(25 5 25)" />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
