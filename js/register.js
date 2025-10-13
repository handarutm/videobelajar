const password = document.getElementById('password');
const konfirmasiPassword = document.getElementById('konfirmasi-password');
const eyeIcon1 = document.getElementById('eyeIcon1');
const eyeIcon2 = document.getElementById('eyeIcon2');

// const eyeOpen = `
//     <path d="M12 4.5C7.305 4.5 3.275 7.364 1.5 12c1.775 4.636 5.805 7.5 10.5 7.5s8.725-2.864 10.5-7.5C20.725 7.364 16.695 4.5 12 4.5zm0 12a4.5 4.5 0 1 1 0-9 4.5 4.5 0 0 1 0 9z"/>
//     <circle cx="12" cy="12" r="2.5"/>
// `;

// const eyeClosed = `
//     <path d="M2 2l20 20M17.94 17.94C15.96 19.24 14 19.5 12 19.5c-4.695 0-8.725-2.864-10.5-7.5a14.02 14.02 0 0 1 3.4-5.1M9.88 9.88a3.5 3.5 0 0 0 4.24 4.24"/>
// `;

eyeIcon1.addEventListener('click', () => {
    const isPassword = password.getAttribute('type') === 'password';
    password.setAttribute('type', isPassword ? 'text' : 'password');
    eyeIcon1.innerHTML = isPassword ? eyeIcon1.src="../assets/images/eye-password-hide.svg" : eyeIcon1.src="../assets/images/eye-password-show.svg"; // Toggle eye icon => closed or open
});

eyeIcon2.addEventListener('click', () => {
    const isPassword = konfirmasiPassword.getAttribute('type') === 'password';
    konfirmasiPassword.setAttribute('type', isPassword ? 'text' : 'password');
    eyeIcon2.innerHTML = isPassword ? eyeIcon2.src="../assets/images/eye-password-hide.svg" : eyeIcon2.src="../assets/images/eye-password-show.svg"; // Toggle eye icon => closed or open
});

// const input = document.querySelector("#phone");
// window.intlTelInput(input, {
//   initialCountry: "id", // default Indonesia 🇮🇩
//   preferredCountries: ["id", "sg", "my"],
//   separateDialCode: true,
// });