import { useSyncExternalStore } from "react";

export type Person = { name: string; dob: string; nid: string; place: string; date: string; reason: string; phone: string };
// stage: 0 reported, 1 new card requested, 2 verify in person, 3 ready for pickup
export type DemoState = { person: Person; stage: number };

let state: DemoState = {
  person: { name: "សុខ ចាន់ធា", dob: "1998-04-12", nid: "010203040", place: "ផ្សារធំថ្មី ភ្នំពេញ", date: "", reason: "", phone: "012 345 678" },
  stage: 0,
};
const subs = new Set<() => void>();
export function setDemo(patch: Partial<DemoState>) {
  state = { ...state, ...patch };
  subs.forEach((f) => f());
}
export function useDemo() {
  return useSyncExternalStore(
    (f) => (subs.add(f), () => subs.delete(f)),
    () => state,
    () => state,
  );
}
export const PICKUP_CODE = "LID-2026-00123";
