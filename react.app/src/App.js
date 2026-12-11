import React from 'react';
import './App.css';
import Logo from './Logo.js';
import Title from './Title.js';
import Inputbox from './Inputbox.js';
import Outputbox from './Outputbox.js';
import Spotbox from './Spotbox.js';
import axios from 'axios';

function App() {
  const [sources, setSources] = React.useState([]);

  React.useEffect(() => {
    axios.get('http://localhost:8000/all')
      .then((response) => setSources(response.data))
      .catch(err => console.error('Fetch error:', err));
  }, []);

  function addSource(name, email) {
    const payload = { name: name, email: email };
    axios.post('http://localhost:8000/create', payload)
      .then(({ data }) => {
        setSources(prev => [...prev, { id: data.id, name: data.name, email: data.email }]);
      })
      .catch(err => console.error('Add error:', err));
  }

  function deleteSource(idToDelete) {
    axios.delete(`http://localhost:8000/delete/${idToDelete}`)
      .then(() => {
        setSources(prev => prev.filter((source) => source.id !== idToDelete));
      })
      .catch(err => console.error('Delete error:', err));
  }

  // ---------- NEW: SpecSpotted ----------
  // FRONTEND-ONLY for now: this changes the numbers on screen but
  // doesn't save them. Refreshing the page resets everything.
  // Once the backend has a /spot endpoint, we'll swap this out.
  function logSpot(spotterId, spottedId) {
    setSources(prev => prev.map((source) => {
      if (source.id === spotterId) {
        return { ...source, spots: (source.spots ?? 0) + 1 };
      }
      if (source.id === spottedId) {
        return { ...source, times_spotted: (source.times_spotted ?? 0) + 1 };
      }
      return source;
    }));
  }

  //Find the highest number of spots and times_spotted
  const maxSpots = Math.max(0, ...sources.map(s => s.spots ?? 0));
  const maxSpotted = Math.max(0, ...sources.map(s => s.times_spotted ?? 0));

  return (
    <>
      <Logo />
      <Title />
      <Inputbox onAdd={addSource} />
      <Spotbox sources={sources} onSpot={logSpot} />
      {sources.map((source, i) => {
        const spots = source.spots ?? 0;
        const timesSpotted = source.times_spotted ?? 0;
        return (
          <Outputbox
            key={source.id}
            index={i + 1}
            name={source.name}
            email={source.email}
            spots={spots}
            timesSpotted={timesSpotted}
            hasCrown={maxSpots > 0 && spots === maxSpots}
            hasBinoculars={maxSpotted > 0 && timesSpotted === maxSpotted}
            onDelete={() => deleteSource(source.id)}
          />
        );
      })}
    </>
  );
}

export default App;
