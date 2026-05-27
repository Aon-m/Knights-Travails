import { getKnightMoves } from "../knight-travails.js";

describe("getKnightMoves()", () => {
  test("returns all 8 possible moves from a central position", () => {
    const moves = getKnightMoves([4, 4]);

    const expected = [
      [6, 5],
      [6, 3],
      [2, 5],
      [2, 3],
      [5, 6],
      [5, 2],
      [3, 6],
      [3, 2],
    ];

    expect(moves).toEqual(expect.arrayContaining(expected));
    expect(moves).toHaveLength(8);
  });

  test("returns 2 valid moves from a corner (0,0)", () => {
    const moves = getKnightMoves([0, 0]);

    const expected = [
      [2, 1],
      [1, 2],
    ];

    expect(moves).toEqual(expect.arrayContaining(expected));
    expect(moves).toHaveLength(2);
  });

  test("returns correct moves from edge (0,4)", () => {
    const moves = getKnightMoves([0, 4]);

    const expected = [
      [2, 5],
      [2, 3],
      [1, 6],
      [1, 2],
    ];

    expect(moves).toEqual(expect.arrayContaining(expected));
    expect(moves).toHaveLength(4);
  });

  test("never returns moves outside the board", () => {
    const moves = getKnightMoves([0, 0]);

    moves.forEach(([x, y]) => {
      expect(x).toBeGreaterThanOrEqual(0);
      expect(x).toBeLessThanOrEqual(7);

      expect(y).toBeGreaterThanOrEqual(0);
      expect(y).toBeLessThanOrEqual(7);
    });
  });

  test("returns an array of coordinate pairs", () => {
    const moves = getKnightMoves([3, 3]);

    moves.forEach((move) => {
      expect(Array.isArray(move)).toBe(true);
      expect(move).toHaveLength(2);
    });
  });

  test("does not mutate input position", () => {
    const pos = [3, 3];
    const copy = [...pos];

    getKnightMoves(pos);

    expect(pos).toEqual(copy);
  });
});
