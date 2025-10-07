// src/ScenarioList.js

import React from 'react';

function ScenarioList({ scenarios }) {
  const handleDelete = (id) => {
    fetch(`/scenarios/${id}`, { method: 'DELETE' })
      .then(() => {
        // Remove deleted scenario from the list
        alert('Scenario deleted');
      })
      .catch((error) => {
        alert('Error deleting scenario');
      });
  };

  return (
    <div className="scenario-list">
      <h2>Saved Scenarios</h2>
      <ul>
        {scenarios.map((scenario) => (
          <li key={scenario.id}>
            <span>{scenario.scenario_name}</span>
            <button onClick={() => handleDelete(scenario.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ScenarioList;
