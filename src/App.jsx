import React from 'react';
import CharacterCounter from './components/CharacterCounter';
import './index.css';

function App() {
  return (
    <div className="container">
      <CharacterCounter 
        maxLength={500} 
        placeholder="Start typing your story..." 
        label="Live Editor" 
      />
    </div>
  );
}

export default App;
