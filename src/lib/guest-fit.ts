/**
 * Guest filter for boat searches: a group sees boats that fit it, not every bigger boat.
 *
 * A boat fits a group of N when it sleeps at least N guests and is not much bigger than needed:
 * at most ceil(N / 2) + 2 cabins, so 2 guests → 3-cabin boats (our smallest), 4 → 3–4 cabins,
 * 6 → 3–5, 8 → 4–6, 12 → 6–8. Closest fit (fewest spare berths) comes first, as on miryaguletcharter.com.
 * If nothing fits, the nearest larger boats are shown instead of an empty list.
 */

import { typeRank } from "@/lib/categories";

type Sized = { cabins: number | null; cabinsLabel: string; guests: number | null; category?: string };

/** Group sizes in the Guests dropdowns: exact numbers, not "N+". */
export const GUEST_OPTIONS = [2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 24, 30, 36];

export const boatCabins = (y: Sized) => (y.cabins ?? parseInt(y.cabinsLabel, 10)) || 0;
/** Sleeping places; boats without a guest number sleep two per cabin. */
export const boatGuests = (y: Sized) => y.guests ?? boatCabins(y) * 2;

export const maxCabinsFor = (guests: number) => Math.ceil(guests / 2) + 2;

export const sleepsGroup = (y: Sized, guests: number) => !guests || boatGuests(y) >= guests;
export const fitsGroup = (y: Sized, guests: number) => !guests || (sleepsGroup(y, guests) && boatCabins(y) <= maxCabinsFor(guests));

/**
 * Applies the guest filter to a list that already has the other filters applied.
 * Boat type order first (gulets first, bareboats last), then closest fit (fewest spare berths, then fewest cabins);
 * the list's own order is kept within a tie.
 * `larger` is true when no boat fits and the nearest larger boats are returned.
 */
export function filterByGuests<T extends Sized>(list: T[], guests: number): { boats: T[]; larger: boolean } {
  if (!guests) return { boats: list, larger: false };
  const byFit = (a: T, b: T) => typeRank(a.category ?? "") - typeRank(b.category ?? "") || boatGuests(a) - boatGuests(b) || boatCabins(a) - boatCabins(b);
  const fit = list.filter((y) => fitsGroup(y, guests));
  if (fit.length) return { boats: fit.toSorted(byFit), larger: false };
  return { boats: list.filter((y) => sleepsGroup(y, guests)).toSorted(byFit), larger: true };
}

/** Cabin choices in the Cabins dropdowns: exact counts, the last one means "this many or more". */
export const CABIN_OPTIONS = [3, 4, 5, 6, 7, 8, 9, 10];
const CABIN_TOP = CABIN_OPTIONS[CABIN_OPTIONS.length - 1];
export const cabinLabel = (n: number) => (n === CABIN_TOP ? `${n}+ cabins` : `${n} cabins`);
export const matchesCabins = (y: Sized, cabins: number) => !cabins || (cabins === CABIN_TOP ? boatCabins(y) >= cabins : boatCabins(y) === cabins);
