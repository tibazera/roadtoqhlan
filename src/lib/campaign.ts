/** Single source of truth for campaign config. All values editable (later: DB-backed, admin-edited, audit-logged). */

export type CostStatus = "estimated" | "quoted" | "booked" | "paid" | "cancelled";

export const EVENT = {
  name: "QHLAN 2028",
  location: "Stockholm, Sweden (venue to be confirmed)",
  /** Season confirmed by organizers of this campaign; exact dates are NOT announced. */
  season: "summer" as const,
  seasonSource: "Confirmed by the campaign organizers",
  exactDatesConfirmed: false,
};

export const PLAYERS = 4;
export const FUNDRAISING_GOAL_EUR = 4000;

