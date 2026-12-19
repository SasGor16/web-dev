import { demo, validate, matches, save, restore, celebrate } from "./auth";
const form = document.querySelector("form")!;
const email = document.querySelector<HTMLInputElement>("#email")!;
const password = document.querySelector<HTMLInputElement>("#password")!;
const remember = document.querySelector<HTMLInputElement>("#remember")!;
const profile = document.querySelector<HTMLElement>("#profile")!;
const toggle = document.querySelector("#toggle")!;
const error = document.querySelector("#error")!;
function render(user: string | null) {
  form.hidden = !!user;
  profile.hidden = !user;
  document.querySelector("#user")!.textContent = user;
  if (user) {
    form.reset();
    password.type = "password";
    toggle.textContent = "Показать";
    profile.querySelector("h1")!.focus();
  } else email.focus();
}
function clear() {
  error.textContent = "";
  for (const field of [email, password]) {
    field.removeAttribute("aria-invalid");
    document.getElementById(field.id + "Error")!.textContent = "";
  }
}
function login(user: string) {
  clear();
  const saved = save(user, remember.checked);
  render(user + (saved ? "" : " · Сохранение недоступно"));
  celebrate();
}
form.addEventListener("input", clear);
form.addEventListener("submit", (event) => {
  event.preventDefault();
  clear();
  const address = email.value.trim();
  const errors = validate(address, password.value);
  for (const field of [email, password]) {
    const message = field === email ? errors.email : errors.password;
    if (message) {
      field.setAttribute("aria-invalid", "true");
      document.getElementById(field.id + "Error")!.textContent = message;
    }
  }
  if (errors.email || errors.password) {
    const first = errors.email ? email : password;
    first.focus();
  } else if (matches(address, password.value)) login(address);
  else error.textContent = "Неверная почта или пароль";
});
toggle.addEventListener("click", () => {
  password.type = password.type === "password" ? "text" : "password";
  toggle.textContent = password.type === "text" ? "Скрыть" : "Показать";
});
document.querySelector("#fill")!.addEventListener("click", () => {
  clear();
  email.value = demo.email;
  password.value = demo.password;
});
document
  .querySelectorAll(".social button")
  .forEach((button) =>
    button.addEventListener("click", () =>
      login("Демо · " + button.textContent),
    ),
  );
profile.querySelector("button")!.addEventListener("click", () => {
  if (save(null)) render(null);
  else {
    render(null);
    error.textContent = "Не удалось очистить хранилище браузера";
  }
});
const current = restore();
if (current) render(current);
