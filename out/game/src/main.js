import { drawScene } from './render.js';
import { drawHUD } from './hud.js';
import { handleShots } from './shots.js';

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const W = 1280;
const H = 720;

const state = {
    mode: 'TITLE',
    ticks: 0,
    dayMinutes: 360,
    timePhase: 'DAWN',
    caught: 0,
    coins: 0,
    spot: 'Shallows',
    gear: { rod: 1, line: 1, bait: 'Worm' },
    bobber: { x: 0, y: 0 },
    hook: { x: 0, y: 0 },
    fish: [],
    tension: 0,
    logOpen: false,
    catchCard: null
};

// Initialize some fish
for (let i = 0; i < 6; i++) {
    state.fish.push({
        x: Math.random() * W,
        y: 450 + Math.random() * 200,
        vx: (Math.random() - 0.5) * 2,
        color: ['#C0C0C0', '#FF4500', '#2E8B57', '#8B4513', '#FFD700'][i % 5]
    });
}

function update() {
    state.ticks++;
    if (state.mode !== 'TITLE' && state.mode !== 'LOG') {
        state.dayMinutes += 0.1;
        if (state.dayMinutes < 600) state.timePhase = 'DAWN';
        else if (state.dayMinutes < 1000) state.timePhase = 'NOON';
        else state.timePhase = 'DUSK';
    }

    // Move fish
    state.fish.forEach(f => {
        f.x += f.vx;
        if (f.x < 0 || f.x > W) f.vx *= -1;
    });
}

function loop() {
    update();
    
    if (!handleShots(ctx, state, W, H)) {
        drawScene(ctx, state, W, H);
        drawHUD(ctx, state, W, H);
        requestAnimationFrame(loop);
    }
}

// Input
window.addEventListener('keydown', e => {
    if (e.key === 'Enter' && state.mode === 'TITLE') state.mode = 'PLAY';
    if (e.key === ' ' && state.catchCard) state.catchCard = null;
});

loop();
