import React from 'react';

export default function AnalyticsCards({ stats }) {
  const { total, avgRating, positive, negative } = stats || {};
  return (
    <div className="cards">
      <div className="card small">
        <h3>Total</h3>
        <p>{total ?? 0}</p>
      </div>
      <div className="card small">
        <h3>Avg Rating</h3>
        <p>{avgRating ?? 0}</p>
      </div>
      <div className="card small">
        <h3>Positive (4+)</h3>
        <p>{positive ?? 0}</p>
      </div>
      <div className="card small">
        <h3>Negative (&lt;3)</h3>
        <p>{negative ?? 0}</p>
      </div>
    </div>
  );
}
