import React, { useState } from 'react';

const CharacterCounter = ({ maxLength = 280, placeholder = "What's on your mind?", label = "Message" }) => {
  const [text, setText] = useState('');

  const characterCount = text.length;
  const wordCount = text.trim() === '' ? 0 : text.trim().split(/\s+/).length;
  const percentage = Math.min((characterCount / maxLength) * 100, 100);

  const getStatusClass = () => {
    if (characterCount >= maxLength) return 'danger';
    if (characterCount >= maxLength * 0.8) return 'warning';
    return '';
  };

  const handleTextChange = (e) => {
    const newText = e.target.value;
    if (newText.length <= maxLength) {
      setText(newText);
    }
  };

  return (
    <div className="card">
      <div className="header">
        <h1>Live Character Counter</h1>
        <p>Type below to see the magic happen in real-time.</p>
      </div>

      <div className="textarea-wrapper">
        <textarea
          placeholder={placeholder}
          value={text}
          onChange={handleTextChange}
          spellCheck="false"
        />
      </div>

      <div className="progress-bar">
        <div 
          className={`progress-fill ${getStatusClass()}`} 
          style={{ width: `${percentage}%` }}
        />
      </div>

      <div className="counter-container">
        <div className="stats">
          <div className="stat-item">
            <span className="stat-label">Characters</span>
            <span className={`stat-value ${getStatusClass()}`}>
              {characterCount} / {maxLength}
            </span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Words</span>
            <span className="stat-value">{wordCount}</span>
          </div>
        </div>
        
        <div className="stat-item" style={{ alignItems: 'flex-end' }}>
          <span className="stat-label">Remaining</span>
          <span className={`stat-value ${getStatusClass()}`}>
            {maxLength - characterCount}
          </span>
        </div>
      </div>
    </div>
  );
};

export default CharacterCounter;
