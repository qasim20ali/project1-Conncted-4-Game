// variables
let currentPlayer = 1; 
let gameOver = false; // whether the game has ended
// ROW in cells array (0=empty, 1=player1, 2=player2)
let board = [              
  [0,0,0,0,0,0,0],
  [0,0,0,0,0,0,0], 
  [0,0,0,0,0,0,0], 
  [0,0,0,0,0,0,0], 
  [0,0,0,0,0,0,0],
  [0,0,0,0,0,0,0]  
];
//num of rows and columns
const ROWS = 6;
const COLS = 7;

const turnDiv = document.getElementById('turn');   // the turn display
const resetBtn = document.getElementById('reset'); // reset button
const cells = document.querySelectorAll('.cell');  // all cells


// functions

// function to update the turn display
function updateTurn() {
  if (gameOver) return; // don't change message after game ends
  turnDiv.textContent = "Current turn: Player " + currentPlayer;
} 

// reset button event listener
resetBtn.addEventListener('click', function() {
  // reset board array
  board = [
    [0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0]
  ];

  // clear cell inline styles and player classes
  cells.forEach(cell => {
    cell.style.backgroundColor = '';
    cell.classList.remove('player1','player2');
  });

  // reset current player to 1 and update display
  currentPlayer = 1;
  gameOver = false;
  updateTurn();
});

//  bring the index of the column clicked (AI solution)
function getColumnIndex(indicatorEl) {
  const indicators = Array.from(document.querySelectorAll('.first-row .indicator'));
  return indicators.indexOf(indicatorEl);
}

// setup click event listeners on indicators (Ai solution)
function setupIndicators() {
  document.querySelectorAll('.first-row .indicator')
    .forEach(ind => {
      ind.style.cursor = 'pointer';
      ind.addEventListener('click', (e) => {
        const col = getColumnIndex(e.currentTarget);
        placePiece(col); 
              });
    });
} 

setupIndicators();

function findAvailableRow(col) {
  for (let row = ROWS - 1; row >= 0; row--) {
    if (board[row][col] === 0) {
      return row;
    }
  }
  return -1; // column is full
}

function renderCell(row, col, player) {
  const rowsEls = document.querySelectorAll('#board .row');
  const cellEl = rowsEls[row].querySelectorAll('.cell')[col];
  
  // use CSS classes to show player color
  cellEl.classList.remove('player1', 'player2');
  cellEl.classList.add(player === 1 ? 'player1' : 'player2');
}



// replace return with switchTurn function
function switchTurn() {
  currentPlayer = (currentPlayer === 1) ? 2 : 1;
  updateTurn();
}
updateTurn(); 

// this function checks for vertical wins
function checkVertical(player) {
  // will go through each column
    for (let c = 0; c < COLS; c++) {
    // will go through each row in the column only up to ROWS - 4
    for (let r = 0; r <= ROWS - 4; r++) {
      if (
        board[r][c] === player &&
        board[r+1][c] === player &&
        board[r+2][c] === player &&
        board[r+3][c] === player
      ) {
        return true; // if found 4 pcs in a row vertically then wain

              }
    }
  }
  return false; // no win found countnew the game
  }
// this function checks for horizontal wins
function checkHorizontal(player) {
  // will go through each row
  for (let r = 0; r < ROWS; r++) {
    // will go through each column in the row only up to COLS - 4
    for (let c = 0; c <= COLS - 4; c++) {
      if (
        board[r][c] === player &&
        board[r][c+1] === player &&
        board[r][c+2] === player &&
        board[r][c+3] === player
      ) {
        return true; // if found 4 pcs in a row horizontally then wain
              }
    }
  }
  return false; // no win found countnew the game

}

function checkDiagonal(player) { // hint from AI for this function
  // loop through all possible starting positions
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      // check down-right diagonal (↘)
      if (r <= ROWS - 4 && c <= COLS - 4) {
        if (
          board[r][c] === player &&
          board[r+1][c+1] === player &&
          board[r+2][c+2] === player &&
          board[r+3][c+3] === player
        ) {
          return true;
        }
      }
      // check down-left diagonal (↙)
      if (r <= ROWS - 4 && c >= 3) {
        if (
          board[r][c] === player &&
          board[r+1][c-1] === player &&
          board[r+2][c-2] === player &&
          board[r+3][c-3] === player
        ) {
          return true;
        }
      }
    }
  }
  return false; // no diagonal win found
}


// check if player wins
function checkWin(player) {
  return (
    checkHorizontal(player) ||checkVertical(player) || checkDiagonal(player)
  );
}


function placePiece(col) {
  const row = findAvailableRow(col);
  if (row === -1 || gameOver) return; // column full OR game already ended

  board[row][col] = currentPlayer;
  renderCell(row, col, currentPlayer);

  // check win before switching turn
  if (checkWin(currentPlayer)) {
    turnDiv.textContent = "Player " + currentPlayer + " wins!";
    gameOver = true; // stop the game
    return;
  }

  switchTurn();
}
