const modal = document.getElementById('welcome-modal');
const form = document.getElementById('welcome-form');
const input = document.getElementById('guest-input');
const welcome = document.getElementById('guest-welcome');
const lights = document.querySelector('.starting-lights');

const showWelcome = name => {
    welcome.textContent = `¡Qué ilusión contar contigo, ${name}!`;
    welcome.hidden = false;
};

const savedName = localStorage.getItem('guestName');

if (savedName) {
    showWelcome(savedName);
} else {
    modal.showModal();
}

form.addEventListener('submit', event => {
    event.preventDefault();

    const name = input.value.trim();

    if (!name) return;

    localStorage.setItem('guestName', name);

    lights.classList.add('lights-out');

    setTimeout(() => {
        showWelcome(name);
        modal.close();
    }, 800);
});