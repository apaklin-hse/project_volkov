import { isCorrectCredentials } from './auth.js'

function getElement<T extends HTMLElement>(
  id: string,
  type: { new (): T },
): T {
  const element = document.getElementById(id)

  if (!(element instanceof type)) {
    throw new Error(`Элемент ${id} не найден`)
  }

  return element
}

const loginForm = getElement('loginForm', HTMLFormElement)
const loginInput = getElement('login', HTMLInputElement)
const passwordInput = getElement('password', HTMLInputElement)
const togglePasswordButton = getElement('togglePassword', HTMLButtonElement)
const errorText = getElement('login-error', HTMLParagraphElement)
const rememberCheckbox = getElement('check', HTMLInputElement)

loginForm.addEventListener('submit', function (event) {
  event.preventDefault()
  errorText.textContent = ''

  if (loginInput.value.trim() === '' || passwordInput.value.trim() === '') {
    errorText.textContent = 'Пожалуйста, заполните все поля (логин и пароль)'
    errorText.className = 'message-error'
    return
  }

  if (loginInput.validity.patternMismatch) {
    errorText.textContent = 'Неверный формат почты или номера телефона'
    errorText.className = 'message-error'
    return
  }

  if (!isCorrectCredentials(loginInput.value.trim(), passwordInput.value)) {
    errorText.textContent = 'Неверный логин или пароль'
    errorText.className = 'message-error'
    return
  }

  if (rememberCheckbox.checked) {
    localStorage.setItem('savedLogin', loginInput.value.trim())
    localStorage.setItem('savedPassword', passwordInput.value)
  }
  else {
    localStorage.removeItem('savedLogin')
    localStorage.removeItem('savedPassword')
  }

  errorText.textContent = 'Вход выполнен успешно!'
  errorText.className = 'message-success'
})

togglePasswordButton.addEventListener('click', () => {
  if (passwordInput.type === 'password') {
    passwordInput.type = 'text'
  }
  else {
    passwordInput.type = 'password'
  }
})

function restoreSavedCredentials(): void {
  const savedLogin = localStorage.getItem('savedLogin')
  const savedPassword = localStorage.getItem('savedPassword')

  if (savedLogin && savedPassword) {
    loginInput.value = savedLogin
    passwordInput.value = savedPassword
    rememberCheckbox.checked = true
  }
}

window.addEventListener('DOMContentLoaded', restoreSavedCredentials)

const aboutButton = getElement('aboutButton', HTMLButtonElement)
const aboutDialog = getElement('aboutDialog', HTMLDialogElement)
const closeAboutButton = getElement('closeAbout', HTMLButtonElement)

aboutButton.addEventListener('click', function () {
  aboutDialog.showModal()
})

closeAboutButton.addEventListener('click', function () {
  aboutDialog.close()
})

const privacyButton = getElement('privacyButton', HTMLButtonElement)
const privacyDialog = getElement('privacyDialog', HTMLDialogElement)
const closePrivacyButton = getElement('closePrivacy', HTMLButtonElement)

privacyButton.addEventListener('click', function () {
  privacyDialog.showModal()
})

closePrivacyButton.addEventListener('click', function () {
  privacyDialog.close()
})

const forgotButton = getElement('forgotButton', HTMLButtonElement)
const forgotDialog = getElement('forgotDialog', HTMLDialogElement)
const closeForgotButton = getElement('closeForgot', HTMLButtonElement)

forgotButton.addEventListener('click', function () {
  forgotDialog.showModal()
})

closeForgotButton.addEventListener('click', function () {
  forgotDialog.close()
})

const snowfall = getElement('snowfall', HTMLDivElement)

for (let i = 0; i < 35; i++) {
  const snowflake = document.createElement('span')

  snowflake.textContent = '❄'
  snowflake.style.left = `${Math.random() * 100}%`
  snowflake.style.fontSize = `${10 + Math.random() * 15}px`
  snowflake.style.animationDuration = `${6 + Math.random() * 7}s`
  snowflake.style.animationDelay = `${-Math.random() * 13}s`

  snowfall.appendChild(snowflake)
}
