import { afterEach, it, expect } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { App } from "./App";
afterEach(() => {
  cleanup();
  localStorage.clear();
  sessionStorage.clear();
});
it("focuses invalid fields and toggles visibility", async () => {
  render(<App />);
  const u = userEvent.setup();
  await u.click(screen.getByText("Войти"));
  expect(document.activeElement).toBe(
    screen.getByLabelText("Электронная почта"),
  );
  await u.click(screen.getByText("Показать"));
  expect(screen.getByLabelText("Пароль").getAttribute("type")).toBe("text");
});
it("restores a remembered user and signs out", async () => {
  const u = userEvent.setup();
  const view = render(<App />);
  for (const name of ["Заполнить демоданные", "Сохранять сессию", "Войти"])
    await u.click(screen.getByText(name));
  expect(screen.getByText("Вы вошли!")).toBeTruthy();
  view.unmount();
  render(<App />);
  await u.click(screen.getByText("Выйти"));
  expect(localStorage.length).toBe(0);
  expect(screen.getByText("Войти")).toBeTruthy();
});
it("opens a simulated profile", async () => {
  render(<App />);
  await userEvent.click(screen.getByText("GitHub"));
  expect(screen.getByText("Демо · GitHub")).toBeTruthy();
});
