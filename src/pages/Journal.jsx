import Bouquet from '../components/Bouquet.jsx';
import { articles } from '../data/journal.js';
import { palette } from '../data/arrangements.js';
import { Link } from '../router.jsx';

export default function Journal() {
  return (
    <>
      <section className="page-head">
        <p className="eyebrow">Journal</p>
        <h1>Notes from the hollow.</h1>
        <p className="lead">Care tips, guides and a little about how we work.</p>
      </section>
      <ul className="grid">
        {articles.map((a) => (
          <li key={a.slug} className="card">
            <Bouquet seed={a.seed} count={7} colors={Object.values(palette)} />
            <div className="card-body">
              <p className="eyebrow">{a.kind}</p>
              <h2>{a.title}</h2>
              <p>{a.intro}</p>
              <Link className="text-link" to={`/journal/${a.slug}`}>Read: {a.title}</Link>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
