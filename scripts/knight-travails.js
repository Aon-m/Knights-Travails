function getKnightMoves(startingPosition = []) {
  const [x, y] = startingPosition;

  const moves = [
    [x + 2, y + 1],
    [x + 2, y - 1],
    [x - 2, y + 1],
    [x - 2, y - 1],
    [x + 1, y + 2],
    [x + 1, y - 2],
    [x - 1, y + 2],
    [x - 1, y - 2],
  ];

  const validMoves = moves.filter(([x, y]) => {
    return x >= 0 && x <= 7 && y >= 0 && y <= 7;
  });

  return validMoves;
}

function knightMoves(start, end) {
  let queue = [[start]];

  while (queue.length > 0) {
    const path = queue.shift();

    const lastMove = path[path.length - 1];

    if (lastMove[0] === end[0] && lastMove[1] === end[1]) {
      return path;
    }
    const nextMoves = getKnightMoves(lastMove);

    nextMoves.forEach((position) => {
      queue.push([...path, position]);
    });
  }
}

export { getKnightMoves, knightMoves };
