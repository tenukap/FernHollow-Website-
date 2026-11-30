// placeholder links: swap '#' for real URLs and remove preventDefault when the pages exist
const stop = (e) => e.preventDefault();

export default function Header() {
  return (
    <header>
      <a className="logo" href="#" aria-label="Fernhollow" onClick={stop}>Fernhollow</a>
      <nav aria-label="Main">
        <a href="#" onClick={stop}>Work</a>
        <a href="#" onClick={stop}>About</a>
        <a href="#" onClick={stop}>Journal</a>
        <a className="pill" href="#" onClick={stop}>Let’s talk</a>
      </nav>
    </header>
  );
}
