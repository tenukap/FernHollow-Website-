export default function Hero({ onHover, onFocusChange }) {
  return (
    <section className="hero">
      <h1>Grown, not built.</h1>
      <p className="cap">
        Rooted in nature.
        <br />
        Built for what’s next.
      </p>
      <a
        className="go"
        href="#"
        aria-label="See our work"
        onPointerEnter={() => onHover(true)}
        onPointerLeave={() => onHover(false)}
        onFocus={() => onFocusChange(true)}
        onBlur={() => onFocusChange(false)}
        onClick={(e) => e.preventDefault()}
      >
        <svg viewBox="0 0 24 24">
          <path d="M4 12h16M14 6l6 6-6 6" />
        </svg>
      </a>
    </section>
  );
}
