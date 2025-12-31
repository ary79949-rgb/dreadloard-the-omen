// === AUDIO SUBTIL (OPTIONNEL) ===

// Fonction pour créer un ton simple (Web Audio API)
function playAmbientTone() {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    
    // Fréquence très basse et douce (type dron)
    oscillator.frequency.value = 50;
    oscillator.type = 'sine';
    
    // Volume très subtil
    gain.gain.setValueAtTime(0.02, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 4);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 4);
}

// Fonction pour son de clic discret
function playClickSound() {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    
    oscillator.frequency.setValueAtTime(150, audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(100, audioContext.currentTime + 0.1);
    
    gain.gain.setValueAtTime(0.1, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0, audioContext.currentTime + 0.1);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.1);
}

// Lance le son ambiant au chargement
window.addEventListener('load', () => {
    // Attend une interaction utilisateur (réglementation navigateur)
    document.addEventListener('click', playClickSound, { once: false });
});
