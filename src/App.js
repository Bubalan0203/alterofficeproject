import React, { useState } from 'react';
import AddEvents from './components/AddEvents';
import Viewevents from './components/ViewEvents';

function App() {
  const [showAddEvent, setShowAddEvent] = useState(false);

  const handleToggle = () => {
    setShowAddEvent(prev => !prev); // toggles the visibility
  };

  return (
    <div className="App">
      <h1 style={{ textAlign: 'left' }}>Events</h1>
      <p>Manage your events and inventories</p>

      <button onClick={handleToggle}>
        {showAddEvent ? 'Back to Events' : 'Add Event'}
      </button>

      {showAddEvent && <AddEvents />}

      <Viewevents />
    </div>
  );
}

export default App;
