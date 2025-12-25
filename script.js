document.addEventListener('DOMContentLoaded', () => {
    const cardContainer = document.querySelector('.card-container');
    const card = document.querySelector('.card');
    const snowContainer = document.getElementById('snow-container');

    // Toggle card open/close
    let musicStarted = false;
    cardContainer.addEventListener('click', () => {
        card.classList.toggle('open');
        if (card.classList.contains('open')) {
            createHearts();
            if (!musicStarted) {
                // Resume audio context if suspended (browser policy)
                playJingleBells();
                musicStarted = true;
            }
        }
    });

    // Create Snowflakes
    function createSnowflake() {
        const snowflake = document.createElement('div');
        snowflake.classList.add('snowflake');
        snowflake.innerHTML = '❄';

        // Randomize Start Position and Size
        snowflake.style.left = Math.random() * 100 + 'vw';
        snowflake.style.animationDuration = Math.random() * 3 + 2 + 's'; // 2-5s fall time
        snowflake.style.opacity = Math.random();
        snowflake.style.fontSize = Math.random() * 10 + 10 + 'px';

        snowContainer.appendChild(snowflake);

        // Remove snowflake after animation
        setTimeout(() => {
            snowflake.remove();
        }, 5000);
    }

    // Music Note Frequencies
    const NOTES = {
        'C4': 261.63, 'D4': 293.66, 'E4': 329.63, 'F4': 349.23,
        'G4': 392.00, 'A4': 440.00, 'B4': 493.88, 'C5': 523.25,
        'D5': 587.33, 'E5': 659.25
    };

    // Simple Jingle Bells Melody
    const MELODY = [
        { note: 'E4', duration: 0.2 }, { note: 'E4', duration: 0.2 }, { note: 'E4', duration: 0.4 }, // Jingle bells
        { note: 'E4', duration: 0.2 }, { note: 'E4', duration: 0.2 }, { note: 'E4', duration: 0.4 }, // Jingle bells
        { note: 'E4', duration: 0.2 }, { note: 'G4', duration: 0.2 }, { note: 'C4', duration: 0.2 }, { note: 'D4', duration: 0.1 }, { note: 'E4', duration: 0.6 }, // Jingle all the way
        { note: 'F4', duration: 0.2 }, { note: 'F4', duration: 0.2 }, { note: 'F4', duration: 0.2 }, { note: 'F4', duration: 0.2 },
        { note: 'F4', duration: 0.2 }, { note: 'E4', duration: 0.2 }, { note: 'E4', duration: 0.2 }, { note: 'E4', duration: 0.1 }, { note: 'E4', duration: 0.1 },
        { note: 'E4', duration: 0.2 }, { note: 'D4', duration: 0.2 }, { note: 'D4', duration: 0.2 }, { note: 'E4', duration: 0.2 },
        { note: 'D4', duration: 0.4 }, { note: 'G4', duration: 0.4 } // Oh what fun...
    ];

    function playNote(freq, duration, startTime, audioCtx) {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();

        osc.type = 'sine'; // Bell-ish tone
        osc.frequency.value = freq;

        // Envelope for bell sound (sharp attack, long decay)
        gain.gain.setValueAtTime(0, startTime);
        gain.gain.linearRampToValueAtTime(0.3, startTime + 0.05); // Attack
        gain.gain.exponentialRampToValueAtTime(0.01, startTime + duration); // Decay

        osc.connect(gain);
        gain.connect(audioCtx.destination);

        osc.start(startTime);
        osc.stop(startTime + duration + 0.1);
    }

    function playJingleBells() {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!AudioContext) return;

        const audioCtx = new AudioContext();
        let currentTime = audioCtx.currentTime;

        MELODY.forEach(tone => {
            if (NOTES[tone.note]) {
                playNote(NOTES[tone.note], tone.duration, currentTime, audioCtx);
            }
            currentTime += tone.duration + 0.05; // Small gap between notes
        });
    }

    // Create Floating Hearts
    function createHearts() {
        const heartContainer = document.querySelector('.card-inside');

        for (let i = 0; i < 15; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                heart.classList.add('heart');
                heart.innerHTML = '❤';

                heart.style.left = Math.random() * 80 + 10 + '%';
                heart.style.top = '70%';
                heart.style.animationDuration = Math.random() * 1 + 1 + 's';
                heart.style.fontSize = Math.random() * 1.5 + 1 + 'rem';

                // Ensure it appends to the card-inside
                if (heartContainer) {
                    heartContainer.appendChild(heart);
                }

                setTimeout(() => {
                    heart.remove();
                }, 2000);
            }, i * 100);
        }
    }

    // Generate snow continuously
    setInterval(createSnowflake, 100);
});
