import React from 'react';
import { useOutletContext } from 'react-router-dom';
import CompareCities from '../components/CompareCities';

export default function Compare() {
  const { units } = useOutletContext();
  return (
    <div className="page">
      <h2>Compare Cities</h2>
      <div className="card">
        <CompareCities units={units} />
      </div>
    </div>
  );
}
