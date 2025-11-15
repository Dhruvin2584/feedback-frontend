import React, { useEffect, useState } from 'react';
import FeedbackForm from './components/FeedbackForm';
import FeedbackTable from './components/FeedbackTable';
import AnalyticsCards from './components/AnalyticsCards';
import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL;

function App() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [stats, setStats] = useState({ total:0, avgRating:0, positive:0, negative:0 });

  const fetchAll = async () => {
    try {
      const res = await axios.get(API_BASE);
      setFeedbacks(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchStats = async () => {
    try {
      const res = await axios.get(API_BASE + '/stats');
      setStats(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchAll();
    fetchStats();
    // eslint-disable-next-line
  }, []);

  const handleNew = async (payload) => {
    try {
      await axios.post(API_BASE, payload);
      await fetchAll();
      await fetchStats();
    } catch (err) {
      throw err;
    }
  };

  return (
    <div className="app">
      <header>
        <h1>Feedback Dashboard</h1>
      </header>

      <main>
        <div className="left">
          <FeedbackForm onSubmit={handleNew} />
          <AnalyticsCards stats={stats} />
        </div>
        <div className="right">
          <FeedbackTable feedbacks={feedbacks} />
        </div>
      </main>

      <footer>
        <small>Simple, minimal UI • Use MongoDB Atlas for storage</small>
      </footer>
    </div>
  );
}

export default App;
