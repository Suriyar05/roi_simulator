// src/ReportGenerator.js

import React, { useState } from 'react';

function ReportGenerator() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGenerateReport = () => {
    setLoading(true);
    fetch(`/report/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, scenario_id: 1 }), // Replace 1 with actual scenario ID
    })
      .then((res) => res.json())
      .then(() => {
        setLoading(false);
        alert('Report sent to your email');
      });
  };

  return (
    <div className="report-generator">
      <h3>Generate Report</h3>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter your email"
        required
      />
      <button onClick={handleGenerateReport} disabled={loading}>
        {loading ? 'Generating Report...' : 'Generate Report'}
      </button>
    </div>
  );
}

export default ReportGenerator;
