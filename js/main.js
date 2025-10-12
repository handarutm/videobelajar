const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

document.addEventListener('DOMContentLoaded', () => {
    // 1. Ambil semua tombol tabs
    const tabButtons = document.querySelectorAll('.tab-button');
    // 2. Ambil semua konten tabs
    const tabCards = document.querySelectorAll('.tab-card');

    // 3. Loop melalui setiap tombol untuk menambahkan Event Listener
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            
            // Dapatkan ID tab yang diklik
            const targetTab = button.getAttribute('data-tab');

            // -------- FASE 1: Mengatur Tombol Aktif --------

            // Hapus class 'active' dari SEMUA tombol
            tabButtons.forEach(btn => btn.classList.remove('active'));
            
            // Tambahkan class 'active' hanya pada tombol yang baru diklik
            button.classList.add('active');

            // -------- FASE 2: Mengatur Konten Aktif --------

            // Sembunyikan SEMUA konten
            tabPanes.forEach(pane => pane.classList.remove('active'));

            // Tampilkan konten yang cocok dengan data-tab dari tombol yang diklik
            // Menggunakan sintaks [data-tab-content="ID"]
            const targetContent = document.querySelector(`[data-tab-content="${targetTab}"]`);
            
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });
});