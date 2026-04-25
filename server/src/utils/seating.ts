import { SEAT_LETTERS } from "@afaq/shared";

/**
 * Generates a full list of seat labels based on total capacity.
 * Assumes a 6-abreast layout (A-F).
 */
export function generateSeatList(totalSeats: number): string[] {
  const seats: string[] = [];
  const rows = Math.ceil(totalSeats / SEAT_LETTERS.length);

  for (let row = 1; row <= rows; row++) {
    for (const letter of SEAT_LETTERS) {
      if (seats.length < totalSeats) {
        seats.push(`${row}${letter}`);
      }
    }
  }
  return seats;
}

/**
 * Finds the best block of adjacent seats for a group.
 * Priority: Adjacent in same row -> Any available seats
 */
export function findBestSeats(
  totalSeats: number,
  occupiedSeats: string[],
  count: number
): string[] {
  const allSeats = generateSeatList(totalSeats);
  const availableSeats = allSeats.filter((s) => !occupiedSeats.includes(s));

  if (availableSeats.length < count) return [];

  // Try to find adjacent seats in the same row
  const rows: Record<number, string[]> = {};
  allSeats.forEach((s) => {
    const rowNum = parseInt(s.slice(0, -1));
    if (!rows[rowNum]) rows[rowNum] = [];
    rows[rowNum].push(s);
  });

  for (const rowNum in rows) {
    const rowSeats = rows[rowNum];
    const availableInRow = rowSeats.filter((s) => !occupiedSeats.includes(s));
    
    if (availableInRow.length >= count) {
      // Check if they are consecutive in the row
      // Seat letters are A-F, we can check their indices
      for (let i = 0; i <= availableInRow.length - count; i++) {
        const potentialBlock = availableInRow.slice(i, i + count);
        
        // Check if indices in rowSeats are consecutive
        const firstIdx = rowSeats.indexOf(potentialBlock[0]);
        const lastIdx = rowSeats.indexOf(potentialBlock[count - 1]);
        
        if (lastIdx - firstIdx === count - 1) {
          return potentialBlock;
        }
      }
    }
  }

  // If no adjacent block found, just take the first available seats
  return availableSeats.slice(0, count);
}
