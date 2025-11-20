import React, { useState } from 'react';
import Records from './Records';

function Home() {
  const [showRecords, setShowRecords] = useState(false);

  const handleShowRecords = () => {
    setShowRecords(true);
  };

  return (
    <div className="page">
      <h2>Student Records</h2>
      {!showRecords ? (
        <button onClick={handleShowRecords} className="show-records-btn">
          Show Records
        </button>
      ) : (
        <Records />
      )}
    </div>
  );
}

export default Home;
