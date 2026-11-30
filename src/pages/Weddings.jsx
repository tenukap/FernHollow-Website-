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
    <>
      <section className="split">
        <div className="page-head">
          <p className="eyebrow">Weddings &amp; events</p>
          <h1>For days that gather people.</h1>
          <p className="lead">Flowers planned around your place, your colours and the season.</p>
          <Link className="btn" to="/enquire?occasion=Wedding">Tell us about your day</Link>
        </div>
        <Bouquet seed={88} count={18} colors={[palette.cream, palette.coral, palette.pink]} />
      </section>
      <ul className="grid two">
        {offers.map(([title, text]) => (
          <li key={title} className="card pad">
            <h2>{title}</h2>
            <p>{text}</p>
          </li>
        ))}
      </ul>
      <section className="band">
        <h2 className="section-title">How it works</h2>
        <ol className="steps">
          {steps.map(([title, text]) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
