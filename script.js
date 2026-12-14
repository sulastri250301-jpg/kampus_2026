const form = document.getElementById('formPmb');
const pesan = document.getElementById('pesan');

form.addEventListener('submit', function (event) {
  event.preventDefault();
  const nama = document.getElementById('nama').value.trim();

  if (!nama) {
    pesan.textContent = 'Silakan isi nama lengkap.';
    return;
  }

  pesan.textContent = 'Terima kasih, ' + nama + '! Simulasi minat PMB Informatika UNCP berhasil. Data tidak dikirim.';
  form.reset();
});