import { it, expect } from "vitest";
import { demo, matches, save, restore, validate } from "./auth";
it("rejects malformed email and short passwords", () => {
  expect(validate("bad", "abc1").email).toBeTruthy();
  expect(validate("a@b.co", "abc1").password).toBeTruthy();
  expect(validate("a@b.co", "abcdefgh").password).toBeTruthy();
  expect(validate("a@b.co", "abcdefg1")).toEqual({ email: "", password: "" });
});
it("checks both credentials", () => {
  expect(matches(demo.email, demo.password)).toBe(true);
  expect(matches("other@example.com", demo.password)).toBe(false);
  expect(matches(demo.email, "wrong123")).toBe(false);
});
it("switches storage and clears on logout", () => {
  save(demo.email, true);
  expect(localStorage.getItem("orbit.user")).toBe(demo.email);
  save("GitHub");
  expect(localStorage.length).toBe(0);
  expect(restore()).toBe("GitHub");
  save(null);
  expect(restore()).toBeNull();
});
