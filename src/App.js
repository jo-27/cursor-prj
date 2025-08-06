import React, { useState } from 'react';
import Board from './Board';
import Dice from './Dice';

function App() {
  const [player1Position, setPlayer1Position] = useState(1);
  const [player2Position, setPlayer2Position] = useState(1);
  const [currentPlayer, setCurrentPlayer] = useState(1);
  const [winner, setWinner] = useState(null);

  // Define snakes and ladders (same as in Board component)
  const snakes = {
    16: 6,
    48: 30,
    79: 19,
    93: 68,
    95: 24,
    97: 76
  };

  const ladders = {
    2: 38,
    7: 14,
    8: 31,
    15: 26,
    28: 84,
    21: 42,
    36: 44,
    51: 67,
    71: 91,
    78: 98,
    87: 94
  };

  const handleRollDice = (diceValue, player) => {
    if (winner) return; // Prevent moves after win
    if (player === 1) {
      let newPosition = player1Position + diceValue;
      if (newPosition > 100) {
        newPosition = player1Position;
      } else {
        if (snakes[newPosition]) {
          newPosition = snakes[newPosition];
        } else if (ladders[newPosition]) {
          newPosition = ladders[newPosition];
        }
      }
      setPlayer1Position(newPosition);
      if (newPosition === 100) {
        setWinner(1);
        return;
      }
    } else {
      let newPosition = player2Position + diceValue;
      if (newPosition > 100) {
        newPosition = player2Position;
      } else {
        if (snakes[newPosition]) {
          newPosition = snakes[newPosition];
        } else if (ladders[newPosition]) {
          newPosition = ladders[newPosition];
        }
      }
      setPlayer2Position(newPosition);
      if (newPosition === 100) {
        setWinner(2);
        return;
      }
    }
    setCurrentPlayer(currentPlayer === 1 ? 2 : 1);
  };

  const handleRestart = () => {
    setPlayer1Position(1);
    setPlayer2Position(1);
    setCurrentPlayer(1);
    setWinner(null);
  };

  return (
    <div>
      <h1 style={{ textAlign: 'center', margin: '20px 0' }}>Snake and Ladder Game</h1>
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-start', gap: '10px' }}>
        <Dice
          player={1}
          isActive={currentPlayer === 1 && !winner}
          onRollDice={(value) => handleRollDice(value, 1)}
        />
        <Board
          player1Position={player1Position}
          player2Position={player2Position}
        />
        <Dice
          player={2}
          isActive={currentPlayer === 2 && !winner}
          onRollDice={(value) => handleRollDice(value, 2)}
        />
      </div>
      <div style={{ textAlign: 'center', marginTop: '20px' }}>
        <p><strong>Player 1 🔵:</strong> Position {player1Position}</p>
        <p><strong>Player 2 🔴:</strong> Position {player2Position}</p>
      </div>
      {winner && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          background: 'rgba(0,0,0,0.7)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            background: 'white',
            padding: '40px 30px',
            borderRadius: '16px',
            boxShadow: '0 4px 24px rgba(0,0,0,0.2)',
            textAlign: 'center',
            minWidth: '300px'
          }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '20px' }}>
              {winner === 1 ? '🎉 Player 1 (🔵) Wins! 🎉' : '🎉 Player 2 (🔴) Wins! 🎉'}
            </h2>
            <button
              onClick={handleRestart}
              style={{
                padding: '12px 32px',
                fontSize: '1.1rem',
                fontWeight: 'bold',
                background: '#007bff',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                marginTop: '10px'
              }}
            >
              Restart Game
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;