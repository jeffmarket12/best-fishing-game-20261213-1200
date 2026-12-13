import { drawScene } from './render.js';
import { drawHUD } from './hud.js';

export function handleShots(ctx, state, W, H) {
    const params = new URLSearchParams(window.location.search);
    const shot = params.get('shot');
    if (!shot) return false;

    // Reset state for deterministic shots
    state.ticks = 0;
    state.dayMinutes = 360; // 06:00
    state.timePhase = 'DAWN';
    state.caught = 0;
    state.coins = 0;
    state.spot = 'Old Pier';
    state.gear = { rod: 1, line: 1, bait: 'Worm' };
    state.bobber = { x: 600, y: 400 };
    state.hook = { x: 600, y: 550 };
    
    // (3) Ensure 7+ fish in every scene
    state.fish = [];
    const colors = ['#C0C0C0', '#FF4500', '#2E8B57', '#8B4513', '#FFD700', '#1E90FF', '#DC143C'];
    for (let i = 0; i < 7; i++) {
        state.fish.push({ x: 100 + i * 150, y: 450 + (i % 3) * 60, vx: 0.5, color: colors[i] });
    }

    if (shot === 'start') {
        state.mode = 'TITLE';
    } else if (shot === 'play') {
        state.mode = 'REELING';
        state.dayMinutes = 720; // 12:00
        state.timePhase = 'NOON';
        state.caught = 4;
        state.coins = 128;
        state.tension = 50;
    } else if (shot === 'catch') {
        state.mode = 'PLAY';
        state.dayMinutes = 1110; // 18:30
        state.timePhase = 'DUSK';
        state.caught = 9;
        state.coins = 320;
        state.catchCard = { species: 'GOLDEN KOI', weight: 3.2, value: 120 };
        // (4) Staging the leaping koi
        state.leapingKoi = { x: 800, y: 350 };
    } else if (shot === 'log') {
        state.mode = 'LOG';
        state.dayMinutes = 1140; // 19:00
        state.timePhase = 'DUSK';
        state.caught = 12;
        state.coins = 450;
        state.logOpen = true;
    }

    // Force two paints
    for (let i = 0; i < 2; i++) {
        drawScene(ctx, state, W, H);
        drawHUD(ctx, state, W, H);
        
        // (4) Draw leaping koi with splash
        if (state.leapingKoi) {
            ctx.fillStyle = '#FFD700';
            ctx.shadowBlur = 15; ctx.shadowColor = '#FFD700';
            ctx.beginPath(); ctx.ellipse(state.leapingKoi.x, state.leapingKoi.y, 40, 25, -Math.PI/4, 0, Math.PI*2); ctx.fill();
            ctx.shadowBlur = 0;
            // Droplets
            ctx.fillStyle = 'rgba(255,255,255,0.8)';
            for (let j = 0; j < 8; j++) {
                ctx.beginPath(); ctx.arc(state.leapingKoi.x + (Math.random()-0.5)*100, state.leapingKoi.y + 40 + Math.random()*20, 3, 0, Math.PI*2); ctx.fill();
            }
        }
    }
    
    window.__shotReady = true;
    return true;
}
