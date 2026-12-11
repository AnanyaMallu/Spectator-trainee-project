import React from 'react';

// The "Log a Spot" bar: pick who spotted, pick who got spotted, click SPOT!
function Spotbox({ sources, onSpot }) {
  const [spotterId, setSpotterId] = React.useState('');
  const [spottedId, setSpottedId] = React.useState('');

  function handleSpot() {
    if (!spotterId || !spottedId) {
      alert('Pick both people first!');
      return;
    }
    if (spotterId === spottedId) {
      alert("You can't spot yourself!");
      return;
    }
    
    onSpot(Number(spotterId), Number(spottedId));
    setSpotterId('');
    setSpottedId('');
  }

  return (
    <div className="spot-box">
      {/* Reads like a sentence: [someone] spotted [someone]! */}
      <select value={spotterId} onChange={(e) => setSpotterId(e.target.value)}>
        <option value="">Pick someone</option>
        {sources.map((s) => (
          <option key={s.id} value={s.id}>{s.name}</option>
        ))}
      </select>

      <p className="spot-word">spotted</p>

      <select value={spottedId} onChange={(e) => setSpottedId(e.target.value)}>
        <option value="">Pick someone</option>
        {sources.map((s) => (
          <option key={s.id} value={s.id}>{s.name}</option>
        ))}
      </select>

      <button onClick={handleSpot}>SPOT!</button>
    </div>
  );
}

export default Spotbox;
