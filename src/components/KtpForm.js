"use client";

import { useState } from 'react';
import { isValidNik } from '../lib/parseKtp.mjs';

const FIELDS = [
  { key: 'nik', label: 'NIK', inputMode: 'numeric' },
  { key: 'name', label: 'Nama' },
  { key: 'birth', label: 'TTL' },
  { key: 'gender', label: 'Jenis Kelamin' },
];

const KtpForm = ({ fields, onChange }) => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    // Connect your own backend here. `fields` is personal data: send it over
    // HTTPS in a POST body, never in the URL, and don't log it.
    setSubmitted(true);
  };

  const handleChange = (key, value) => {
    setSubmitted(false);
    onChange({ ...fields, [key]: value });
  };

  return (
    <form className="ktp-form" onSubmit={handleSubmit} autoComplete="off">
      {FIELDS.map(({ key, label, inputMode }) => (
        <div key={key}>
          <label htmlFor={`ktp-${key}`}>{label}:</label>
          <input
            id={`ktp-${key}`}
            type="text"
            inputMode={inputMode}
            value={fields[key]}
            onChange={(event) => handleChange(key, event.target.value)}
          />
        </div>
      ))}
      {fields.nik && !isValidNik(fields.nik) && (
        <p className="error">A NIK has 16 digits. Check it against the card.</p>
      )}
      <button type="submit">Register</button>
      {submitted && <p role="status">This is a demo, so nothing was sent or saved.</p>}
    </form>
  );
};

export default KtpForm;
