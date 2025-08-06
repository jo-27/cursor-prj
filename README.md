# Snake and Ladder Game

A modern, interactive Snake and Ladder game built with React.

## Features
- 10x10 board with numbered cells (1-100)
- Two players with colored tokens (P1: blue, P2: red)
- Roll dice to move, with turn-based play
- Snakes and ladders logic (can be toggled in code)
- Victory detection and restart option
- Responsive, modern UI

## Setup

1. **Clone the repository**
   ```sh
   git clone <your-repo-url>
   cd <project-folder>
   ```
2. **Install dependencies**
   ```sh
   npm install
   ```
3. **Start the development server**
   ```sh
   npm start
   ```
   The app will run at [http://localhost:3000](http://localhost:3000).

## Usage
- Click the "Roll Dice" button on your turn to move your token.
- If you land on a snake or ladder, you will automatically move to the corresponding cell.
- The first player to reach cell 100 wins!
- Click "Restart Game" to play again.

## Customization
- You can enable or disable the visual snakes and ladders in `Board.js`.
- Adjust board size and styles in `Board.css`.

## License
This project is open source and free to use.