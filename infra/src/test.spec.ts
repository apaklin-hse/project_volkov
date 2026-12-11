import { expect, test } from 'vitest'
import { isCorrectCredentials } from './auth.js'

test('Правильный логин и пароль', () => {
  expect(isCorrectCredentials('demo@gmail.com', 'Coffee123!')).toBe(true)
})

test('Неправильный пароль', () => {
  expect(isCorrectCredentials('demo@gmail.com', 'wrong123')).toBe(false)
})

test('Неправильный логин', () => {
  expect(isCorrectCredentials('wrong@gmail.com', 'Coffee123!')).toBe(false)
})

test('Пустой логин', () => {
  expect(isCorrectCredentials('', 'Coffee123!')).toBe(false)
})

test('Пустой пароль', () => {
  expect(isCorrectCredentials('demo@gmail.com', '')).toBe(false)
})

test('Оба поля пустые', () => {
  expect(isCorrectCredentials('', '')).toBe(false)
})
