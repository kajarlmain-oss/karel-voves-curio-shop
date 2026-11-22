import { describe, expect, it } from "vitest";
import { getOpenStatus, getUpcomingClosures } from "@/lib/shop";

// Times are given in UTC; Prague is UTC+1 in winter, UTC+2 in summer.
describe("opening hours (Prague time)", () => {
  it("is open Monday–Thursday 13:00–18:00", () => {
    expect(getOpenStatus(new Date("2026-11-23T12:30:00Z")).open).toBe(true); // Mon 13:30
    expect(getOpenStatus(new Date("2026-11-26T16:59:00Z")).open).toBe(true); // Thu 17:59
    expect(getOpenStatus(new Date("2026-11-23T17:00:00Z")).open).toBe(false); // Mon 18:00
    expect(getOpenStatus(new Date("2026-11-23T11:59:00Z")).open).toBe(false); // Mon 12:59
  });

  it("closes at 17:00 on Friday", () => {
    expect(getOpenStatus(new Date("2026-11-27T15:30:00Z")).open).toBe(true); // Fri 16:30
    expect(getOpenStatus(new Date("2026-11-27T16:30:00Z")).open).toBe(false); // Fri 17:30
  });

  it("is closed at weekends", () => {
    expect(getOpenStatus(new Date("2026-11-28T13:00:00Z")).open).toBe(false); // Sat 14:00
    expect(getOpenStatus(new Date("2026-11-29T13:00:00Z")).open).toBe(false); // Sun 14:00
  });

  it("shows a closed-day notice only until that day and treats the day as closed", () => {
    const closed = [{ date: "2026-12-23", label: "Dne 23. 12. bude zavřeno." }];
    expect(getUpcomingClosures(new Date("2026-12-23T10:00:00Z"), closed)).toHaveLength(1);
    expect(getUpcomingClosures(new Date("2026-12-24T10:00:00Z"), closed)).toHaveLength(0);
    expect(getOpenStatus(new Date("2026-12-23T13:00:00Z"), closed).open).toBe(false); // Wed 14:00
  });
});
