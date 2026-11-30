import { Link } from '../router.jsx';
import Photo from '../components/Photo.jsx';

export default function Article({ article }) {
  return (
    <article className="article">
      <div className="page-head">
        <p className="eyebrow">{article.kind}</p>
        <h1>{article.title}</h1>
        <p className="lead">{article.intro}</p>
      </div>
      <Photo photo={article.photo} ratio={[16, 10]} className="feature" sizes="(max-width: 760px) 92vw, 720px" />
      {article.sections.map(([title, text]) => (
        <section key={title}>
          <h2>{title}</h2>
          <p>{text}</p>
        </section>
      ))}
      <Link className="text-link" to="/#journal">Back to the journal</Link>
    </article>
  );
}
