const loginBtn = document.getElementById('loginBtn');
const registerBtn = document.getElementById('registerBtn');
const modal = document.getElementById('modal');
const closeModal = document.getElementById('closeModal');
const formTitle = document.getElementById('formTitle');
const authForm = document.getElementById('authForm');
const message = document.getElementById('message');

let registeredUser = null;

loginBtn.addEventListener('click', () => {
    modal.style.display = 'flex';
    formTitle.textContent = 'Login';
    message.textContent = '';
});

registerBtn.addEventListener('click', () => {
    modal.style.display = 'flex';
    formTitle.textContent = 'Register';
    message.textContent = '';
});

closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
    authForm.reset();
    message.textContent = '';
});

window.addEventListener('click', (e) => {
    if (e.target == modal) {
        modal.style.display = 'none';
        authForm.reset();
        message.textContent = '';
    }
});

authForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    if (formTitle.textContent === 'Register') {
        registeredUser = { email, password };
        message.style.color = '#bfa76f';
        message.textContent = 'Registration successful! Now you can log in.';
        authForm.reset();
    } else {
        if (!registeredUser) {
            message.style.color = 'red';
            message.textContent = 'No registered user. Please register first.';
        } else if (registeredUser.email === email && registeredUser.password === password) {
            message.style.color = '#bfa76f';
            message.textContent = 'Login successfully!';
            authForm.reset();
        } else {
            message.style.color = 'red';
            message.textContent = 'Email or password is incorrect.';
        }
    }
});