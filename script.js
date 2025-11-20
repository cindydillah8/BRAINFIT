// =================================================================
//                      BANK SOAL BRAIN FIT (15 KATEGORI)
// =================================================================
const quizBank = [
    // --- Kuis 1: Fokus Matematika Sederhana (Kinestetik) ---
    {
        id: 1,
        title: "Kuis Fokus (Aritmatika Cepat)",
        variations: [
            { question: "Berapakah hasil dari 15 * 3 - 5?", options: ["40", "45", "50", "35"], answer: "40", points: 10 },
            { question: "Berapakah hasil dari 9 * 6 + 4?", options: ["54", "58", "60", "48"], answer: "58", points: 10 },
            { question: "Berapakah hasil dari 7 * 7 - 9?", options: ["40", "49", "45", "42"], answer: "40", points: 10 }
        ]
    },

    // --- Kuis 2: Memori Visual (Visual) ---
    {
        id: 2,
        title: "Kuis Memori Visual",
        variations: [
            { question: "Warna apa yang berada di posisi paling atas pada lampu lalu lintas standar?", options: ["Hijau", "Kuning", "Merah", "Biru"], answer: "Merah", points: 15 },
            { question: "Apa warna yang paling sering muncul di logo McDonald's?", options: ["Biru", "Kuning", "Merah", "Hijau"], answer: "Kuning", points: 15 },
            { question: "Selain hitam, warna apa yang mendominasi papan catur?", options: ["Putih", "Cokelat", "Merah", "Emas"], answer: "Putih", points: 15 }
        ]
    },
    
    // --- Kuis 3: Logika Pola Angka (Auditorik) ---
    {
        id: 3,
        title: "Kuis Logika (Pola Lanjutan)",
        variations: [
            { question: "Lanjutkan pola ini: 3, 6, 12, 24, ?", options: ["36", "48", "30", "40"], answer: "48", points: 12 },
            { question: "Lanjutkan pola ini: 10, 8, 11, 9, 12, ?", options: ["10", "13", "11", "14"], answer: "10", points: 12 },
            { question: "Lanjutkan pola ini: 1, 4, 9, 16, ?", options: ["20", "25", "30", "22"], answer: "25", points: 12 }
        ]
    },

    // --- Kuis 4: Stroop Effect (Visual) ---
    {
        id: 4,
        title: "Kuis Stroop (Konflik Warna)",
        variations: [
            // Perhatikan properti displayColor: warna tinta akan berbeda dari teksnya
            { question: "BIRU", displayColor: "yellow", options: ["Biru", "Kuning", "Hijau", "Merah"], answer: "Biru", points: 20 },
            { question: "MERAH", displayColor: "lime", options: ["Merah", "Hijau", "Biru", "Kuning"], answer: "Merah", points: 20 },
            { question: "KUNING", displayColor: "red", options: ["Kuning", "Merah", "Biru", "Hijau"], answer: "Kuning", points: 20 }
        ]
    },

    // --- Kuis 5: Penalaran Verbal Anagram (Auditorik) ---
    {
        id: 5,
        title: "Kuis Penalaran (Susun Kata)",
        variations: [
            { question: "Kata apakah yang terbentuk dari huruf-huruf: K-T-U-B-A?", options: ["KABUT", "BATUK", "BUTAK", "AKIBAT"], answer: "BATUK", points: 15 },
            { question: "Kata apakah yang terbentuk dari huruf-huruf: P-N-A-S-U?", options: ["PANUS", "SAPNU", "PUNAS", "PUSAN"], answer: "PUNAS", points: 15 },
            { question: "Kata apakah yang terbentuk dari huruf-huruf: R-A-K-E-T?", options: ["REKAT", "KATER", "KETAR", "TERAK"], answer: "REKAT", points: 15 }
        ]
    },

    // --- Kuis 6: Perbandingan Cepat (Kinestetik) ---
    {
        id: 6,
        title: "Kuis Perbandingan Cepat",
        variations: [
            { question: "Mana yang memiliki nilai lebih besar: 1/4 dari 20, atau 1/5 dari 30?", options: ["1/4 dari 20", "1/5 dari 30", "Sama Besar", "Tidak Bisa Diukur"], answer: "1/5 dari 30", points: 10 },
            { question: "Mana yang lebih berat: 1 kg Kapas atau 1000 gram Besi?", options: ["Kapas", "Besi", "Sama Berat", "Tidak Bisa Diukur"], answer: "Sama Berat", points: 10 },
            { question: "Mana yang lebih banyak: Jumlah hari di bulan Juni, atau di bulan November?", options: ["Juni", "November", "Sama Banyak", "Tidak Bisa Diukur"], answer: "Sama Banyak", points: 10 }
        ]
    },

    // --- Kuis 7: Logika Urutan Alfabet (Auditorik) ---
    {
        id: 7,
        title: "Kuis Logika (Urutan)",
        variations: [
            { question: "Huruf apakah yang berada dua langkah setelah huruf 'J'?", options: ["K", "L", "M", "N"], answer: "L", points: 8 },
            { question: "Huruf apakah yang berada tiga langkah sebelum huruf 'S'?", options: ["P", "O", "Q", "R"], answer: "P", points: 8 },
            { question: "Huruf apakah yang berada tepat di tengah antara 'A' dan 'I'?", options: ["E", "F", "D", "G"], answer: "E", points: 8 }
        ]
    },

    // --- Kuis 8: Pengenalan Bentuk (Visual) ---
    {
        id: 8,
        title: "Kuis Pengenalan Bentuk",
        variations: [
            { question: "Benda mana di antara berikut yang *bukan* merupakan poligon (bukan bentuk bersisi lurus)?", options: ["Segi Tiga", "Lingkaran", "Jajar Genjang", "Persegi"], answer: "Lingkaran", points: 14 },
            { question: "Berapa banyak sisi yang dimiliki oleh trapesium?", options: ["Tiga", "Empat", "Lima", "Enam"], answer: "Empat", points: 14 },
            { question: "Bentuk dengan sisi paling sedikit, selain garis lurus, adalah?", options: ["Persegi", "Segi Empat", "Segi Lima", "Segi Tiga"], answer: "Segi Tiga", points: 14 }
        ]
    },

    // --- Kuis 9: Memori Jangka Pendek Kata Kunci (Auditorik) ---
    {
        id: 9,
        title: "Kuis Memori Jangka Pendek",
        variations: [
            { question: "Kata mana yang *bukan* merupakan bagian dari nama bulan: Februari, September, April, atau **Senin**?", options: ["Februari", "September", "April", "Senin"], answer: "Senin", points: 18 },
            { question: "Kata mana yang *bukan* merupakan bagian dari nama hari: Sabtu, Rabu, Minggu, atau **Tahun**?", options: ["Sabtu", "Rabu", "Minggu", "Tahun"], answer: "Tahun", points: 18 },
            { question: "Kata mana yang *bukan* merupakan nama buah: Apel, Mangga, Jeruk, atau **Daun**?", options: ["Apel", "Mangga", "Jeruk", "Daun"], answer: "Daun", points: 18 }
        ]
    },

    // --- Kuis 10: Penalaran Warna (Visual) ---
    {
        id: 10,
        title: "Kuis Penalaran Warna",
        variations: [
            { question: "Apa hasil pencampuran warna Biru dan Merah?", options: ["Hijau", "Ungu", "Cokelat", "Oranye"], answer: "Ungu", points: 15 },
            { question: "Apa hasil pencampuran warna Kuning dan Biru?", options: ["Oranye", "Merah", "Hijau", "Cokelat"], answer: "Hijau", points: 15 },
            { question: "Apa hasil pencampuran warna Merah dan Kuning?", options: ["Hijau", "Biru", "Oranye", "Ungu"], answer: "Oranye", points: 15 }
        ]
    },

    // --- Kuis 11: Kemampuan Mengestimasi (Kinestetik) ---
    {
        id: 11,
        title: "Kuis Estimasi Cepat",
        variations: [
            { question: "Jika Anda berlari selama 45 menit dengan kecepatan rata-rata 10 km/jam, berapa jarak yang Anda tempuh?", options: ["4.5 km", "7.5 km", "10 km", "15 km"], answer: "7.5 km", points: 12 },
            { question: "Berapa detik dalam 1 jam?", options: ["360", "3600", "600", "6000"], answer: "3600", points: 12 },
            { question: "Jika sebuah pizza dipotong menjadi 8 bagian, berapa banyak potongan yang tersisa jika 3 dimakan?", options: ["3", "5", "4", "6"], answer: "5", points: 12 }
        ]
    },
    
    // --- Kuis 12: Memori Logika Urutan Acak (Auditorik) ---
    {
        id: 12,
        title: "Kuis Memori Acak",
        variations: [
            { question: "Nomor mana yang hilang dari urutan ini: 4, 8, 12, 16, 20, 24, ?", options: ["28", "26", "25", "30"], answer: "28", points: 18 },
            { question: "Nomor mana yang hilang dari urutan ini: 2, 3, 5, 7, 11, ?", options: ["13", "12", "14", "15"], answer: "13", points: 18 },
            { question: "Nomor mana yang hilang dari urutan ini: 100, 90, 81, 73, 66, ?", options: ["60", "59", "58", "61"], answer: "60", points: 18 }
        ]
    },

    // --- Kuis 13: Penalaran Deduktif (Kinestetik) ---
    {
        id: 13,
        title: "Kuis Penalaran Deduktif",
        variations: [
            { question: "Semua kucing menyukai ikan. Miko adalah kucing. Maka, Miko...?", options: ["Pasti suka ikan", "Belum tentu suka ikan", "Pasti suka keju", "Pasti suka susu"], answer: "Pasti suka ikan", points: 14 },
            { question: "Jika hari ini adalah Hari Selasa, maka besok adalah...?", options: ["Senin", "Rabu", "Kamis", "Jumat"], answer: "Rabu", points: 14 },
            // Soal jebakan logis untuk menguji ketelitian
            { question: "Jika semua burung bisa terbang, dan penguin adalah burung, maka penguin...?", options: ["Pasti bisa terbang", "Tidak bisa terbang", "Tidak pasti", "Suka berenang"], answer: "Tidak bisa terbang", points: 14 } 
        ]
    },
    
    // --- Kuis 14: Pola Geometris (Visual) ---
    {
        id: 14,
        title: "Kuis Pola Geometris",
        variations: [
            { question: "Bentuk apakah yang akan terbentuk jika dua segitiga sama sisi disatukan pada salah satu sisinya?", options: ["Persegi Panjang", "Segi Empat", "Jajar Genjang", "Belah Ketupat"], answer: "Belah Ketupat", points: 16 },
            { question: "Berapa banyak sudut tumpul yang dimiliki sebuah persegi?", options: ["Nol", "Dua", "Empat", "Satu"], answer: "Nol", points: 16 },
            { question: "Jika Anda melipat selembar kertas menjadi setengah, lalu setengah lagi, berapa lipatan yang Anda miliki?", options: ["2", "3", "4", "1"], answer: "2", points: 16 }
        ]
    },

    // --- Kuis 15: Memori Warna Acak (Visual) ---
    {
        id: 15,
        title: "Kuis Urutan Warna",
        variations: [
            { question: "Warna yang muncul di urutan ke-3 di pelangi adalah?", options: ["Kuning", "Hijau", "Biru", "Ungu"], answer: "Kuning", points: 18 },
            { question: "Warna yang berada di antara Kuning dan Biru pada roda warna adalah?", options: ["Merah", "Ungu", "Hijau", "Oranye"], answer: "Hijau", points: 18 },
            { question: "Warna yang berada di urutan ke-5 di pelangi adalah?", options: ["Jingga", "Biru", "Ungu", "Nila"], answer: "Biru", points: 18 }
        ]
    }
];

// =================================================================
//                      LOGIKA APLIKASI UTAMA
// =================================================================
let currentQuizIndex = 0;
let score = 0;
let isAnswerSelected = false;
let randomizedQuizSet = []; 
let maxPossibleScore = 0;

// Mengambil elemen-elemen dari DOM
const quizArea = document.getElementById('quiz-area');
const resultsArea = document.getElementById('results-area');
const questionNumberEl = document.getElementById('question-number');
const questionTextEl = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const nextButton = document.getElementById('next-button');
const totalScoreEl = document.getElementById('total-score');
const feedbackTextEl = document.getElementById('feedback-text');
const restartButton = document.getElementById('restart-button');

// Fungsi utilitas untuk mendapatkan integer acak
function getRandomInt(max) {
    return Math.floor(Math.random() * max);
}

// Fungsi PENTING: Untuk membuat set kuis acak dan menghitung skor maksimum
function generateRandomQuizSet() {
    randomizedQuizSet = [];
    maxPossibleScore = 0;
    
    // Memilih satu variasi secara acak dari 15 kategori yang tersedia
    quizBank.forEach(quiz => {
        const randomIndex = getRandomInt(quiz.variations.length);
        const selectedQuiz = quiz.variations[randomIndex];
        
        randomizedQuizSet.push({
            id: quiz.id,
            title: quiz.title,
            ...selectedQuiz,
            user_answered_correctly: false
        });
        maxPossibleScore += selectedQuiz.points;
    });
}

// Fungsi untuk memuat kuis saat ini
function loadQuiz() {
    if (currentQuizIndex >= randomizedQuizSet.length) {
        showResults();
        return;
    }

    const currentQuiz = randomizedQuizSet[currentQuizIndex];
    
    isAnswerSelected = false;
    nextButton.disabled = true;
    questionTextEl.classList.remove('stroop'); 

    questionNumberEl.textContent = `${currentQuiz.title} (Kuis ${currentQuizIndex + 1} dari ${randomizedQuizSet.length})`;
    questionTextEl.textContent = currentQuiz.question;
    optionsContainer.innerHTML = ''; 

    // Logika Styling Khusus untuk Kuis Stroop (ID 4)
    if (currentQuiz.id === 4) {
        questionTextEl.classList.add('stroop');
        questionTextEl.style.color = currentQuiz.displayColor; 
    } else {
        questionTextEl.style.color = '#333'; 
    }

    // Buat tombol opsi
    currentQuiz.options.forEach(option => {
        const button = document.createElement('button');
        button.textContent = option;
        button.classList.add('option-button');
        
        // Logika Styling Khusus untuk Kuis Warna (ID 10, 15)
        if ([10, 15].includes(currentQuiz.id)) {
             // Mengkonversi nama warna Indonesia ke CSS
             const cssColor = option.toLowerCase().replace('ungu', 'purple').replace('oranye', 'orange').replace('cokelat', 'brown').replace('nila', 'indigo'); 
             button.style.backgroundColor = cssColor;
             button.style.color = (cssColor === 'yellow' || cssColor === 'white' || cssColor === 'lime') ? '#333' : 'white'; 
             button.style.border = '1px solid #333';
        }
        
        button.addEventListener('click', () => selectAnswer(button, option, currentQuiz.answer, currentQuiz.points));
        optionsContainer.appendChild(button);
    });
}

// Fungsi saat opsi jawaban dipilih
function selectAnswer(selectedButton, selectedOption, correctAnswer, points) {
    if (isAnswerSelected) return;

    isAnswerSelected = true;
    nextButton.disabled = false;
    selectedButton.classList.add('selected');
    
    const currentQuiz = randomizedQuizSet[currentQuizIndex];

    if (selectedOption === correctAnswer) {
        score += points;
        currentQuiz.user_answered_correctly = true;
    } else {
        currentQuiz.user_answered_correctly = false;
    }
    
    document.querySelectorAll('.option-button').forEach(btn => btn.disabled = true);
}

// Fungsi untuk pindah ke kuis berikutnya
nextButton.addEventListener('click', () => {
    currentQuizIndex++;
    loadQuiz();
});


// =================================================================
//                 FUNGSI ANALISIS GAYA BELAJAR
// =================================================================
function analyzeLearningStyle() {
    let visualScore = 0;
    let auditoryScore = 0;
    let kinestheticScore = 0;

    // KATEGORISASI untuk 15 soal:
    // Visual (ID 2, 4, 8, 10, 14, 15): Warna, Bentuk, Stroop, Pola Geometris
    // Kinestetik (ID 1, 6, 11, 13): Kecepatan, Perbandingan, Estimasi, Penalaran Deduktif
    // Auditorik (ID 3, 5, 7, 9, 12): Pola Angka, Logika Urutan, Verbal/Anagram, Memori Acak

    randomizedQuizSet.forEach(quiz => {
        if (quiz.user_answered_correctly) {
            if ([2, 4, 8, 10, 14, 15].includes(quiz.id)) {
                visualScore += quiz.points;
            } else if ([1, 6, 11, 13].includes(quiz.id)) {
                kinestheticScore += quiz.points;
            } else if ([3, 5, 7, 9, 12].includes(quiz.id)) {
                auditoryScore += quiz.points;
            }
        }
    });

    const scores = [
        { style: "Visual 👁️ (Melihat)", total: visualScore, description: "Anda mahir memproses informasi melalui gambar, warna, dan pola. Coba gunakan peta pikiran, video, dan highlight warna saat belajar." },
        { style: "Auditorik 👂 (Mendengar)", total: auditoryScore, description: "Anda kuat dalam penalaran verbal dan urutan. Coba mendengarkan podcast, membaca keras-keras, dan berdiskusi kelompok saat belajar." },
        { style: "Kinestetik ✍️ (Melakukan)", total: kinestheticScore, description: "Anda cepat dalam perhitungan dan perbandingan cepat. Coba belajar sambil bergerak, membuat catatan tangan (praktik), dan melakukan eksperimen." }
    ];

    scores.sort((a, b) => b.total - a.total);
    const primaryStyle = scores[0];
    const secondaryStyle = scores[1];
    
    let feedbackHTML = "";
    if (primaryStyle.total === secondaryStyle.total && primaryStyle.total > 0) {
        feedbackHTML = `
            <p><strong>Hasilnya seimbang!</strong> Anda mungkin memiliki kombinasi gaya **${primaryStyle.style}** dan **${secondaryStyle.style}**. </p>
            <p style="font-size: small;">Coba gabungkan kedua metode tersebut untuk hasil maksimal.</p>
        `;
    } else {
         feedbackHTML = `
            <p>Gaya belajar yang paling menonjol berdasarkan performa Anda adalah: 
            <strong style="font-size: 1.1em; color: #ff6f61;">${primaryStyle.style}</strong></p>
            <p style="font-size: small;">${primaryStyle.description}</p>
        `;
    }

    return feedbackHTML;
}

// Fungsi untuk menampilkan hasil
function showResults() {
    quizArea.style.display = 'none';
    resultsArea.style.display = 'block';

    const percentage = (score / maxPossibleScore) * 100;
    totalScoreEl.textContent = `Skor total Anda: ${score} dari ${maxPossibleScore} (${percentage.toFixed(1)}%)`;

    // Ulasan Kinerja
    let performanceFeedback = "";
    if (percentage > 85) {
        performanceFeedback = "Fantastis! Otak Anda berada dalam kondisi puncak. Teruslah diasah!";
    } else if (percentage > 60) {
        performanceFeedback = "Sangat bagus! Kemampuan kognitif Anda solid dan cepat.";
    } else {
        performanceFeedback = "Teruslah berlatih! Kuis ini adalah cara yang bagus untuk membangun kecepatan dan akurasi berpikir Anda.";
    }
    feedbackTextEl.textContent = performanceFeedback;

    // HASIL GAYA BELAJAR
    const learningStyleHTML = analyzeLearningStyle();
    
    let styleArea = document.getElementById('learning-style-area');
    if (styleArea) {
        styleArea.remove();
    }

    styleArea = document.createElement('div');
    styleArea.id = 'learning-style-area';
    styleArea.innerHTML = `<h3>Hasil Analisis Gaya Belajar Anda</h3>${learningStyleHTML}`;
    
    // Sisipkan sebelum tombol restart
    resultsArea.insertBefore(styleArea, restartButton);
}

// Fungsi untuk memulai ulang kuis
restartButton.addEventListener('click', () => {
    currentQuizIndex = 0;
    score = 0;
    resultsArea.style.display = 'none';
    quizArea.style.display = 'block';
    generateRandomQuizSet(); // Buat set kuis baru yang unik
    loadQuiz();
});

// Fungsi untuk memulai aplikasi
function startApp() {
    generateRandomQuizSet(); // Buat set kuis unik di awal
    loadQuiz();
}

// Mulai aplikasi
startApp();