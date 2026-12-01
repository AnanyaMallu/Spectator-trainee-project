import React from 'react';
import './App.css';
import Logo from './Logo.js';
import Title from './Title.js';
import Inputbox from './Inputbox.js';
import Outputbox from './Outputbox.js';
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

  return (
    <>
      <Logo />
      <Title />
      <Inputbox onAdd={addSource} />
      {sources.map((source, i) => (
        <Outputbox
          key={source.id}
          index={i + 1}
          name={source.name}
          email={source.email}
          onDelete={() => deleteSource(source.id)}
        />
      ))}
    </>
  );
}

export default App;
