import { useState } from 'react';
import Bouquet from '../components/Bouquet.jsx';
import { arrangements, occasions } from '../data/arrangements.js';
import { Link } from '../router.jsx';

export default function Flowers() {
  const [filter, setFilter] = useState('All');
  const shown = arrangements.filter((a) => filter === 'All' || a.occasion === filter);

  return (
    <>
      <section className="page-head">
        <p className="eyebrow">The collection</p>
        <h1>Gathered for the moment.</h1>
        <p className="lead">Six starting points. Each one shifts with what is in season.</p>
      </section>
      <div className="filters" role="group" aria-label="Filter by occasion">
        {occasions.map((o) => (
          <button key={o} className="chip" aria-pressed={filter === o} onClick={() => setFilter(o)}>{o}</button>
        ))}
      </div>
      <ul className="grid">
        {shown.map((a) => (
          <li key={a.id} className="card">
            <Bouquet seed={a.seed} colors={a.colors} />
            <div className="card-body">
              <p className="eyebrow">{a.occasion}</p>
              <h2>{a.name}</h2>
              <p>{a.note}</p>
              <Link className="text-link" to={`/enquire?arrangement=${a.id}`}>
                Enquire about {a.name}
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
