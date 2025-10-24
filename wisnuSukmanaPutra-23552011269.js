document.addEventListener('DOMContentLoaded', function() {

    // Memilih elemen form berdasarkan ID-nya
    const form = document.getElementById('registration-form');

    // Menambahkan 'event listener' yang akan menjalankan fungsi saat form disubmit
    form.addEventListener('submit', function(event) {

        // Mencegah form dikirim secara default agar validasi bisa berjalan
        event.preventDefault(); 

        // Menjalankan fungsi validasi dan menyimpan hasilnya (true jika valid, false jika tidak)
        const isValid = validateForm();

        // Jika semua validasi berhasil
        if (isValid) {
            alert('Pendaftaran berhasil!'); // Tampilkan alert sukses
            form.reset(); // Bersihkan semua input di dalam form
        }
    });

    function validateForm() {
        // Hapus semua pesan error sebelumnya setiap kali validasi dijalankan
        clearErrors();

        let valid = true; 

        // 1. Ambil nilai dari setiap input
        const namaLengkap = document.getElementById('namaLengkap').value.trim();
        const email = document.getElementById('email').value.trim();
        const nim = document.getElementById('nim').value.trim(); 
        const telepon = document.getElementById('telepon').value.trim();
        const universitas = document.getElementById('universitas').value;
        const prodi = document.getElementById('prodi').value;
        const persetujuan = document.getElementById('persetujuan').checked;

        // 2. Validasi Nama Lengkap
        if (namaLengkap === '') {
            showError('namaLengkap', 'Nama lengkap harus diisi');
            valid = false;
        }

        // 3. Validasi Email
        if (email === '') {
            showError('email', 'Email harus diisi');
            valid = false;
        } else if (!isValidEmail(email)) {
            showError('email', 'Format email harus sesuai');
            valid = false;
        }

        // 4. Validasi NIM
        if (nim === '') {
            showError('nim', 'NIM harus diisi');
            valid = false;
        } else if (isNaN(nim)) {
            showError('nim', 'Input harus berupa angka, bukan huruf atau simbol');
            valid = false;
        }

        // 5. Validasi Nomor Telepon
        if (telepon === '') {
            showError('telepon', 'Nomor Telepon/Whatsapp harus diisi');
            valid = false;
        } else if (isNaN(telepon)) {
            showError('telepon', 'Input harus berupa angka, bukan huruf atau simbol');
            valid = false;
        }

        // 6. Validasi Universitas
        if (universitas === '') {
            showError('universitas', 'Universitas harus dipilih');
            valid = false;
        }

        // 7. Validasi Program Studi
        if (prodi === '') {
            showError('prodi', 'Program Studi harus dipilih');
            valid = false;
        }

        // 8. Validasi Checkbox
        if (!persetujuan) {
            showError('persetujuan-group', 'Harap setujui syarat dan ketentuan.');
            valid = false;
        }

        return valid; // Kembalikan status validasi (true atau false)
    }

      function showCheckboxError(groupId, message) {
        const groupElement = document.getElementById(groupId);
        const errorElement = groupElement.querySelector('.error-message'); 
        errorElement.innerText = message;
    }
    
    // Fungsi untuk menampilkan pesan error di bawah input yang sesuai
    function showError(inputId, message) {
        const inputElement = document.getElementById(inputId);
        const errorElement = inputElement.nextElementSibling; // Dapatkan elemen error (elemen setelah input)
        errorElement.innerText = message;
    }

  

    // Fungsi untuk membersihkan semua pesan error
    function clearErrors() {
        const errorMessages = document.querySelectorAll('.error-message');
        errorMessages.forEach(function(error) {
            error.innerText = '';
        });
    }

    // Fungsi untuk validasi format email menggunakan Regular Expression
    function isValidEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    }
});