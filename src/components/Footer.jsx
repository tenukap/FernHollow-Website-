import { Link } from '../router.jsx';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-cta">
        <h2>Have a day worth flowering?</h2>
        <Link className="btn" to="/enquire">Start an enquiry</Link>
      </div>
      <div className="footer-row">
        <span className="footer-logo">Fernhollow</span>
        <nav aria-label="Footer">
          <Link to="/flowers">Flowers</Link>
          <Link to="/weddings">Weddings</Link>
          <Link to="/about">About</Link>
          <Link to="/journal">Journal</Link>
        </nav>
      </div>
      <p className="footer-note">
        Fernhollow is a concept project by Renegade. It is not a real shop, and enquiries are not sent.
      </p>
    </footer>
  );
}
