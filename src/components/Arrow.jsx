export function Arrow({ diagonal, down, back }) {
  const angle = diagonal ? -45 : down ? 90 : back ? 180 : 0;
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path transform={'rotate(' + angle + ' 12 12)'} d="M3 12h17m-7-7 7 7-7 7" />
    </svg>
  );
}
