document.addEventListener("DOMContentLoaded", () => {
  
  // ==========================================
  // 1. SIMULATOR GELOMBANG RADIO (CANVAS)
  // ==========================================
  const canvas = document.getElementById("waveCanvas");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    const freqRange = document.getElementById("freqRange");
    const freqValueDisplay = document.getElementById("freqValueDisplay");
    const wavelengthText = document.getElementById("wavelengthText");
    const distanceText = document.getElementById("distanceText");
    const penetrationText = document.getElementById("penetrationText");
    const presetBtns = document.querySelectorAll(".preset-btn");

    let step = 0;

    // Set ukuran canvas internal
    function resizeCanvas() {
      canvas.width = canvas.parentElement.clientWidth - 30;
      canvas.height = 160;
    }
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Render animasi gelombang
    function drawWave() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.beginPath();
      ctx.lineWidth = 3;
      ctx.strokeStyle = "#2B7A78";

      const frequency = parseFloat(freqRange.value);
      const amplitude = 40;
      const centerY = canvas.height / 2;

      for (let x = 0; x < canvas.width; x++) {
        const y = centerY + Math.sin((x + step) * (frequency * 0.005)) * amplitude;
        if (x === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.stroke();

      step += 2; // kecepatan pergerakan gelombang
      requestAnimationFrame(drawWave);
    }

    // Update deskripsi status berdasarkan nilai slider
    function updateStatus(val) {
      if (val < 25) {
        freqValueDisplay.textContent = "Low Freq (~1 MHz AM)";
        wavelengthText.textContent = "Panjang (~300 meter)";
        distanceText.textContent = "Sangat Jauh (Antar Kota/Pulau)";
        penetrationText.textContent = "Sangat Kuat (Menembus Hambatan)";
      } else if (val < 50) {
        freqValueDisplay.textContent = "Mid Freq (~100 MHz FM)";
        wavelengthText.textContent = "Sedang (~3 meter)";
        distanceText.textContent = "Sedang (Satu Kota / Wilayah)";
        penetrationText.textContent = "Kuat Menembus Tembok/Pohon";
      } else if (val < 75) {
        freqValueDisplay.textContent = "High Freq (~1.8 GHz 4G)";
        wavelengthText.textContent = "Pendek (~16 cm)";
        distanceText.textContent = "Terbatas (Jangkauan Seluler)";
        penetrationText.textContent = "Dapat Terhalang Gedung Tebal";
      } else {
        freqValueDisplay.textContent = "Ultra High (~5 GHz Wi-Fi / 5G)";
        wavelengthText.textContent = "Sangat Pendek (~6 cm)";
        distanceText.textContent = "Pendek (Dalam Ruangan / Dekat Tower)";
        penetrationText.textContent = "Mudah Terhalang Tembok & Benda Padat";
      }
    }

    freqRange.addEventListener("input", (e) => {
      const val = e.target.value;
      updateStatus(val);
      presetBtns.forEach(b => b.classList.remove("active"));
    });

    presetBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        const val = btn.getAttribute("data-val");
        freqRange.value = val;
        updateStatus(val);
        presetBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
      });
    });

    drawWave();
  }

  // ==========================================
  // 2. KUIS INTERAKSI SINGKAT
  // ==========================================
  const quizData = [
    {
      question: "Mengapa penggunaan stasiun radio pemancar wajib memiliki Izin Stasiun Radio (ISR)?",
      options: [
        "Agar tidak menyebabkan gangguan/interferensi pada sinyal penting lainnya",
        "Hanya untuk formalitas biaya pendaftaran",
        "Agar jangkauan siaran bisa menembus luar angkasa"
      ],
      answer: 0,
      explain: "Benar! Perizinan ISR mengatur alokasi frekuensi agar sinyal tidak saling bertabrakan dengan sinyal penerbangan atau seluler."
    },
    {
      question: "Perangkat penguat sinyal HP (repeater) ilegal yang terpasang di rumah dapat menyebabkan...",
      options: [
        "Sinyal seluruh tetangga menjadi lebih lancar",
        "Kerusakan/gangguan sinyal pada jaringan seluler di daerah sekitar",
        "Listrik rumah menjadi jauh lebih hemat"
      ],
      answer: 1,
      explain: "Tepat! Penguat sinyal ilegal tanpa sertifikasi memancarkan noise/interferensi yang merusak sinyal tower seluler terdekat."
    },
    {
      question: "Siapakah lembaga pemerintah yang mengawasi penggunaan frekuensi radio di Sumatera Barat?",
      options: [
        "Dinas Perhubungan",
        "Balai Monitor Spektrum Frekuensi Radio Kelas II Padang",
        "PT Telkom Indonesia"
      ],
      answer: 1,
      explain: "Benar! Balmon Padang adalah UPT Ditjen SDPPI Kominfo yang bertugas memantau dan menertibkan spektrum frekuensi radio di Sumbar."
    }
  ];

  let currentQuiz = 0;
  let score = 0;

  const quizQuestion = document.getElementById("quizQuestion");
  const quizOptions = document.getElementById("quizOptions");
  const quizFeedback = document.getElementById("quizFeedback");
  const quizScore = document.getElementById("quizScore");
  const nextQuizBtn = document.getElementById("nextQuizBtn");

  function loadQuiz() {
    if (!quizQuestion) return;

    const data = quizData[currentQuiz];
    quizQuestion.textContent = `${currentQuiz + 1}. ${data.question}`;
    quizOptions.innerHTML = "";
    quizFeedback.classList.add("hidden");
    nextQuizBtn.classList.add("hidden");

    data.options.forEach((opt, idx) => {
      const btn = document.createElement("button");
      btn.className = "quiz-opt-btn";
      btn.textContent = opt;
      btn.addEventListener("click", () => checkAnswer(idx, data.answer, data.explain));
      quizOptions.appendChild(btn);
    });
  }

  function checkAnswer(selected, correct, explain) {
    const buttons = quizOptions.querySelectorAll(".quiz-opt-btn");
    buttons.forEach(b => b.style.pointerEvents = "none"); // Disable tombol setelah memilih

    if (selected === correct) {
      buttons[selected].classList.add("correct");
      quizFeedback.textContent = "✔ " + explain;
      quizFeedback.className = "quiz-feedback success";
      score++;
    } else {
      buttons[selected].classList.add("wrong");
      buttons[correct].classList.add("correct");
      quizFeedback.textContent = "✖ Jawaban belum tepat. " + explain;
      quizFeedback.className = "quiz-feedback error";
    }

    quizScore.textContent = `Skor: ${score} / ${quizData.length}`;
    quizFeedback.classList.remove("hidden");

    if (currentQuiz < quizData.length - 1) {
      nextQuizBtn.classList.remove("hidden");
    } else {
      nextQuizBtn.textContent = "Selesai Kuis";
      nextQuizBtn.classList.remove("hidden");
    }
  }

  if (nextQuizBtn) {
    nextQuizBtn.addEventListener("click", () => {
      currentQuiz++;
      if (currentQuiz < quizData.length) {
        loadQuiz();
      } else {
        document.getElementById("quizContainer").innerHTML = `
          <div class="text-center">
            <i class="fa-solid fa-trophy" style="font-size: 3rem; color: #D98326; margin-bottom: 15px;"></i>
            <h3>Selamat! Anda Telah Menyelesaikan Kuis</h3>
            <p style="margin-bottom: 20px;">Skor akhir Anda: <strong>${score} dari ${quizData.length}</strong> pertanyaan benar.</p>
            <button onclick="location.reload()" class="btn btn-amber">Ulangi Kuis</button>
          </div>
        `;
      }
    });
  }

  loadQuiz();
});