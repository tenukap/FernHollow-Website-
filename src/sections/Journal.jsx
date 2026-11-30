import Photo from '../components/Photo.jsx';
import { articles } from '../data/journal.js';
import { Link } from '../router.jsx';

export default function Journal() {
  return (
    <section id="journal" className="section">
      <div className="page-head">
        <p className="eyebrow">Journal</p>
        <h2 className="title">Notes from the hollow.</h2>
        <p className="lead">Care tips, guides and a little about how we work.</p>
      </div>
      <ul className="grid">
        {articles.map((a) => (
          <li key={a.slug} className="card">
            <Photo photo={a.photo} ratio={[4, 3]} sizes="(max-width: 620px) 92vw, 380px" />
            <div className="card-body">
              <p className="eyebrow">{a.kind}</p>
              <h3>{a.title}</h3>
              <p>{a.intro}</p>
              <Link className="text-link" to={`/journal/${a.slug}`}>Read: {a.title}</Link>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
