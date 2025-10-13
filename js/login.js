const password = document.getElementById('password');
const eyeIcon1 = document.getElementById('eyeIcon');

eyeIcon.addEventListener('click', () => {
    const isPassword = password.getAttribute('type') === 'password';
    password.setAttribute('type', isPassword ? 'text' : 'password');
    eyeIcon.innerHTML = isPassword ? eyeIcon.src="../assets/images/eye-password-hide.svg" : eyeIcon.src="../assets/images/eye-password-show.svg"; // Toggle eye icon => closed or open
});