const loginForm = document.getElementById('loginForm');
const loginInput = document.getElementById('login');
const passwordInput = document.getElementById('password');
const togglePasswordButton = document.getElementById('togglePassword');
const errorText = document.getElementById('login-error');
const correctLogin = "demo@gmail.com";
const correctPassword = "Coffee123!";

loginForm.addEventListener('submit', function(event) {
    event.preventDefault();
    errorText.textContent = ""; 
    
    if (loginInput.value.trim() === "" || passwordInput.value.trim() === "") {
        errorText.textContent = "Пожалуйста, заполните все поля (логин и пароль)";
        errorText.className = "message-error";
        return;
    }

    if (loginInput.validity.patternMismatch) {
        errorText.textContent = "Неверный формат почты или номера телефона";
        errorText.className = "message-error";
        return;
    }
    if (loginInput.value.trim() !== correctLogin || passwordInput.value !== correctPassword) {
        errorText.textContent = "Неверный логин или пароль";
        errorText.className = "message-error";
        return;
    }

    if (rememberCheckbox.checked) {
        localStorage.setItem('savedLogin', loginInput.value.trim());
        localStorage.setItem('savedPassword', passwordInput.value);
    } else {
        localStorage.removeItem('savedLogin');
    }

    errorText.textContent = "Вход выполнен успешно!";
    errorText.className = "message-success";
    
});

// для отображения пароля
togglePasswordButton.addEventListener('click', () => { // стрелочная функция
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
    } else {
        passwordInput.type = 'password';
    }
});

// для сохранения данных логин пароль

const rememberCheckbox = document.getElementById('check');

function restoreSavedCredentials() { // именованная функция

    const savedLogin = localStorage.getItem('savedLogin');
    const savedPassword = localStorage.getItem('savedPassword');

    if (savedLogin && savedPassword) {
        loginInput.value = savedLogin;
        passwordInput.value = savedPassword;
        rememberCheckbox.checked = true; // Делаем чекбокс активным
    }
}

window.addEventListener('DOMContentLoaded', restoreSavedCredentials);

const aboutButton = document.getElementById('aboutButton');
const aboutDialog = document.getElementById('aboutDialog');
const closeAboutButton = document.getElementById('closeAbout');

aboutButton.addEventListener('click', function() {
    aboutDialog.showModal();
});

closeAboutButton.addEventListener('click', function() {
    aboutDialog.close();
});

const privacyButton = document.getElementById('privacyButton');
const privacyDialog = document.getElementById('privacyDialog');
const closePrivacyButton = document.getElementById('closePrivacy');

privacyButton.addEventListener('click', function() {
    privacyDialog.showModal();
});

closePrivacyButton.addEventListener('click', function() {
    privacyDialog.close();
});

const forgotButton = document.getElementById('forgotButton');
const forgotDialog = document.getElementById('forgotDialog');
const closeForgotButton = document.getElementById('closeForgot');

forgotButton.addEventListener('click', function() {
    forgotDialog.showModal();
});

closeForgotButton.addEventListener('click', function() {
    forgotDialog.close();
});



const snowfall = document.getElementById('snowfall');

for (let i = 0; i < 35; i++) {
    const snowflake = document.createElement('span');

    snowflake.textContent = '❄';
    snowflake.style.left = `${Math.random() * 100}%`;
    snowflake.style.fontSize = `${10 + Math.random() * 15}px`;
    snowflake.style.animationDuration = `${6 + Math.random() * 7}s`;
    snowflake.style.animationDelay = `${-Math.random() * 13}s`;

    snowfall.appendChild(snowflake);
}
