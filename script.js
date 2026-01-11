// 1. Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// 2. Slider Logic
let slideIndex = 0;
const slides = document.querySelectorAll('.slide');

function moveSlide(n) {
    slides[slideIndex].classList.remove('active');
    slideIndex = (slideIndex + n + slides.length) % slides.length;
    slides[slideIndex].classList.add('active');
}

// 3. Popup Close
function closePopup() {
    document.getElementById('popup-overlay').style.display = 'none';
}

// 4. Real-time Table Filter & Search
function filterTable() {
    const input = document.getElementById('searchInput').value.toLowerCase();
    const filter = document.getElementById('filterSelect').value.toLowerCase();
    const rows = document.querySelectorAll('#dataTable tbody tr');

    rows.forEach(row => {
        const name = row.cells[0].innerText.toLowerCase();
        const part = row.cells[1].innerText.toLowerCase();
        
        const matchesSearch = name.includes(input);
        const matchesCategory = filter === "" || part === filter;
        
        row.style.display = (matchesSearch && matchesCategory) ? "" : "none";
    });
}

// 5. Quiz Logic (10 Soal Berdasarkan Video)
const questions = [
    { q: "Apa fungsi utama Spul?", a: "Menciptakan arus listrik AC", opt: ["Menyimpan listrik", "Menciptakan arus listrik AC", "Memperkecil arus"] },
    { q: "Komponen apa yang menyearahkan AC ke DC?", a: "Kiprok", opt: ["Aki", "Kiprok", "Koil"] },
    { q: "Kelistrikan motor dibagi dua, yaitu Electrical Engine dan...?", a: "Electrical Body", opt: ["Electrical Body", "Electrical Wheel", "Electrical Light"] },
    { q: "Sinyal waktu pengapian dikirimkan oleh?", a: "Pulser", opt: ["Busi", "Pulser", "Koil"] },
    { q: "Satuan tegangan yang diperbesar oleh koil adalah?", a: "Ribuan Volt", opt: ["12 Volt", "24 Volt", "Ribuan Volt"] },
    { q: "Fungsi utama Aki adalah?", a: "Penyimpan arus listrik DC", opt: ["Penyimpan arus listrik DC", "Penyaring bensin", "Pemberi percikan api"] },
    { q: "Alat yang membuat lampu sein berkedip?", a: "Flasher", opt: ["Kiprok", "Flasher", "Busi"] },
    { q: "Syarat motor hidup salah satunya ada pengapian, bensin, dan...?", a: "Kompresi", opt: ["Air", "Kompresi", "Oli"] },
    { q: "Komponen pengatur pengapian elektronik modern?", a: "CDI / ECU", opt: ["Koil", "CDI / ECU", "Magnet"] },
    { q: "Apa yang terjadi jika kiprok rusak?", a: "Aki drop atau overcharge", opt: ["Ban bocor", "Rantai putus", "Aki drop atau overcharge"] }
];

const quizBox = document.getElementById('quiz-box');
questions.forEach((q, i) => {
    let html = `<div class="quiz-item"><p><strong>${i+1}. ${q.q}</strong></p>`;
    q.opt.forEach(o => {
        html += `<label style="display:block; margin:8px 0; cursor:pointer;"><input type="radio" name="q${i}" value="${o}"> ${o}</label>`;
    });
    html += `</div>`;
    quizBox.innerHTML += html;
});

function calculateScore() {
    let score = 0;
    questions.forEach((q, i) => {
        const selected = document.querySelector(`input[name="q${i}"]:checked`);
        if (selected && selected.value === q.a) score++;
    });
    document.getElementById('result').innerHTML = `<h3>Skor Akhir: ${score * 10} / 100</h3>`;
}