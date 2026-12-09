import type { CampusEvent } from "../types/campus-event";

// Tek etkinlik ya da undefined (süzmeyi backend yapar)
export function findEventById(
  list: CampusEvent[],
  id: string,
): CampusEvent | undefined {
  return list.find((e) => e._id === id);
}
