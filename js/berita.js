document.addEventListener("DOMContentLoaded", () => {

  // Data Detail Berita untuk Pop-up Modal
  const newsArticlesData = {
    "1": {
      title: "Balmon Padang Gelar Penertiban Pemancar Radio Tanpa Izin di Wilayah Pesisir Selatan",
      date: "14 Juli 2026",
      author: "Humas Balmon Padang",
      content: `
        <p><strong>PADANG</strong> - Balai Monitor Spektrum Frekuensi Radio Kelas II Padang kembali menggelar operasi penertiban pemancar radio tidak berizin di Kabupaten Pesisir Selatan, Sumatera Barat.</p>
        <p>Kegiatan ini dilaksanakan setelah tim pemantauan mendeteksi adanya siaran pengganggu yang memancar pada frekuensi yang berdekatan dengan kanal navigasi komunikasi udara dan maritim.</p>
        <p>Dalam penertiban tersebut, petugas memberikan peringatan tertulis serta melakukan pengamanan perangkat pemancar ilegal sesuai dengan ketentuan Undang-Undang Nomor 36 Tahun 1999 tentang Telekomunikasi. Masyarakat dihimbau untuk selalu mengurus Izin Stasiun Radio (ISR) sebelum mengoperasikan perangkat pemancar radio.</p>
      `
    },
    "2": {
      title: "Sosialisasi Penggunaan Izin Stasiun Radio (ISR) bagi Pengelola Radio Komunitas di Sumbar",
      date: "02 Juni 2026",
      author: "Tim Ditjen SDPPI",
      content: `
        <p><strong>PADANG</strong> - Balmon Padang menyelenggarakan kegiatan sosialisasi perizinan penggunaan frekuensi radio bagi para pengelola radio komunitas dan instansi daerah se-Sumatera Barat.</p>
        <p>Acara ini bertujuan untuk memberikan pemahaman mengenai kemudahan proses pengajuan Izin Stasiun Radio (ISR) secara online melalui aplikasi SIMS SDPPI Kominfo.</p>
        <p>Dengan sosialisasi ini, diharapkan seluruh stasiun radio komunitas dapat beroperasi secara sah, aman, dan tertib tanpa menimbulkan interferensi sinyal bagi pengguna frekuensi lainnya.</p>
      `
    },
    "3": {
      title: "Himbauan Penggunaan Perangkat Penguat Sinyal (Repeater) Berstandar Sertifikasi Kominfo",
      date: "20 Mei 2026",
      author: "Sekretariat Balmon",
      content: `
        <p><strong>PADANG</strong> - Balai Monitor Spektrum Frekuensi Radio Kelas II Padang mengimbau masyarakat umum dan pelaku usaha untuk tidak menggunakan alat penguat sinyal HP (repeater) rakitan tanpa sertifikasi resmi.</p>
        <p>Penggunaan repeater rakitan atau impor tidak bersertifikat terbukti menjadi penyebab utama penurunan kualitas sinyal (dropped call) pada tower BTS operator seluler di sekitarnya.</p>
        <p>Gunakanlah perangkat telekomunikasi yang telah terakreditasi dan memiliki label sertifikat Ditjen SDPPI Kominfo demi kenyamanan bersama.</p>
      `
    },
    "4": {
      title: "Monitoring Frekuensi Aviation: Amankan Komunikasi Penerbangan Bandara Minangkabau",
      date: "11 April 2026",
      author: "Tim Pemantauan Teknik",
      content: `
        <p><strong>PADANG PARIAMAN</strong> - Tim teknis Balmon Padang mengintensifkan kegiatan monitoring spektrum frekuensi radio di koridor lintasan udara penerbangan Bandara Internasional Minangkabau (BIM).</p>
        <p>Langkah preventif ini dilakukan untuk menjamin kebersihan frekuensi penerbangan (VHF Aviation Band 108 - 137 MHz) dari potensi gangguan radio FM melimpah (spurious emission).</p>
        <p>Hasil monitoring menunjukkan bahwa alokasi frekuensi penerbangan di kawasan BIM berada dalam kondisi bersih dan aman untuk navigasi keselamatan penerbangan.</p>
      `
    },
    "5": {
      title: "Edukasi Spektrum Radio Goes to Campus: Kenalkan Pemanfaatan Sinyal Nirkabel yang Aman",
      date: "18 Maret 2026",
      author: "Tim Edukasi Balmon",
      content: `
        <p><strong>PADANG</strong> - Bertempat di aula kampus, Balmon Padang menggelar seminar edukasi bertajuk "Mengenal Pengawasan Spektrum Frekuensi Radio di Era 5G" bersama para mahasiswa teknik.</p>
        <p>Mahasiswa diajak memahami peranan vital spektrum frekuensi radio sebagai sumber daya alam terbatas yang menggerakkan seluruh teknologi nirkabel modern saat ini.</p>
        <p>Para mahasiswa menyambut antusias demonstrasi alat ukur pemantauan frekuensi (Spectrum Analyzer) yang diperagakan langsung oleh tim teknis Balmon Padang.</p>
      `
    },
    "6": {
      title: "Jadwal Pelayanan Konsultasi Permohonan Izin Stasiun Radio (ISR) Online Tahun 2026",
      date: "05 Februari 2026",
      author: "Layanan Pelanggan ISR",
      content: `
        <p><strong>PADANG</strong> - Dalam rangka meningkatkan kualitas pelayanan publik, Balmon Kelas II Padang membuka klinik konsultasi perizinan ISR secara gratis setiap hari kerja.</p>
        <p>Masyarakat atau badan usaha yang ingin berkonsultasi mengenai alokasi frekuensi, perhitungan BHP frekuensi, serta sertifikasi perangkat dapat berkunjung langsung ke Loket Pelayanan Balmon Padang atau melalui kanal WhatsApp resmi.</p>
      `
    }
  };

  // 1. Filter Kategori Berita
  const catBtns = document.querySelectorAll(".news-cat-btn");
  const newsCards = document.querySelectorAll(".news-card");
  const newsNotFound = document.getElementById("newsNotFound");

  function filterNews() {
    const activeCategory = document.querySelector(".news-cat-btn.active").getAttribute("data-category");
    const keyword = document.getElementById("newsSearchInput").value.toLowerCase().trim();
    let visibleCount = 0;

    newsCards.forEach(card => {
      const cardCategory = card.getAttribute("data-category");
      const titleText = card.querySelector(".news-title").textContent.toLowerCase();
      const excerptText = card.querySelector(".news-excerpt").textContent.toLowerCase();

      const matchesCategory = (activeCategory === "all" || cardCategory === activeCategory);
      const matchesSearch = (titleText.includes(keyword) || excerptText.includes(keyword));

      if (matchesCategory && matchesSearch) {
        card.style.display = "flex";
        visibleCount++;
      } else {
        card.style.display = "none";
      }
    });

    if (visibleCount === 0) {
      newsNotFound.classList.remove("hidden");
    } else {
      newsNotFound.classList.add("hidden");
    }
  }

  catBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      catBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      filterNews();
    });
  });

  // 2. Pencarian Live Search Berita
  const newsSearchInput = document.getElementById("newsSearchInput");
  if (newsSearchInput) {
    newsSearchInput.addEventListener("keyup", filterNews);
  }

  // 3. Modal Pop-up Baca Selengkapnya
  const newsModal = document.getElementById("newsModal");
  const modalOverlay = document.getElementById("modalOverlay");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalBody = document.getElementById("modalBody");
  const readMoreBtns = document.querySelectorAll(".btn-read-more");

  function openModal(id) {
    const article = newsArticlesData[id];
    if (article && newsModal && modalBody) {
      modalBody.innerHTML = `
        <h2>${article.title}</h2>
        <div class="modal-meta">
          <span><i class="fa-regular fa-calendar"></i> ${article.date}</span>
          <span><i class="fa-regular fa-user"></i> ${article.author}</span>
        </div>
        <div>${article.content}</div>
      `;
      newsModal.classList.add("active");
      document.body.style.overflow = "hidden"; // Kunci scroll background
    }
  }

  function closeModal() {
    if (newsModal) {
      newsModal.classList.remove("active");
      document.body.style.overflow = "auto"; // Kembalikan scroll
    }
  }

  readMoreBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const articleId = btn.getAttribute("data-id");
      openModal(articleId);
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeModal);
  if (modalOverlay) modalOverlay.addEventListener("click", closeModal);

});