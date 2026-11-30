import Bouquet from '../components/Bouquet.jsx';
import { palette } from '../data/arrangements.js';
import { Link } from '../router.jsx';

const offers = [
  ['The wedding party', 'Bridal bouquets, bridesmaid posies and buttonholes in one palette.'],
  ['The ceremony', 'Arches, aisle flowers and arrangements that frame the vows.'],
  ['The celebration', 'Table centres, welcome pieces and flowers for the cake table.'],
  ['Gatherings and brands', 'Launches, dinners and workplace events, sized to the room.'],
];
const steps = [
  ['Talk', 'Tell us the date, place, guest count and the mood you have in mind.'],
  ['Shape', 'We suggest a palette and a list of pieces, with a quote to match.'],
  ['Confirm', 'We agree the plan and note the flowers that matter most to you.'],
  ['Flower the day', 'We prepare, deliver and set up at the venue.'],
];

export default function Weddings() {
  return (
    <section id="weddings" className="section">
      <div className="split">
        <div className="page-head">
          <p className="eyebrow">Weddings &amp; events</p>
          <h2 className="title">For days that gather people.</h2>
          <p className="lead">Flowers planned around your place, your colours and the season.</p>
          <Link className="btn" to="/?occasion=Wedding#enquire">Tell us about your day</Link>
        </div>
        <Bouquet seed={88} count={18} colors={[palette.cream, palette.coral, palette.pink]} />
      </div>
      <ul className="grid two">
        {offers.map(([title, text]) => (
          <li key={title} className="card pad">
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ul>
      <div className="band">
        <h3 className="sub-title">How it works</h3>
        <ol className="steps">
          {steps.map(([title, text]) => (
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
