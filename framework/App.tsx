import {
  useState,
  useRef,
  useEffect,
  type FormEvent,
  type ReactNode,
} from "react";
import { demo, matches, restore, save, validate, celebrate } from "./auth";

type FieldProps = {
  id: "email" | "password";
  label: string;
  error: string;
  visible?: boolean;
  children?: ReactNode;
};
function Field({ id, label, error, visible, children }: FieldProps) {
  const secret = id === "password";
  return (
    <>
      <label htmlFor={id}>{label}</label>
      <div className="wrap">
        <input
          id={id}
          name={id}
          type={secret ? (visible ? "text" : "password") : "email"}
          autoComplete={secret ? "current-password" : "username"}
          required
          aria-invalid={!!error}
          aria-describedby={id + "Error"}
          placeholder={secret ? "От 8 символов и цифра" : "name@example.com"}
        />
        {children}
      </div>
      <div role="alert" id={id + "Error"}>
        {error}
      </div>
    </>
  );
}
function Social({ login }: { login: (user: string) => void }) {
  return (
    <div className="social">
      {["GitHub", "ВКонтакте"].map((name) => (
        <button
          type="button"
          key={name}
          onClick={() => login("Демо · " + name)}
        >
          {name}
        </button>
      ))}
    </div>
  );
}
const empty = { email: "", password: "", message: "" };
export function App() {
  const [user, setUser] = useState(restore);
  const [visible, setVisible] = useState(false);
  const [errors, setErrors] = useState(empty);
  const remember = useRef<HTMLInputElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const previous = useRef(user);
  useEffect(() => {
    if (user) title.current?.focus();
    else if (previous.current) document.getElementById("email")?.focus();
    previous.current = user;
  }, [user]);
  function login(name: string) {
    const saved = save(name, !!remember.current?.checked);
    setUser(name + (saved ? "" : " · Сохранение недоступно"));
    setVisible(false);
    setErrors(empty);
    celebrate();
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get("email")).trim();
    const password = String(data.get("password"));
    const problems = validate(email, password);
    if (problems.email || problems.password) {
      setErrors({ ...problems, message: "" });
      document.getElementById(problems.email ? "email" : "password")?.focus();
    } else if (matches(email, password)) login(email);
    else setErrors({ ...empty, message: "Неверная почта или пароль" });
  }
  if (user)
    return (
      <div>
        <h1 ref={title} tabIndex={-1}>
          Вы вошли!
        </h1>
        <p>{user}</p>
        <button
          className="primary"
          onClick={() => {
            if (!save(null))
              setErrors({
                ...empty,
                message: "Не удалось очистить хранилище браузера",
              });
            setUser(null);
          }}
        >
          Выйти
        </button>
      </div>
    );
  return (
    <form noValidate onSubmit={submit} onInput={() => setErrors(empty)}>
      <h1>С возвращением</h1>
      <p>Войдите в личный кабинет</p>
      <Social login={login} />
      <div className="divider">или по почте</div>
      <Field id="email" label="Электронная почта" error={errors.email} />
      <Field
        id="password"
        label="Пароль"
        visible={visible}
        error={errors.password}
      >
        <button type="button" id="toggle" onClick={() => setVisible(!visible)}>
          {visible ? "Скрыть" : "Показать"}
        </button>
      </Field>
      <label className="check">
        <input type="checkbox" ref={remember} />
        Сохранять сессию
      </label>
      <div role="alert">{errors.message}</div>
      <button className="primary">Войти</button>
      <button
        type="button"
        id="fill"
        onClick={(event) => {
          const form = event.currentTarget.form!;
          for (const [name, value] of Object.entries(demo)) {
            const field = form.elements.namedItem(name);
            if (field instanceof HTMLInputElement) field.value = value;
          }
          setErrors(empty);
        }}
      >
        Заполнить демоданные
      </button>
    </form>
  );
}
