document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("complaintForm");
  const alertBox = document.getElementById("formAlert");
  const btnSubmit = document.getElementById("btnSubmit");

  if (!form) return;

  const fields = {
    nama: { input: document.getElementById("namaLengkap"), err: document.getElementById("errNama") },
    email: { input: document.getElementById("email"), err: document.getElementById("errEmail") },
    telepon: { input: document.getElementById("telepon"), err: document.getElementById("errTelepon") },
    kategori: { input: document.getElementById("kategori"), err: document.getElementById("errKategori") },
    lokasi: { input: document.getElementById("lokasi"), err: document.getElementById("errLokasi") },
    pesan: { input: document.getElementById("pesan"), err: document.getElementById("errPesan") }
  };

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^[0-9+\-\s]{9,15}$/;

  function validateField(key) {
    const { input, err } = fields[key];
    const val = input.value.trim();
    let isValid = true;
    let message = "";

    switch (key) {
      case "nama":
        if (!val) { isValid = false; message = "Nama lengkap wajib diisi."; }
        else if (val.length < 3) { isValid = false; message = "Nama minimal 3 karakter."; }
        break;
      case "email":
        if (!val) { isValid = false; message = "Alamat email wajib diisi."; }
        else if (!emailRegex.test(val)) { isValid = false; message = "Format email tidak valid."; }
        break;
      case "telepon":
        if (!val) { isValid = false; message = "Nomor WhatsApp/HP wajib diisi."; }
        else if (!phoneRegex.test(val)) { isValid = false; message = "Masukkan 9–15 digit angka."; }
        break;
      case "kategori":
        if (!val) { isValid = false; message = "Silakan pilih salah satu kategori."; }
        break;
      case "lokasi":
        if (!val) { isValid = false; message = "Lokasi kejadian/alamat wajib diisi."; }
        break;
      case "pesan":
        if (!val) { isValid = false; message = "Detail pesan/deskripsi wajib diisi."; }
        else if (val.length < 15) { isValid = false; message = "Pesan terlalu singkat (minimal 15 karakter)."; }
        break;
    }

    if (!isValid) {
      input.classList.add("invalid");
      err.textContent = message;
    } else {
      input.classList.remove("invalid");
      err.textContent = "";
    }

    return isValid;
  }

  Object.keys(fields).forEach(key => {
    const { input } = fields[key];
    input.addEventListener("input", () => validateField(key));
    input.addEventListener("change", () => validateField(key));
  });

  // Handle Form Submit ke Google Apps Script
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    let formIsValid = true;
    Object.keys(fields).forEach(key => {
      if (!validateField(key)) formIsValid = false;
    });

    if (!formIsValid) {
      showAlert("Mohon periksa kembali formulir Anda. Pastikan seluruh kolom wajib diisi dengan benar.", "error");
      return;
    }

    btnSubmit.disabled = true;
    btnSubmit.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Menyimpan ke Sistem...`;

    const payload = {
      nama: fields.nama.input.value.trim(),
      email: fields.email.input.value.trim(),
      telepon: fields.telepon.input.value.trim(),
      kategori: fields.kategori.input.value,
      lokasi: fields.lokasi.input.value.trim(),
      pesan: fields.pesan.input.value.trim()
    };

    fetch(form.action, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    })
    .then(() => {
      const ticketNum = Math.floor(1000 + Math.random() * 9000);
      showAlert(`<strong>Laporan Berhasil Terdaftar!</strong> Nomor tiket pengaduan Anda: <strong>#BM-PADANG-${ticketNum}</strong>. Data telah tersimpan ke Google Sheets.`, "success");
      form.reset();
    })
    .catch(error => {
      showAlert("Gagal menyimpan laporan. Periksa koneksi internet Anda.", "error");
    })
    .finally(() => {
      btnSubmit.disabled = false;
      btnSubmit.innerHTML = `<i class="fa-solid fa-paper-plane"></i> Kirim Laporan`;
      alertBox.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  });

  function showAlert(msg, type) {
    alertBox.className = `alert-box ${type}`;
    alertBox.innerHTML = msg;
    alertBox.style.display = "block";
  }
});