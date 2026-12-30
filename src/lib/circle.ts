/** Which blocks form a circle outline: a cell is on if it's inside but has an outside neighbor. */
export function blockCircle(diameter: number): boolean[][] {
  const r = diameter / 2;
  const inside = (x: number, y: number) => (x + 0.5 - r) ** 2 + (y + 0.5 - r) ** 2 <= r * r;
  return Array.from({ length: diameter }, (_, y) =>
    Array.from(
      { length: diameter },
      (_, x) =>
        inside(x, y) && !(inside(x - 1, y) && inside(x + 1, y) && inside(x, y - 1) && inside(x, y + 1)),
    ),
  );
}
