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
    if (board[index] === "") {
      const footer = document.querySelector("footer");
      footer.innerText = "";

      board[index] = name;
      return true;
    }
    return false;
  };

  const updateBoard = () => {
    const buttons = document.querySelectorAll("button");
    for (let i = 1; i < buttons.length; i++) {
        buttons[i].innerText = board[i-1];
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

function GameController(playerOne = "Player One", playerTwo = "Player Two") {
  board = createBoard();

  const gameboard = document.querySelector(".gameboard");
  for (let i = 0; i < 9; i++) {
    const btn = document.createElement("button");
    gameboard.appendChild(btn);
  }

  const header = document.querySelector("header");
  const restart = document.createElement("button");
  restart.innerHTML = "Restart";
  restart.addEventListener('click', () => {
    board.clearBoard();
    board.updateBoard();
  });

  header.appendChild(restart);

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

  const switchTurn = () => {
    (currentPlayer = currentPlayer === players[0] ? (currentPlayer = players[1]) : (currentPlayer = players[0]));
  };

  const playRound = (index) => {
    if (board.mark(currentPlayer.mark, index) === true) {
        board.updateBoard();
      if (board.checkBoard(currentPlayer.mark)) {
        const footer = document.querySelector("footer");
        footer.innerText = `${currentPlayer.name} wins!`;
        board.clearBoard();
      } else {
        switchTurn();
      }
    }
  };
  

  return { playRound };
}

const start = document.querySelector("#start");
start.addEventListener('click', () => {
    const form = document.querySelector("form");
    const game = GameController(form.elements[0].value, form.elements[1].value);

    form.innerHTML = "";

    const buttons = document.querySelectorAll("button");
    for (let i = 1; i < buttons.length; i++) {
        buttons[i].addEventListener('click', () => {
            game.playRound(i-1);
        });
}
});
