export default function Lotus({ className = '', strokeWidth = 1.4 }) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M16 4c2.2 2.9 3.3 5.7 3.3 8.5 0 3.1-1.3 5.5-3.3 7.1-2-1.6-3.3-4-3.3-7.1C12.7 9.7 13.8 6.9 16 4Z" />
      <path d="M16 19.6c-2.9 0-5.6-1.2-7.6-3.4-1.3-1.4-2.2-3.2-2.6-5.2 2.8.2 5.3 1.2 7.2 2.8 1.9 1.6 3 3.6 3 5.8Z" />
      <path d="M16 19.6c2.9 0 5.6-1.2 7.6-3.4 1.3-1.4 2.2-3.2 2.6-5.2-2.8.2-5.3 1.2-7.2 2.8-1.9 1.6-3 3.6-3 5.8Z" />
      <path d="M6.4 17.9c2 4.3 5.3 6.9 9.6 7.7 4.3-.8 7.6-3.4 9.6-7.7" />
    </svg>
  );
}
