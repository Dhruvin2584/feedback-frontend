import React from 'react';

function formatDate(d) {
  try {
    return new Date(d).toLocaleString();
  } catch {
    return d;
  }
}

export default function FeedbackTable({ feedbacks }) {
  return (
    <div className="card table-card">
      <h2>All Feedbacks</h2>
      <table>
        <thead>
          <tr>
            <th>Name</th><th>Email</th><th>Rating</th><th>Message</th><th>Created At</th>
          </tr>
        </thead>
        <tbody>
          {feedbacks.length === 0 && (
            <tr><td colSpan="5" style={{textAlign:'center'}}>No feedback yet</td></tr>
          )}
          {feedbacks.map(f => (
            <tr key={f._id || f.id}>
              <td>{f.name}</td>
              <td>{f.email}</td>
              <td>{f.rating}</td>
              <td style={{maxWidth: 300}}>{f.message}</td>
              <td>{formatDate(f.createdAt)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
