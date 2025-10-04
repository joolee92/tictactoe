function createBoard() {
  let board = [
    "", "", "",
    "", "", "",
    "", "", "",
  ];

  const clearBoard = () => board = [
    "", "", "",
    "", "", "",
    "", "", "",
  ];

  const mark = (name, index) => {
    if (index > 8) return false;
    if (board[index] === "") {
      board[index] = name;
      return true;
    }
    return false;
  };

  const updateBoard = () => {
    const buttons = document.querySelectorAll("button");
    for (let i = 0; i < 9; i++) {
        buttons[i].innerText = board[i];
    }
  }

  const checkBoard = (mark) => {
    if (
      // row check
      (board[0] === mark && board[1] === mark && board[2] === mark) ||
      (board[3] === mark && board[4] === mark && board[5] === mark) ||
      (board[6] === mark && board[7] === mark && board[8] === mark) ||
      // column check
      (board[0] === mark && board[3] === mark && board[6] === mark) ||
      (board[1] === mark && board[4] === mark && board[7] === mark) ||
      (board[2] === mark && board[5] === mark && board[8] === mark) ||
      // diagonal check
      (board[0] === mark && board[4] === mark && board[8] === mark) ||
      (board[6] === mark && board[4] === mark && board[2] === mark)
    ) {
      return true;
    } else {
      return false;
    }
  };



  return { mark, updateBoard, checkBoard, clearBoard };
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

  const playRound = (index) => {
    if (board.mark(currentPlayer.mark, index) === true) {
        board.updateBoard();
      if (board.checkBoard(currentPlayer.mark)) {
        console.log(`${currentPlayer.name} wins!`);
        board.clearBoard();
      } else {
        switchTurn();
      }
    }
  };
  

  return { playRound };
}

const game = GameController();

const buttons = document.querySelectorAll("button");
  for (let i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener('click', () => {
        game.playRound(i);
    });
}