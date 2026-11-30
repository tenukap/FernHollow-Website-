import { Link } from '../router.jsx';

export default function NotFound() {
  return (
    <section className="page-head">
      <p className="eyebrow">404</p>
      <h1>Nothing grows here.</h1>
      <p className="lead">That page doesn’t exist.</p>
      <Link className="btn" to="/">Back to the valley</Link>
    </section>
  );
}
