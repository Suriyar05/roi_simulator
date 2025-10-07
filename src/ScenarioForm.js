// src/ScenarioForm.js

import React, { useState } from 'react';
import './ScenarioForm.css';  // Import CSS for styling

function ScenarioForm({ setScenarios }) {
  const [formData, setFormData] = useState({
    scenario_name: '',
    monthly_invoice_volume: 0,
    ap_staff: 0,
    hours_per_invoice: 0,
    hourly_wage: 0,
    error_rate_manual: 0,
    error_cost_per_error: 0,
    time_horizon_months: 0,
    one_time_cost: 0,
  });

  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

 const handleSubmit = (e) => {
  e.preventDefault();
  setLoading(true);

  // Call backend to simulate results
  fetch('http://localhost:5000/simulate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData),
  })
    .then((res) => res.json())
    .then((data) => {
      setResults(data);
      setLoading(false);

      // Save scenario
      fetch('http://localhost:5000/scenarios', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          scenario_name: formData.scenario_name,
          inputs: formData,
          results: data,
        }),
      })
        .then((res) => res.json())
        .then((savedScenario) => {
          setScenarios((prev) => [...prev, savedScenario]);
        });
    })
    .catch(() => {
      setLoading(false);
      alert('Error calculating ROI. Please try again.');
    });
};


  return (
    <div className="form-container">
      <h2>Enter Scenario</h2>

      <form onSubmit={handleSubmit}>
        <label htmlFor="scenario_name">Scenario Name</label>
        <input
          type="text"
          name="scenario_name"
          value={formData.scenario_name}
          onChange={handleInputChange}
          placeholder="Enter scenario name"
          required
        />

        <label htmlFor="monthly_invoice_volume">Monthly Invoice Volume</label>
        <input
          type="number"
          name="monthly_invoice_volume"
          value={formData.monthly_invoice_volume}
          onChange={handleInputChange}
          placeholder="Enter monthly invoice volume"
          required
        />

        <label htmlFor="ap_staff">Number of AP Staff</label>
        <input
          type="number"
          name="ap_staff"
          value={formData.ap_staff}
          onChange={handleInputChange}
          placeholder="Enter number of AP staff"
          required
        />

        <label htmlFor="hours_per_invoice">Average Hours per Invoice</label>
        <input
          type="number"
          step="0.01"
          name="hours_per_invoice"
          value={formData.hours_per_invoice}
          onChange={handleInputChange}
          placeholder="Enter hours per invoice"
          required
        />

        <label htmlFor="hourly_wage">Hourly Wage</label>
        <input
          type="number"
          name="hourly_wage"
          value={formData.hourly_wage}
          onChange={handleInputChange}
          placeholder="Enter hourly wage"
          required
        />

        <label htmlFor="error_rate_manual">Manual Error Rate (%)</label>
        <input
          type="number"
          name="error_rate_manual"
          value={formData.error_rate_manual}
          onChange={handleInputChange}
          placeholder="Enter manual error rate"
          required
        />

        <label htmlFor="error_cost_per_error">Error Cost per Error</label>
        <input
          type="number"
          name="error_cost_per_error"
          value={formData.error_cost_per_error}
          onChange={handleInputChange}
          placeholder="Enter error cost per error"
          required
        />

        <label htmlFor="time_horizon_months">Time Horizon (Months)</label>
        <input
          type="number"
          name="time_horizon_months"
          value={formData.time_horizon_months}
          onChange={handleInputChange}
          placeholder="Enter time horizon in months"
          required
        />

        <label htmlFor="one_time_cost">One-Time Implementation Cost</label>
        <input
          type="number"
          name="one_time_cost"
          value={formData.one_time_cost}
          onChange={handleInputChange}
          placeholder="Enter one-time implementation cost"
        />

        <button type="submit" disabled={loading}>
          {loading ? 'Calculating...' : 'Submit'}
        </button>
      </form>

      {results && (
        <div className="results">
          <h3>Results</h3>
          <p>Monthly Savings: ${results.monthly_savings}</p>
          <p>Payback Period: {results.payback_period_months} months</p>
          <p>ROI: {results.roi_percentage}%</p>
        </div>
      )}
    </div>
  );
}

export default ScenarioForm;
