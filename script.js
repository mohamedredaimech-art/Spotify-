// عناصر DOM
const audioPlayer = document.getElementById('audio-player');
const playBtn = document.getElementById('play');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const progress = document.getElementById('progress');
const currentTimeEl = document.getElementById('current-time');
const durationEl = document.getElementById('duration');
const volumeControl = document.getElementById('volume');
const songs = document.querySelectorAll('.song');
const currentCover = document.getElementById('current-cover');
const currentTitle = document.getElementById('current-title');
const currentArtist = document.getElementById('current-artist');

// حالة المشغل
let isPlaying = false;
let currentSongIndex = 0;

// تحميل الأغنية
function loadSong(songElement) {
    const songSrc = songElement.getAttribute('data-song');
    const coverSrc = songElement.getAttribute('data-cover');
    const title = songElement.getAttribute('data-title');
    const artist = songElement.getAttribute('data-artist');
    
    audioPlayer.src = songSrc;
    currentCover.src = coverSrc;
    currentTitle.textContent = title;
    currentArtist.textContent = artist;
    
    // إزالة التنشيط من جميع الأغاني
    songs.forEach(song => song.classList.remove('active'));
    // تنشيط الأغنية الحالية
    songElement.classList.add('active');
    
    if (isPlaying) {
        audioPlayer.play();
    }
}

// تشغيل الأغنية
function playSong() {
    isPlaying = true;
    playBtn.innerHTML = '<i class="fas fa-pause"></i>';
    audioPlayer.play();
}

// إيقاف الأغنية
function pauseSong() {
    isPlaying = false;
    playBtn.innerHTML = '<i class="fas fa-play"></i>';
    audioPlayer.pause();
}

// التبديل بين التشغيل والإيقاف
function togglePlay() {
    if (isPlaying) {
        pauseSong();
    } else {
        playSong();
    }
}

// تحديث شريط التقدم
function updateProgress(e) {
    const { duration, currentTime } = e.srcElement;
    const progressPercent = (currentTime / duration) * 100;
    progress.value = progressPercent;
    
    // تحديث الوقت
    const durationMinutes = Math.floor(duration / 60);
    let durationSeconds = Math.floor(duration % 60);
    if (durationSeconds < 10) durationSeconds = `0${durationSeconds}`;
    
    const currentMinutes = Math.floor(currentTime / 60);
    let currentSeconds = Math.floor(currentTime % 60);
    if (currentSeconds < 10) currentSeconds = `0${currentSeconds}`;
    
    if (duration) {
        durationEl.textContent = `${durationMinutes}:${durationSeconds}`;
    }
    currentTimeEl.textContent = `${currentMinutes}:${currentSeconds}`;
}

// تعيين تقدم الأغنية
function setProgress(e) {
    const width = this.clientWidth;
    const clickX = e.offsetX;
    const duration = audioPlayer.duration;
    audioPlayer.currentTime = (clickX / width) * duration;
}

// تعيين مستوى الصوت
function setVolume() {
    audioPlayer.volume = this.value;
}

// الأحداث
playBtn.addEventListener('click', togglePlay);
prevBtn.addEventListener('click', prevSong);
nextBtn.addEventListener('click', nextSong);
audioPlayer.addEventListener('timeupdate', updateProgress);
audioPlayer.addEventListener('ended', nextSong);
progress.addEventListener('click', setProgress);
volumeControl.addEventListener('input', setVolume);

// اختيار أغنية من القائمة
songs.forEach(song => {
    song.addEventListener('click', () => {
        currentSongIndex = Array.from(songs).indexOf(song);
        loadSong(song);
        playSong();
    });
});

// تحميل أول أغاني عند بدء التشغيل
window.addEventListener('load', () => {
    loadSong(songs[0]);
});