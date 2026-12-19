export const demo = { email: "pilot@example.com", password: "Orbit2026" };
export function validate(email: string, password: string) {
  return {
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
      ? ""
      : "Укажите почту в формате name@example.com",
    password:
      password.length >= 8 && /\d/.test(password)
        ? ""
        : "Нужно минимум 8 символов и одна цифра",
  };
}
export const matches = (email: string, password: string) =>
  email === demo.email && password === demo.password;
const key = "orbit.user";
export function restore() {
  try {
    return localStorage.getItem(key) || sessionStorage.getItem(key);
  } catch {
    return null;
  }
}
export function save(user: string | null, remember = false) {
  try {
    localStorage.removeItem(key);
    sessionStorage.removeItem(key);
    if (user) (remember ? localStorage : sessionStorage).setItem(key, user);
    return true;
  } catch {
    return false;
  }
}
export function celebrate() {
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
  for (let i = 0; i < 32; i++) {
    const star = document.createElement("i");
    star.setAttribute("aria-hidden", "true");
    star.style.left = Math.random() * 98 + "%";
    star.style.animationDelay = Math.random() * 0.5 + "s";
    star.onanimationend = () => star.remove();
    document.body.append(star);
  }
}
