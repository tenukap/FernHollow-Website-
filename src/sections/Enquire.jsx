import { useEffect, useState } from 'react';
import { arrangements } from '../data/arrangements.js';
import { useRoute } from '../router.jsx';

const kinds = ['Bouquet', 'Wedding', 'Event', 'Something else'];

// Demo only: nothing is sent or stored. To make this real, send \`values\`
// to a form service or your own API inside submit().
export default function Enquire() {
  const route = useRoute();
  const [values, setValues] = useState({ name: '', email: '', occasion: 'Bouquet', date: '', message: '' });
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);

  // "Enquire about ..." links add to the address; fill the form without losing what was typed
  useEffect(() => {
    const params = new URLSearchParams(route.search);
    const picked = arrangements.find((a) => a.id === params.get('arrangement'));
    const asked = params.get('occasion');
    if (!picked && !kinds.includes(asked)) return;
    setValues((v) => ({
      ...v,
      occasion: picked ? 'Bouquet' : asked,
      message: picked ? `I would like to ask about the ${picked.name} arrangement.` : v.message,
    }));
    setErrors({});
    setDone(false);
  }, [route]);

  const set = (key) => (e) => setValues({ ...values, [key]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const found = {};
    if (!values.name.trim()) found.name = 'Enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) found.email = 'Enter a valid email address.';
    if (!values.message.trim()) found.message = 'Tell us a little about what you need.';
    setErrors(found);
    if (Object.keys(found).length === 0) setDone(true);
  };

  const field = (key, label, input) => (
    <div className="field">
      <label htmlFor={key}>{label}</label>
      {input}
      {errors[key] && <p className="error" id={`${key}-error`}>{errors[key]}</p>}
    </div>
  );
  const props = (key) => ({
    id: key,
    value: values[key],
    onChange: set(key),
    'aria-invalid': Boolean(errors[key]),
    'aria-describedby': errors[key] ? `${key}-error` : undefined,
  });

  return (
    <section id="enquire" className="section enquire">
      <div className="page-head">
        <p className="eyebrow">Enquire</p>
        <h2 className="title">Tell us what you need.</h2>
        <p className="lead">This is a demo form. Nothing you type is sent or saved.</p>
      </div>
      {done ? (
        <div className="card pad" role="status">
          <h3>Demo complete</h3>
          <p>
            The form works, but this is a concept site, so your enquiry about
            “{values.occasion.toLowerCase()}” was not sent to anyone.
          </p>
          <button className="btn" onClick={() => setDone(false)}>Edit the form</button>
        </div>
      ) : (
        <form className="card pad" onSubmit={submit} noValidate>
          {field('name', 'Your name', <input {...props('name')} autoComplete="off" />)}
          {field('email', 'Email', <input {...props('email')} type="email" autoComplete="off" />)}
          {field('occasion', 'What is it for?', (
            <select {...props('occasion')}>
              {kinds.map((k) => <option key={k}>{k}</option>)}
            </select>
          ))}
          {field('date', 'Date (optional)', <input {...props('date')} type="date" />)}
          {field('message', 'Message', <textarea {...props('message')} rows="5" />)}
          <button className="btn" type="submit">Try the enquiry</button>
        </form>
      )}
    </section>
  );
}
