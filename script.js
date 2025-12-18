// Menunggu seluruh DOM dimuat sebelum menjalankan skrip
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Inisialisasi Elemen
    const loginPage = document.getElementById('loginPage');
    const mainPage = document.getElementById('mainPage');
    const loginForm = document.getElementById('loginForm');
    
    // 2. Fungsi Login
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            // Mencegah refresh halaman saat submit form
            e.preventDefault();

            // Mengambil nilai input (bisa digunakan untuk validasi lebih lanjut)
            const email = loginForm.querySelector('input[type="email"]').value;
            const password = loginForm.querySelector('input[type="password"]').value;

            // Simulasi Validasi Sederhana
            if (email && password) {
                // Memberikan efek loading sederhana (opsional)
                const loginBtn = loginForm.querySelector('.btn-login');
                loginBtn.innerText = "Memproses...";
                loginBtn.disabled = true;

                setTimeout(() => {
                    // Sembunyikan halaman login, tampilkan halaman utama
                    loginPage.classList.add('hidden');
                    mainPage.classList.remove('hidden');
                    
                    // Reset form dan tombol
                    loginForm.reset();
                    loginBtn.innerText = "Masuk";
                    loginBtn.disabled = false;

                    console.log("User berhasil login:", email);
                    alert("Selamat datang di Portal EcoHutan!");
                }, 1000); // Simulasi delay 1 detik
            }
        });
    }

    // 3. Fungsi Logout (Global agar bisa dipanggil dari atribut onclick)
    window.logout = function() {
        const confirmLogout = confirm("Apakah Anda yakin ingin keluar dari sistem?");
        
        if (confirmLogout) {
            // Efek transisi halus (opsional)
            mainPage.style.opacity = '0';
            
            setTimeout(() => {
                // Kembali ke tampilan login
                mainPage.classList.add('hidden');
                loginPage.classList.remove('hidden');
                
                // Kembalikan opacity untuk penggunaan berikutnya
                mainPage.style.opacity = '1';
                
                console.log("User telah logout.");
            }, 300);
        }
    };

    // 4. Fitur Tambahan: Navigasi Smooth Scroll (Jika ada ID tujuan)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if(targetId !== "#") {
                document.querySelector(targetId).scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
