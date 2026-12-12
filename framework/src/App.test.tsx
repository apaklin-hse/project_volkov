import { afterEach, expect, test } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom/vitest';

import App from './App';

afterEach(() => {
  cleanup();
});

test('Форма авторизации отображается', () => {
  render(<App />);

  expect(screen.getByRole('heading', { name: 'Вход' }))
    .toBeInTheDocument();

  expect(screen.getByRole('button', { name: 'Войти' }))
    .toBeInTheDocument();
});

test('При отправке пустой формы появляются ошибки', async () => {
  const user = userEvent.setup();

  render(<App />);

  await user.click(screen.getByRole('button', { name: 'Войти' }));

  expect(screen.getByText('Введите логин'))
    .toBeInTheDocument();

  expect(screen.getByText('Введите пароль'))
    .toBeInTheDocument();
});

test('Правильный логин и пароль позволяют войти', async () => {
  const user = userEvent.setup();

  render(<App />);

  await user.type(
    screen.getByPlaceholderText('Эл. почта или номер телефона'),
    'demo@gmail.com',
  );

  await user.type(
    screen.getByPlaceholderText('Пароль'),
    'Coffee123!',
  );

  await user.click(screen.getByRole('button', { name: 'Войти' }));

  expect(screen.getByText('Вход выполнен успешно!'))
    .toBeInTheDocument();
});

test('Пароль можно показать и скрыть', async () => {
  const user = userEvent.setup();

  render(<App />);

  const passwordInput = screen.getByPlaceholderText('Пароль');

  expect(passwordInput).toHaveAttribute('type', 'password');

  await user.click(screen.getByRole('button', { name: 'Показать пароль' }));

  expect(passwordInput).toHaveAttribute('type', 'text');

  await user.click(screen.getByRole('button', { name: 'Скрыть пароль' }));

  expect(passwordInput).toHaveAttribute('type', 'password');
});

test('При неправильном пароле появляется ошибка', async () => {
  const user = userEvent.setup();

  render(<App />);

  await user.type(
    screen.getByPlaceholderText('Эл. почта или номер телефона'),
    'demo@gmail.com',
  );

  await user.type(
    screen.getByPlaceholderText('Пароль'),
    'wrong123',
  );

  await user.click(screen.getByRole('button', { name: 'Войти' }));

  expect(screen.getByText('Неверный логин или пароль'))
    .toBeInTheDocument();
});