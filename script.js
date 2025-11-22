const playerFactory = ((name, mark) => {
  const players = new Array();

  // We don't create players from JS because the game
  // is designed for 2 players. Could extend this

  // TODO: Should sync the name with the HTML editable text
  const createPlayer = (name, mark) => {
    id = crypto.randomUUID();
    newPlayer = { name, id, mark };
    if (players.some((p) => p.mark == mark)) {
      console.error(`Player for mark '${mark}' already exists`);
      return undefined;
    }
    players.push(newPlayer);
    return newPlayer;
  };

  const getPlayerMark = (turn) => {
    return players[turn % players.length].mark;
  };

  const markWinner = (mark) => {
    document
      .querySelector(`#players > span[data-mark="${mark}"]`)
      .classList.add("winner");
  };

  const clearWinner = () => {
    document
      .querySelectorAll("#players > *")
      .forEach((e) => e.classList.remove("winner"));
  };

  return { createPlayer, getPlayerMark, markWinner, clearWinner };
})();

const board = (() => {
  let boardData = Array.from({ length: 3 }, () => new Array(3).fill(-1));

  let currentTurn = 0;

  const addMark = (x, y, mark) => {
    boardData[x][y] = mark;
    document.querySelector(
      `.board-cell[data-row="${x}"][data-col="${y}"] > p`
    ).textContent = mark;
  };
  const checkScore = () => {
    // TODO: Optimize search e.g. based on last move only
    // Rows
    for (let i = 0; i < 3; i++) {
      if (
        boardData[i][0] !== -1 &&
        boardData[i][0] === boardData[i][1] &&
        boardData[i][0] === boardData[i][2]
      ) {
        document
          .querySelectorAll(`.board-cell[data-row="${i}"]`)
          .forEach((e) => e.classList.add("winner"));
        return boardData[i][0];
      }
    }
    // Cols
    for (let i = 0; i < 3; i++) {
      if (
        boardData[0][i] !== -1 &&
        boardData[1][i] === boardData[0][i] &&
        boardData[2][i] === boardData[0][i]
      ) {
        document
          .querySelectorAll(`.board-cell[data-col="${i}"]`)
          .forEach((e) => e.classList.add("winner"));
        return boardData[0][i];
      }
    }
    // Diagonal
    if (
      boardData[0][0] !== -1 &&
      boardData[0][0] === boardData[1][1] &&
      boardData[0][0] === boardData[2][2]
    ) {
      document
        .querySelector(".board-cell[data-row='0'][data-col='0']")
        .classList.add("winner");
      document
        .querySelector(".board-cell[data-row='1'][data-col='1']")
        .classList.add("winner");
      document
        .querySelector(".board-cell[data-row='2'][data-col='2']")
        .classList.add("winner");
      return boardData[0];
    }
    // Reverse diagonal
    if (
      boardData[0][2] !== -1 &&
      boardData[0][2] === boardData[1][1] &&
      boardData[0][2] === boardData[2][0]
    ) {
      document
        .querySelector(".board-cell[data-row='0'][data-col='2']")
        .classList.add("winner");
      document
        .querySelector(".board-cell[data-row='1'][data-col='1']")
        .classList.add("winner");
      document
        .querySelector(".board-cell[data-row='2'][data-col='0']")
        .classList.add("winner");
      return boardData[0][2];
    }
    return -1;
  };
  const reset = () => {
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        boardData[i][j] = -1;
        document.querySelector(
          `.board-cell[data-row="${i}"][data-col="${j}"] > p`
        ).textContent = null;
      }
    }
    currentTurn = 0;
    draw();
    playerFactory.clearWinner();
  };
  const draw = () => {
    let boardElem = document.getElementById("board");
    boardElem.replaceChildren();
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        let cellElem = document.createElement("div");
        cellElem.classList.add("board-cell");
        cellElem.dataset.row = i;
        cellElem.dataset.col = j;
        cellElem.append(document.createElement("p"));

        cellElem.addEventListener("click", (event) => {
          if (boardData[i][j] !== -1 || currentTurn < 0) {
            return;
          }
          addMark(i, j, playerFactory.getPlayerMark(currentTurn++));
          let winnerMark = checkScore();
          if (winnerMark !== -1) {
            currentTurn = -1;
            playerFactory.markWinner(winnerMark);
          }
        });

        boardElem.append(cellElem);
      }
    }
  };

  return { draw, addMark, checkScore, reset };
})();

const game = (() => {
  playerFactory.createPlayer("A", "X");
  playerFactory.createPlayer("B", "O");
  board.draw();
})();

game;
