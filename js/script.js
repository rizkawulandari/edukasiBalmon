// Menunggu seluruh elemen DOM dimuat
document.addEventListener("DOMContentLoaded", () => {
  
  // 1. Fitur Toggle Menu Hamburger (Mobile)
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const navLinks = document.getElementById("navLinks");

  if (hamburgerBtn && navLinks) {
    hamburgerBtn.addEventListener("click", () => {
      navLinks.classList.toggle("active");
      
      // Ubah ikon hamburger ke ikon silang (X)
      const icon = hamburgerBtn.querySelector("i");
      if (navLinks.classList.contains("active")) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");
      } else {
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
      }
    });
  }

  // 2. Animasi Scroll Reveal saat Elemen Masuk Viewport
  const revealElements = document.querySelectorAll(".reveal");

  const revealOnScroll = () => {
    const windowHeight = window.innerHeight;
    const revealPoint = 120; // Jarak pemicu animasi dari bawah layar

    revealElements.forEach((el) => {
      const elementTop = el.getBoundingClientRect().top;
      if (elementTop < windowHeight - revealPoint) {
        el.classList.add("active");
      }
    });
  };

// Penanganan pengiriman Formulir Pengaduan (Simulasi)
const complaintForm = document.getElementById("complaintForm");

if (complaintForm) {
  complaintForm.addEventListener("submit", (e) => {
    e.preventDefault(); // Mencegah reload halaman

    // Ambil data nama
    const fullName = document.getElementById("fullName").value;

    // Tampilkan notifikasi berhasil (Simulasi)
    alert(`Terima kasih, Bpk/Ibu ${fullName}.\nLaporan pengaduan gangguan frekuensi radio Anda telah berhasil kami terima dan akan ditindaklanjuti oleh tim teknis Balmon Padang.`);

    // Reset isi form
    complaintForm.reset();
  });
}

  // Jalankan fungsi saat pengguna melakukan scrolling
  window.addEventListener("scroll", revealOnScroll);

  // Panggil sekali di awal untuk memuat elemen yang sudah terlihat di layar
  revealOnScroll();
});