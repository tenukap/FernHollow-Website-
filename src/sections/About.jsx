import Bouquet from '../components/Bouquet.jsx';
import { palette } from '../data/arrangements.js';

const values = [
  ['Season first', 'The week decides the stems. We design with what looks its best.'],
  ['Room to be wild', 'We let stems bend and open in their own way instead of forcing a tight shape.'],
  ['Less waste', 'We aim to plan carefully and favour materials that can be reused or composted.'],
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="split">
        <div className="page-head">
          <p className="eyebrow">About</p>
          <h2 className="title">Rooted in nature.</h2>
          <p className="lead">
            Fernhollow imagines a flower studio that works the way a valley grows: slowly,
            with the season, and with space for every stem.
          </p>
        </div>
        <Bouquet seed={101} count={16} colors={[palette.lilac, palette.sky, palette.cream]} />
      </div>
      <div className="band">
        <h3 className="sub-title">What we care about</h3>
        <ol className="steps three">
          {values.map(([title, text]) => (
            <li key={title}>
              <h4>{title}</h4>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
