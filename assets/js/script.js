const video = document.getElementById('videoElement');
const finalCanvas = document.getElementById('finalCanvas');
const ctx = finalCanvas.getContext('2d');
const snapButton = document.getElementById('snapButton');
const downloadBtn = document.getElementById('downloadBtn');
const timerDisplay = document.getElementById('timerDisplay'); 
const flashEffect = document.getElementById('flash-effect'); // Pastikan ID ini ada di HTML

const FRAME_URL = 'assets/img/photo-strip-2.webp'; 
const MAX_PHOTOS = 3;
const COUNTDOWN_SECONDS = 3; 
let photoBuffer = [];
let twibbonFrame = new Image();
twibbonFrame.src = FRAME_URL;
twibbonFrame.crossOrigin = "Anonymous";
let isResetMode = false; 
let isCapturingSeries = false; // BARU: Status untuk menandakan proses 3 foto sedang berjalan

// --- KOORDINAT FRAME (Kanvas 800x2200) ---
const PHOTO_SIZE = 600; 
const PHOTO_POSITIONS = [
    { x: 103, y: 73 }, 
    { x: 100, y: 722 },
    { x: 100, y: 1371 }
];

// ----------------------------------------------------
// Z. FUNGSI EFEK JEPETAN (BARU)
// ----------------------------------------------------
function playCameraEffect() {
    if (flashEffect) {
        // 1. Reset Animasi (Penting agar animasi dapat dipicu berulang kali)
        flashEffect.style.animation = 'none';
        
        // Memaksa reflow/redraw browser (trik standar untuk me-restart animasi CSS)
        void flashEffect.offsetWidth; 

        // 2. Terapkan Animasi Flash
        // Catatan: Pastikan durasi di sini (0.3s) cocok atau lebih pendek dari penundaan di startCountdown (500ms)
        flashEffect.style.animation = 'flash 0.3s ease-out'; 
    }
}

// ----------------------------------------------------
// A. INISIALISASI KAMERA
// ----------------------------------------------------
if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
    navigator.mediaDevices.getUserMedia({ video: { width: PHOTO_SIZE, height: PHOTO_SIZE } }) 
        .then(function (stream) {
            video.srcObject = stream;
            video.play();
        })
        .catch(function (error) {
            snapButton.disabled = true;
        });
} else {
    snapButton.disabled = true;
}

twibbonFrame.onload = function() {
    ctx.fillStyle = '#12121a'; 
    ctx.fillRect(0, 0, finalCanvas.width, finalCanvas.height);
    drawFinalStrip();
};

snapButton.addEventListener('click', handleSnapOrReset); 

// ----------------------------------------------------
// B. FUNGSI PENANGAN GANDA (SNAP ATAU RESET)
// ----------------------------------------------------
function handleSnapOrReset() {
    // Cegah klik berulang jika proses 3 foto sedang berjalan
    if (isCapturingSeries) return; 

    if (isResetMode) {
        resetBooth();
    } else {
        // SETELAH KLIK PERTAMA, MULAI SERI COUNTDOWN
        isCapturingSeries = true; // Set status proses berjalan
        snapButton.disabled = true; // Nonaktifkan tombol selama seluruh seri
        startCountdown();
    }
}

// ----------------------------------------------------
// C. LOGIKA COUNTDOWN (MODIFIKASI: LOOP OTOMATIS)
// ----------------------------------------------------
function startCountdown() {
    if (photoBuffer.length >= MAX_PHOTOS) {
        // Jika sudah 3 foto, hentikan countdown dan akhiri seri
        isCapturingSeries = false; 
        return;
    }
    
    let photoNumber = photoBuffer.length + 1;
    snapButton.textContent = `Take (${photoNumber}/${MAX_PHOTOS})`; // Perbarui teks
    
    let count = COUNTDOWN_SECONDS;
    
    // Tampilkan timer dan atur kelas CSS
    timerDisplay.textContent = count;
    timerDisplay.classList.add('show-timer');
    
    const interval = setInterval(() => {
        count--;
        if (count > 0) {
            timerDisplay.textContent = count;
        } else {
            clearInterval(interval);
            timerDisplay.classList.remove('show-timer');
            timerDisplay.textContent = '';
            
            // Eksekusi pengambilan foto setelah countdown selesai
            capturePhoto(); 
            
            // Lanjut ke foto berikutnya setelah penundaan singkat
            setTimeout(() => {
                startCountdown(); // Panggil diri sendiri untuk foto berikutnya
            }, 500); // Tunggu 0.5 detik sebelum memulai hitungan mundur lagi
        }
    }, 1000);
}

// ----------------------------------------------------
// D. LOGIKA PENGAMBILAN FOTO SEBENARNYA (capturePhoto)
// ----------------------------------------------------
function capturePhoto() {
    // PICU EFEK FLASH TEPAT SEBELUM GAMBAR DIAMBIL
    playCameraEffect();
    // 1. Buat kanvas sementara untuk mirroring dan jepretan
    const tempCanvas = document.createElement('canvas');
    tempCanvas.width = video.videoWidth;
    tempCanvas.height = video.videoHeight;
    const tempCtx = tempCanvas.getContext('2d');

    // --- TRANSFORMASI MIRROR ---
    tempCtx.translate(tempCanvas.width, 0); 
    tempCtx.scale(-1, 1);                   
    tempCtx.drawImage(video, 0, 0, tempCanvas.width, tempCanvas.height);
    
    // 2. Simpan hasil jepretan
    const snappedImage = new Image();
    snappedImage.onload = () => {
        photoBuffer.push(snappedImage);
        
        // Perbarui Status Snap
        snapButton.textContent = `Take (${photoBuffer.length}/${MAX_PHOTOS})`;
        
        drawFinalStrip(); 
        
        if (photoBuffer.length === MAX_PHOTOS) {
            // --- AKTIVASI MODE RESET (Setelah 3 foto selesai) ---
            snapButton.textContent = 'Reset';
            snapButton.classList.remove('primary'); 
            snapButton.classList.add('secondary');  
            isResetMode = true; 
            snapButton.disabled = false; // Aktifkan tombol reset
        }
    };
    snappedImage.src = tempCanvas.toDataURL('image/png');
}

// ----------------------------------------------------
// E. FUNGSI UTAMA: MENGGAMBAR HASIL AKHIR (STRIP)
// ----------------------------------------------------
function drawFinalStrip() {
    ctx.clearRect(0, 0, finalCanvas.width, finalCanvas.height);
    ctx.fillStyle = '#12121a'; 
    ctx.fillRect(0, 0, finalCanvas.width, finalCanvas.height);

    photoBuffer.forEach((img, index) => {
        const pos = PHOTO_POSITIONS[index];
        ctx.drawImage(
            img, 
            0, 0, img.width, img.height, 
            pos.x, pos.y, PHOTO_SIZE, PHOTO_SIZE 
        );
    });

    if (twibbonFrame.complete) {
        ctx.drawImage(twibbonFrame, 0, 0, finalCanvas.width, finalCanvas.height);
    }
    
    downloadBtn.disabled = (photoBuffer.length < MAX_PHOTOS);
}

// ----------------------------------------------------
// F. FUNGSI RESET
// ----------------------------------------------------
function resetBooth() {
    photoBuffer = []; 
    
    // Kembalikan tombol Reset ke tombol Snap
    snapButton.textContent = `Take Photo (0/${MAX_PHOTOS})`;
    snapButton.classList.remove('secondary'); 
    snapButton.classList.add('primary');    
    
    snapButton.disabled = false;
    downloadBtn.disabled = true;
    
    isResetMode = false; 
    isCapturingSeries = false; // Reset status seri
    
    drawFinalStrip(); 
}

// ----------------------------------------------------
// G. LOGIKA UNDUH
// ----------------------------------------------------
downloadBtn.addEventListener('click', () => {
    if (photoBuffer.length < MAX_PHOTOS) return;
    const dataURL = finalCanvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = dataURL;
    a.download = 'bsi_photostrip_clash_of_minds.png';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
});