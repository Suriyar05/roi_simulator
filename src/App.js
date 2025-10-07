
import React, { useState, useEffect } from 'react';
import ScenarioForm from './ScenarioForm';
import ScenarioList from './ScenarioList';
import ReportGenerator from './ReportGenerator';

function App() {
  const [scenarios, setScenarios] = useState([]);

  // Fetch saved scenarios on component mount
  useEffect(() => {
    fetch('/scenarios')
      .then((res) => res.json())
      .then((data) => setScenarios(data));
  }, []);

  return (
    <div className="container">
      <h1>Invoicing ROI Simulator</h1>
      <ScenarioForm setScenarios={setScenarios} />
      <ScenarioList scenarios={scenarios} />
      <ReportGenerator />
    </div>
  );
}

export default App;
