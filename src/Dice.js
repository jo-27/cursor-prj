import React, { useState } from 'react';
import './Dice.css';

function Dice({ player, isActive, onRollDice }) {
  const [diceValue, setDiceValue] = useState(null);
  const [isRolling, setIsRolling] = useState(false);

  const rollDice = () => {
    if (!isActive || isRolling) return;
    setIsRolling(true);
    // Simulate rolling animation with random values
    let rollCount = 0;
    const rollInterval = setInterval(() => {
      setDiceValue(Math.floor(Math.random() * 6) + 1);
      rollCount++;
      if (rollCount >= 10) {
        clearInterval(rollInterval);
        const finalValue = Math.floor(Math.random() * 6) + 1;
        setDiceValue(finalValue);
        setIsRolling(false);
        onRollDice(finalValue);
      }
    }, 100);
  };

  return (
    <div className={`dice-container${isActive ? ' active' : ''}`} style={{ minWidth: 0, flex: 1, maxWidth: 180 }}>
      <h3 style={{ color: player === 1 ? '#007bff' : '#ff3b3b', fontWeight: 700, fontSize: 16, marginBottom: 6 }}>
        Player {player} {player === 1 ? '🔵' : '🔴'}
      </h3>
      <div className="dice-display">
        {diceValue !== null ? (
          <div className={`dice ${isRolling ? 'rolling' : ''}`}>{diceValue}</div>
        ) : (
          <div className="dice empty">?</div>
        )}
      </div>
      <button
        className="roll-button"
        onClick={rollDice}
        disabled={!isActive || isRolling}
        style={isActive ? { boxShadow: '0 0 0 2px #007bff55' } : { opacity: 0.7 }}
      >
        {isRolling ? 'Rolling...' : isActive ? 'Roll Dice' : 'Wait...'}
      </button>
      {isActive && !isRolling && <div style={{ marginTop: 4, color: '#007bff', fontWeight: 600, fontSize: 12 }}>Your turn!</div>}
    </div>
  );
}

export default Dice;