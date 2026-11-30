import { useState } from 'react';
import Photo from '../components/Photo.jsx';
import { arrangements, occasions } from '../data/arrangements.js';
import { Link } from '../router.jsx';

export default function Flowers() {
  const [filter, setFilter] = useState('All');
  const shown = arrangements.filter((a) => filter === 'All' || a.occasion === filter);

  return (
    <section id="flowers" className="section">
      <div className="page-head">
        <p className="eyebrow">The collection</p>
        <h2 className="title">Gathered for the moment.</h2>
        <p className="lead">Six starting points. Each one shifts with what is in season.</p>
      </div>
      <div className="filters" role="group" aria-label="Filter by occasion">
        {occasions.map((o) => (
          <button key={o} className="chip" aria-pressed={filter === o} onClick={() => setFilter(o)}>{o}</button>
        ))}
      </div>
      <ul className="grid">
        {shown.map((a) => (
          <li key={a.id} className="card">
            <Photo photo={a.photo} ratio={[4, 5]} sizes="(max-width: 620px) 92vw, 380px" />
            <div className="card-body">
              <p className="eyebrow">{a.occasion}</p>
              <h3>{a.name}</h3>
              <p>{a.note}</p>
              <Link className="text-link" to={`/?arrangement=${a.id}#enquire`}>
                Enquire about {a.name}
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
