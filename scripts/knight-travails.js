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
  const queue = [[start]];
  const visited = new Set();
  visited.add(start.toString());

  let i = 0;
  while (i < queue.length) {
    const path = queue[i++];

    const lastMove = path[path.length - 1];

    if (lastMove[0] === end[0] && lastMove[1] === end[1]) {
      return path;
    }

    const nextMoves = getKnightMoves(lastMove);

    nextMoves.forEach((position) => {
      const key = position.toString();

      if (!visited.has(key)) {
        visited.add(key);
        queue.push([...path, position]);
      }
    });
  }
}

export { getKnightMoves, knightMoves };
