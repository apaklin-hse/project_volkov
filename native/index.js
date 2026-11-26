const loginForm = document.querySelector("form"); /*метод ищет первый элемент по CSS селектору*/
const loginInput = document.querySelector("#login");
const passwordInput = document.querySelector("#password");
const loginError = document.querySelector("#login-error");
const passwordError = document.querySelector("#password-error");
loginForm.addEventListener("submit", function(event) {
    event.preventDefault();
});