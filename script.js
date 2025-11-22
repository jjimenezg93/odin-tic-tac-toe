const playerFactory = ((name, markType) => {
  const players = {};
  const createPlayer = (name, markType) => {
    id = crypto.randomUUID();
    newPlayer = { name, id, markType };
    if (markType in players) {
      console.error(`Player with mark type '${markType}' already exists`);
      return undefined;
    }
    players[markType] = newPlayer;
    return newPlayer;
  };
  return createPlayer;
})();

const board = (() => {
  let boardData = new Array(3).fill(new Array(3).fill(-1));
  const addMark = (x, y, mark) => {
    boardData[x][y] = mark;
  };
  const getWinner = () => {
    // TODO: Optimize search e.g. based on last move only
    // Rows
    for (let i = 0; i < 3; i++) {
      if (
        boardData[i][0] !== -1 &&
        boardData[i][0] === boardData[i][1] &&
        boardData[i][0] === boardData[i][2]
      ) {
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
        return boardData[0][i];
      }
    }
    // Diagonal
    if (
      boardData[0][0] !== -1 &&
      boardData[0][0] === boardData[1][1] &&
      boardData[0][0] === boardData[2][2]
    ) {
      return boardData[0];
    }
    // Reverse diagonal
    if (
      boardData[0][2] !== -1 &&
      boardData[0][2] === boardData[1][1] &&
      boardData[0][2] === boardData[2][0]
    ) {
      return boardData[0][2];
    }
    return -1;
  };
  const reset = () => {
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        boardData[i][j] = -1;
      }
    }
  };
  let boardElem = document.getElementById("board");
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      let cellElem = document.createElement("div");
      cellElem.classList.add("board-cell");
      cellElem.dataset.row = i;
      cellElem.dataset.col = j;

      boardElem.append(cellElem);
    }
  }

  return { addMark, getWinner, reset };
})();

const game = (() => {
  playerFactory("A", "X");
  playerFactory("B", "O");
})();

game;
