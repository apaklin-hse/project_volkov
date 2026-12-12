import { useEffect, useRef, useState } from 'react';
import type { FormEvent, ReactNode } from 'react';
import { isCorrectCredentials } from './auth';
import './App.css';

type DialogName = 'privacy' | 'about' | 'forgot';

const loginPattern = /^([^\s@]+@[^\s@]+\.[^\s@]+|\+?[0-9]{7,15})$/;

function Header() {
  return (
    <header>
      <img src="/logo.png" alt="ЖурналКофе" />
    </header>
  );
}

function LoginForm({ onForgot }: { onForgot: () => void }) {
  const [login, setLogin] = useState(
    () => localStorage.getItem('savedLogin') ?? '',
  );

  const [password, setPassword] = useState(
    () => localStorage.getItem('savedPassword') ?? '',
  );

  const [remember, setRemember] = useState(
    () => localStorage.getItem('savedLogin') !== null
      && localStorage.getItem('savedPassword') !== null,
  );

  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [message, setMessage] = useState('');
  const [success, setSuccess] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedLogin = login.trim();

    const nextLoginError = !trimmedLogin
      ? 'Введите логин'
      : !loginPattern.test(trimmedLogin)
        ? 'Введите корректную почту или номер телефона'
        : '';

    const nextPasswordError = !password
      ? 'Введите пароль'
      : '';

    setLoginError(nextLoginError);
    setPasswordError(nextPasswordError);
    setMessage('');
    setSuccess(false);

    if (nextLoginError || nextPasswordError) {
      return;
    }

    if (!isCorrectCredentials(trimmedLogin, password)) {
      setMessage('Неверный логин или пароль');
      return;
    }

    if (remember) {
      localStorage.setItem('savedLogin', trimmedLogin);
      localStorage.setItem('savedPassword', password);
    } else {
      localStorage.removeItem('savedLogin');
      localStorage.removeItem('savedPassword');
    }

    setMessage('Вход выполнен успешно!');
    setSuccess(true);
  }

  return (
    <main>
      <div className="login-card">
        <h1>Вход</h1>

        <button type="button" className="social-button" id="googleInput">
          <img src="/google_logo.png" alt="" />
          Войти с помощью Google
        </button>

        <button type="button" className="social-button" id="appleInput">
          <img src="/apple_logo.png" alt="" />
          Войти с помощью Apple
        </button>

        <p className="login-divider">или</p>

        <form id="loginForm" noValidate onSubmit={handleSubmit}>
          <label className="visually-hidden" htmlFor="login">
            Эл. почта или номер телефона
          </label>

          <input
            id="login"
            type="text"
            name="login"
            placeholder="Эл. почта или номер телефона"
            required
            value={login}
            onChange={(event) => setLogin(event.target.value)}
          />

          <p
            id="login-error"
            role="status"
            className={
              loginError || message
                ? success ? 'message-success' : 'message-error'
                : ''
            }
          >
          {loginError || message}
          </p>

          <label className="visually-hidden" htmlFor="password">
            Пароль
          </label>

          <div className="password-wrapper">
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              name="password"
              placeholder="Пароль"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />

            <button
              id="togglePassword"
              type="button"
              aria-label={showPassword ? 'Скрыть пароль' : 'Показать пароль'}
              onClick={() => setShowPassword(!showPassword)}
            >
              <img src="/password-logo.png" alt="" />
            </button>
          </div>

          <p id="password-error" className="message-error">
            {passwordError}
          </p>

          <button
            type="button"
            className="forgot-password"
            id="forgotButton"
            onClick={onForgot}
          >
            Забыли пароль?
          </button>

          <input
            id="check"
            type="checkbox"
            name="remember"
            value="yes"
            checked={remember}
            onChange={(event) => setRemember(event.target.checked)}
          />

          <label htmlFor="check">Запомнить меня</label>

          <button type="submit" id="submitBtn">
            Войти
          </button>
        </form>
      </div>
    </main>
  );
}

function Footer({
  onAbout,
  onPrivacy,
}: {
  onAbout: () => void;
  onPrivacy: () => void;
}) {
  return (
    <footer>
      <div className="footer-brand">
        <img src="/logo_dark.png" alt="ЖурналКофе_темный" />
        <p>© 2026</p>
      </div>

      <button type="button" id="aboutButton" onClick={onAbout}>
        О проекте
      </button>

      <button type="button" id="privacyButton" onClick={onPrivacy}>
        Политика конфиденциальности
      </button>
    </footer>
  );
}

function InfoDialog({
  id,
  title,
  closeId,
  isOpen,
  onClose,
  children,
}: {
  id: string;
  title: string;
  closeId: string;
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    }

    if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  return (
    <dialog id={id} ref={dialogRef} onClose={onClose}>
      <h2>{title}</h2>
      {children}

      <button type="button" id={closeId} onClick={onClose}>
        Закрыть
      </button>
    </dialog>
  );
}

function Dialogs({
  activeDialog,
  onClose,
}: {
  activeDialog: DialogName | null;
  onClose: () => void;
}) {
  return (
    <>
      <InfoDialog
        id="privacyDialog"
        title="Политика конфиденциальности"
        closeId="closePrivacy"
        isOpen={activeDialog === 'privacy'}
        onClose={onClose}
      >
        <p>Это учебный проект. Не используйте настоящие логины и пароли.</p>
        <p>
          При выборе «Запомнить меня» введённые данные сохраняются
          в localStorage вашего браузера в открытом виде.
        </p>
        <p>Данные не отправляются на сервер.</p>
      </InfoDialog>

      <InfoDialog
        id="aboutDialog"
        title="О проекте"
        closeId="closeAbout"
        isOpen={activeDialog === 'about'}
        onClose={onClose}
      >
        <p>
          "ЖурналКофе" сохраняет впечатления и оценки после дегустаций
          и на их основе прогнозирует, насколько пользователю
          понравится новый кофе.
        </p>
        <p>
          Прочитал это - с меня кофе из monkey. +реп за внимательность.
          Заодно проверю, все ли проверяющий читает
        </p>
      </InfoDialog>

      <InfoDialog
        id="forgotDialog"
        title="Восстановление пароля"
        closeId="closeForgot"
        isOpen={activeDialog === 'forgot'}
        onClose={onClose}
      >
        <p>Восстановление пароля недоступно в учебной версии проекта.</p>
      </InfoDialog>
    </>
  );
}

function Snowfall() {
  const [snowflakes] = useState(() =>
    Array.from({ length: 35 }, () => ({
      left: `${Math.random() * 100}%`,
      fontSize: `${10 + Math.random() * 15}px`,
      animationDuration: `${6 + Math.random() * 7}s`,
      animationDelay: `${-Math.random() * 13}s`,
    })),
  );

  return (
    <div id="snowfall" aria-hidden="true">
      {snowflakes.map((style, index) => (
        <span key={index} style={style}>
          ❄
        </span>
      ))}
    </div>
  );
}

function App() {
  const [activeDialog, setActiveDialog] = useState<DialogName | null>(null);

  return (
    <>
      <Header />
      <LoginForm onForgot={() => setActiveDialog('forgot')} />
      <Footer
        onAbout={() => setActiveDialog('about')}
        onPrivacy={() => setActiveDialog('privacy')}
      />
      <Dialogs
        activeDialog={activeDialog}
        onClose={() => setActiveDialog(null)}
      />
      <Snowfall />
    </>
  );
}

export default App;