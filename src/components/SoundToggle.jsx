export default function SoundToggle({ on, onToggle }) {
  return (
    <button className="sound" aria-pressed={on} aria-label="Ambient sound" onClick={onToggle}>
      <svg viewBox="0 0 24 24">
        <path d="M4 9.5v5h3.5L12 18V6L7.5 9.5Z" />
        <path className="w" d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" />
        <path className="x" d="m16 10 4 4m0-4-4 4" />
      </svg>
    </button>
  );
}
