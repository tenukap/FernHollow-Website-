import { Link } from '../router.jsx';
import { sections } from './Header.jsx';

export default function Footer({ cta = false }) {
  return (
    <footer className="site-footer">
      {cta && (
        <div className="footer-cta">
          <h2>Have a day worth flowering?</h2>
          <Link className="btn" to="/#enquire">Start an enquiry</Link>
        </div>
      )}
      <div className="footer-row">
        <span className="footer-logo">Fernhollow</span>
        <nav aria-label="Footer">
          {sections.map(([id, label]) => (
            <Link key={id} to={`/#${id}`}>{label}</Link>
          ))}
        </nav>
      </div>
      <p className="footer-note">
        Fernhollow is a concept project by Renegade. It is not a real shop, and enquiries are not sent. Photos are
        samples from Unsplash photographers, not the work of a Fernhollow studio.
      </p>
    </footer>
  );
}
