import React from 'react';
import './Board.css';

function Board({ player1Position, player2Position }) {
  // Define snakes (start position -> end position)
  const snakes = {
    16: 6,
    48: 30,
    79: 19,
    93: 68,
    95: 24,
    97: 76
  };

  // Define ladders (start position -> end position)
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

  // Create array of numbers from 1 to 100 in reverse order
  // The grid should show 100 at top-left, 91-99 in first row, then 81-90 in second row, etc.
  const createCells = () => {
    const cells = [];
    for (let row = 0; row < 10; row++) {
      for (let col = 0; col < 10; col++) {
        // Calculate cell number: start from 100 and go down row by row
        const cellNumber = 100 - (row * 10 + col);
        // Determine cell type and apply appropriate class
        let cellClass = "board-cell";
        if (snakes[cellNumber]) {
          cellClass += " snake-start";
        } else if (ladders[cellNumber]) {
          cellClass += " ladder-start";
        }
        // Check if players are on this cell
        const playersOnCell = [];
        if (player1Position === cellNumber) {
          playersOnCell.push({ token: 'P1', className: 'player-token player1' });
        }
        if (player2Position === cellNumber) {
          playersOnCell.push({ token: 'P2', className: 'player-token player2' });
        }
        cells.push(
          <div key={cellNumber} className={cellClass}>
            <div className="cell-number">{cellNumber}</div>
            {playersOnCell.length > 0 && (
              <div className="player-tokens">
                {playersOnCell.map((player, index) => (
                  <span key={index} className={player.className}>
                    {player.token}
                  </span>
                ))}
              </div>
            )}
          </div>
        );
      }
    }
    return cells;
  };

  return (
    <div className="board-wrapper" style={{ position: 'relative', width: '100%', height: '100%' }}>
      <div className="board">
        {createCells()}
      </div>
    </div>
  );
}

export default Board;