function createBoard() {
  let board = [
    ["", "", ""],
    ["", "", ""],
    ["", "", ""],
  ];

  const clearBoard = () => board = [
    ["", "", ""],
    ["", "", ""],
    ["", "", ""],
  ];

  const mark = (name, row, column) => {
    if (board[row][column] === "") {
      board[row][column] = name;
      return true;
    }
    return false;
  };

  const checkBoard = (mark) => {
    if (
      // row check
      (board[0][0] === mark && board[0][1] === mark && board[0][2] === mark) ||
      (board[1][0] === mark && board[1][1] === mark && board[1][2] === mark) ||
      (board[2][0] === mark && board[2][1] === mark && board[2][2] === mark) ||
      // column check
      (board[0][0] === mark && board[1][0] === mark && board[2][0] === mark) ||
      (board[0][1] === mark && board[1][1] === mark && board[2][1] === mark) ||
      (board[0][2] === mark && board[1][2] === mark && board[2][2] === mark) ||
      // diagonal check
      (board[0][0] === mark && board[1][1] === mark && board[2][2] === mark) ||
      (board[2][0] === mark && board[1][1] === mark && board[0][2] === mark)
    ) {
      return true;
    } else {
      return false;
    }
  };

  const printBoard = () => console.log(board);

  return { mark, printBoard, checkBoard, clearBoard };
}

function GameController(playerOne = "player one", playerTwo = "player two") {
  board = createBoard();
  const players = [
    {
      name: playerOne,
      mark: "X",
    },
    {
      name: playerTwo,
      mark: "O",
    },
  ];

  let currentPlayer = players[0];

  const switchTurn = () =>
    (currentPlayer =
      currentPlayer === players[0]
        ? (currentPlayer = players[1])
        : (currentPlayer = players[0]));

  const playRound = (row, col) => {
    if (board.mark(currentPlayer.mark, row, col) === true) {
      if (board.checkBoard(currentPlayer.mark)) {
        console.log(`${currentPlayer.name} wins!`);
        board.printBoard();
        board.clearBoard();
      } else {
        switchTurn();
        board.printBoard();
      }
    }
  };

  return { playRound };
}

const game = GameController();
