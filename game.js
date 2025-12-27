// Configurações do Jogo
const game = {
    hour: 0,
    power: 100,
    musicBox: 100,
    isMaskOn: false,
    isMonitorUp: false,
    isLightOn: false,
    currentCam: 1,
    aiDifficulty: {
        toyFreddy: 5,
        toyBonnie: 5,
        toyChica: 5,
        puppet: 10
    }
};

// Elementos do DOM
const office = document.getElementById('office');
const mask = document.getElementById('mask-overlay');
const monitor = document.getElementById('monitor');
const powerDisplay = document.getElementById('power');
const clockDisplay = document.getElementById('clock');

// --- SISTEMA DE DEFESA ---

function toggleMask(state) {
    if (game.isMonitorUp) return;
    game.isMaskOn = state;
    mask.style.display = state ? 'block' : 'none';
}

function toggleMonitor() {
    if (game.isMaskOn) return;
    game.isMonitorUp = !game.isMonitorUp;
    monitor.style.display = game.isMonitorUp ? 'flex' : 'none';
}

function toggleLight(state) {
    if (game.isMonitorUp || game.isMaskOn) {
        game.isLightOn = false;
    } else {
        game.isLightOn = state;
    }
    office.className = game.isLightOn ? 'room light-on' : 'room light-off';
}

// --- SISTEMA DE CÂMERAS ---

function changeCamera(num) {
    game.currentCam = num;
    document.getElementById('cam-label').innerText = `CAM ${num < 10 ? '0' + num : num}`;
    // Adicione aqui a troca de imagens: camImage.src = `img/cam${num}.jpg`;
}

// --- LOOP PRINCIPAL (Update) ---

setInterval(() => {
    // 1. Relógio (cada 60 segundos reais = 1 hora no jogo)
    // Para teste, vamos usar a cada 45 segundos
    // (Implementação simples de tempo)

    // 2. Consumo de Energia
    if (game.isLightOn && game.power > 0) {
        game.power -= 0.2;
        powerDisplay.innerText = Math.max(0, Math.floor(game.power));
    }

    // 3. Music Box (Puppet)
    if (game.musicBox > 0) {
        game.musicBox -= 0.15; // Velocidade que descarrega
    } else {
        console.log("JUMPSCARE: PUPPET!");
    }
}, 100);

// --- CONTROLES DE TECLADO ---

window.addEventListener('keydown', (e) => {
    if (e.code === 'ControlLeft' || e.code === 'ControlRight') toggleLight(true);
    if (e.code === 'Space') toggleMask(true);
    if (e.key.toLowerCase() === 'e') toggleMonitor();
});

window.addEventListener('keyup', (e) => {
    if (e.code === 'ControlLeft' || e.code === 'ControlRight') toggleLight(false);
    if (e.code === 'Space') toggleMask(false);
});

// Mecânica de carregar a caixinha
document.getElementById('wind-button').addEventListener('mousedown', () => {
    const wind = setInterval(() => {
        if (game.musicBox < 100) game.musicBox += 3;
    }, 100);
    document.getElementById('wind-button').onmouseup = () => clearInterval(wind);
});
