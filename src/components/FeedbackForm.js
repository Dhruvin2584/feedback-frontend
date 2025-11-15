import React, { useState } from 'react';

export default function FeedbackForm({ onSubmit }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [rating, setRating] = useState(5);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    if (!name.trim() || !message.trim()) {
      setError('Name and message cannot be empty.');
      return;
    }
    setLoading(true);
    try {
      await onSubmit({ name, email, message, rating });
      setName(''); setEmail(''); setMessage(''); setRating(5);
    } catch (err) {
      setError(err?.response?.data?.error || 'Failed to submit');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="card form" onSubmit={submit}>
      <h2>Submit Feedback</h2>
      {error && <div className="error">{error}</div>}
      <label>
        Name *
        <input value={name} onChange={e => setName(e.target.value)} />
      </label>
      <label>
        Email
        <input value={email} onChange={e => setEmail(e.target.value)} />
      </label>
      <label>
        Message *
        <textarea value={message} onChange={e => setMessage(e.target.value)} rows={4} />
      </label>
      <label>
        Rating
        <select value={rating} onChange={e => setRating(parseInt(e.target.value,10))}>
          {[5,4,3,2,1].map(r => <option key={r} value={r}>{r}</option>)}
        </select>
      </label>
      <button type="submit" disabled={loading}>{loading ? 'Sending...' : 'Submit'}</button>
    </form>
  );
}
