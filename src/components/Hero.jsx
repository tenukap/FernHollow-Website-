import { Link } from '../router.jsx';

export default function Hero({ onHover, onFocusChange }) {
  return (
    <section className="hero">
      <h1>Grown, not built.</h1>
      <p className="cap">
        Seasonal flowers,
        <br />
        gathered with care.
      </p>
      <Link
        className="go"
        to="/#flowers"
        aria-label="See our flowers"
        onPointerEnter={() => onHover(true)}
        onPointerLeave={() => onHover(false)}
        onFocus={() => onFocusChange(true)}
        onBlur={() => onFocusChange(false)}
      >
        <svg viewBox="0 0 24 24">
          <path d="M12 4v16M6 14l6 6 6-6" />
        </svg>
      </Link>
    </section>
  );
}
