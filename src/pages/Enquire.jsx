import { useState } from 'react';
import { arrangements } from '../data/arrangements.js';

const kinds = ['Bouquet', 'Wedding', 'Event', 'Something else'];

// Demo only: nothing is sent or stored. To make this real, send \`values\`
// to a form service or your own API inside submit().
export default function Enquire() {
  const params = new URLSearchParams(window.location.search);
  const picked = arrangements.find((a) => a.id === params.get('arrangement'));
  const asked = params.get('occasion');

  const [values, setValues] = useState({
    name: '',
    email: '',
    occasion: kinds.includes(asked) ? asked : 'Bouquet',
    date: '',
    message: picked ? `I would like to ask about the ${picked.name} arrangement.` : '',
  });
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);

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
    <div className="enquire">
      <div className="page-head">
        <p className="eyebrow">Enquire</p>
        <h1>Tell us what you need.</h1>
        <p className="lead">This is a demo form. Nothing you type is sent or saved.</p>
      </div>
      {done ? (
        <div className="card pad" role="status">
          <h2>Demo complete</h2>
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
    </div>
  );
}
