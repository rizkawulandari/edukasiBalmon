document.addEventListener("DOMContentLoaded", () => {
  
  // Data Spektrum untuk Visual Detail Box
  const spectrumData = {
    "vlf-hf": {
      title: "VLF / LF / MF / HF (Very Low - High Frequency)",
      range: "3 kHz - 30 MHz",
      badge: "Penerbangan & Maritim",
      desc: "Frekuensi gelombang panjang hingga pendek yang dapat memantul melalui lapisan ionosfer bumi, memungkinkan komunikasi jarak jauh lintas samudera.",
      apps: ["Komunikasi kapal maritim laut dalam", "Siaran radio AM gelombang menengah", "Komunikasi darurat Tim SAR & penerbangan"]
    },
    "vhf-broadcast": {
      title: "VHF Radio Broadcast Band",
      range: "88 MHz - 108 MHz",
      badge: "Penyiaran Komersial",
      desc: "Band frekuensi populer yang digunakan untuk siaran radio komersial FM dengan jangkauan lokal berkuantitas audio tinggi.",
      apps: ["Radio FM Swasta & RRI", "Radio komunitas lokal"]
    },
    "vhf-air": {
      title: "VHF Airband (Navigasi & Penerbangan)",
      range: "108 MHz - 137 MHz",
      badge: "Penerbangan (Kritis)",
      desc: "Frekuensi khusus komunikasi antara pilot pesawat terbang dan menara pengawas lalu lintas udara (ATC/Air Traffic Control). Sangat dilindungi dari interferensi.",
      apps: ["Komunikasi Menara Control ATC Bandara", "Sistem Navigasi ILS Pesawat"]
    },
    "uhf-cell": {
      title: "UHF Cellular & Digital TV Band",
      range: "470 MHz - 2100 MHz (2.1 GHz)",
      badge: "Seluler & TV Digital",
      desc: "Spektrum bernilai tinggi (Golden Spectrum) yang digunakan untuk TV Digital DVB-T2 dan jaringan telepon broadband 3G / 4G LTE.",
      apps: ["Jaringan Seluler 4G LTE All Operator", "Televisi Digital Terestrial (DVB-T2)", "Komunikasi Handy Talkie (HT) Kepolisian/TNI"]
    },
    "shf-5g": {
      title: "SHF Microwave, Wi-Fi & 5G Band",
      range: "2.4 GHz - 5.8 GHz",
      badge: "Broadband & 5G",
      desc: "Frekuensi tinggi dengan kapasitas transfer data sangat cepat namun jangkauannya terbatas. Digunakan untuk teknologi komunikasi nirkabel modern.",
      apps: ["Wi-Fi Routers & Bluetooth", "Infrastruktur Jaringan Ultra Fast 5G", "Satelit Komunikasi & Radar"]
    }
  };

  // 1. Interaksi Klik Segment Bar Spektrum
  const barSegments = document.querySelectorAll(".bar-segment");
  const detailBoxPlaceholder = document.querySelector(".detail-placeholder");
  const detailContent = document.getElementById("detailContent");
  const detailBadge = document.getElementById("detailBadge");
  const detailTitle = document.getElementById("detailTitle");
  const detailRange = document.getElementById("detailRange");
  const detailDesc = document.getElementById("detailDesc");
  const detailAppsList = document.getElementById("detailAppsList");

  barSegments.forEach(segment => {
    segment.addEventListener("click", () => {
      // Toggle class selected
      barSegments.forEach(s => s.classList.remove("selected"));
      segment.classList.add("selected");

      const id = segment.getAttribute("data-id");
      const data = spectrumData[id];

      if (data) {
        // Tampilkan content detail
        detailBoxPlaceholder.classList.add("hidden");
        detailContent.classList.remove("hidden");

        detailBadge.textContent = data.badge;
        detailTitle.textContent = data.title;
        detailRange.innerHTML = `<strong>Rentang:</strong> ${data.range}`;
        detailDesc.textContent = data.desc;

        // Render daftar aplikasi
        detailAppsList.innerHTML = "";
        data.apps.forEach(app => {
          const li = document.createElement("li");
          li.textContent = app;
          detailAppsList.appendChild(li);
        });
      }
    });
  });

  // 2. Filter Kategori Spektrum
  const filterBtns = document.querySelectorAll(".filter-btn");

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const category = btn.getAttribute("data-filter");

      // Filter Bar Visual
      barSegments.forEach(segment => {
        if (category === "all" || segment.getAttribute("data-category") === category) {
          segment.style.opacity = "1";
          segment.style.pointerEvents = "auto";
        } else {
          segment.style.opacity = "0.2";
          segment.style.pointerEvents = "none";
        }
      });

      // Filter Baris Tabel
      const tableRows = document.querySelectorAll("#spectrumTable tbody tr");
      tableRows.forEach(row => {
        if (category === "all" || row.getAttribute("data-category") === category) {
          row.style.display = "";
        } else {
          row.style.display = "none";
        }
      });
    });
  });

  // 3. Pencarian Live Pada Tabel (Filter Search Bar)
  const tableSearch = document.getElementById("tableSearch");
  if (tableSearch) {
    tableSearch.addEventListener("keyup", (e) => {
      const keyword = e.target.value.toLowerCase();
      const tableRows = document.querySelectorAll("#spectrumTable tbody tr");

      tableRows.forEach(row => {
        const text = row.textContent.toLowerCase();
        if (text.includes(keyword)) {
          row.style.display = "";
        } else {
          row.style.display = "none";
        }
      });
    });
  }

});