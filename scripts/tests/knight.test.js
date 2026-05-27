import { knightMoves } from "../knight-travails.js";

describe("knightMoves (Knights Travails BFS)", () => {
  test("returns single-step path when start equals end", () => {
    const result = knightMoves([0, 0], [0, 0]);

    expect(result).toEqual([[0, 0]]);
  });

  test("returns a valid 1-move knight path", () => {
    const result = knightMoves([0, 0], [1, 2]);

    expect(result[0]).toEqual([0, 0]);
    expect(result[result.length - 1]).toEqual([1, 2]);
    expect(result.length).toBe(2);
  });

  test("returns a shortest valid path (2 moves example)", () => {
    const result = knightMoves([0, 0], [3, 3]);

    expect(result[0]).toEqual([0, 0]);
    expect(result[result.length - 1]).toEqual([3, 3]);

    // must be shortest possible (3,3 is 2 moves away from 0,0)
    expect(result.length).toBe(3);
  });

  test("all positions stay within 0–7 board bounds", () => {
    const result = knightMoves([0, 0], [7, 7]);

    result.forEach(([x, y]) => {
      expect(x).toBeGreaterThanOrEqual(0);
      expect(x).toBeLessThanOrEqual(7);
      expect(y).toBeGreaterThanOrEqual(0);
      expect(y).toBeLessThanOrEqual(7);
    });
  });

  test("each step is a valid knight move", () => {
    const result = knightMoves([0, 0], [4, 5]);

    for (let i = 1; i < result.length; i++) {
      const [x1, y1] = result[i - 1];
      const [x2, y2] = result[i];

      const dx = Math.abs(x1 - x2);
      const dy = Math.abs(y1 - y2);

      const isValidKnightMove =
        (dx === 1 && dy === 2) || (dx === 2 && dy === 1);

      expect(isValidKnightMove).toBe(true);
    }
  });

  test("path always starts and ends correctly", () => {
    const start = [3, 3];
    const end = [7, 7];

    const result = knightMoves(start, end);

    expect(result[0]).toEqual(start);
    expect(result[result.length - 1]).toEqual(end);
  });
});
