import { drawScene } from './render.js';
import { drawHUD } from './hud.js';

export function handleShots(ctx, state, W, H) {
    const params = new URLSearchParams(window.location.search);
    const shot = params.get('shot');
    if (!shot) return false;

    state.ticks = 0;
    state.dayMinutes = 360;
    state.timePhase = 'DAWN';
    state.caught = 0;
    state.coins = 0;
    state.spot = 'Old Pier';
    state.gear = { rod: 1, line: 1, bait: 'Worm' };
    state.bobber = { x: 600, y: 400 };
    state.hook = { x: 600, y: 550 };
    
    state.fish = [];
    const colors = ['#C0C0C0', '#FF4500', '#2E8B57', '#8B4513', '#FFD700', '#1E90FF', '#DC143C'];
    for (let i = 0; i < 7; i++) {
        state.fish.push({ x: 100 + i * 150, y: 450 + (i % 3) * 60, vx: 0.5, color: colors[i] });
    }

    if (shot === 'start') {
        state.mode = 'TITLE';
    } else if (shot === 'play') {
        state.mode = 'REELING';
        state.dayMinutes = 720;
        state.timePhase = 'NOON';
        state.caught = 4;
        state.coins = 128;
        state.tension = 50;
        state.biteMarker = true; // Yellow '!' bite
    } else if (shot === 'catch') {
        state.mode = 'PLAY';
        state.dayMinutes = 1110;
        state.timePhase = 'DUSK';
        state.caught = 9;
        state.coins = 320;
        state.catchCard = { species: 'GOLDEN KOI', weight: 3.2, value: 120 };
        state.leapingKoi = { x: 800, y: 350 };
    } else if (shot === 'log') {
        state.mode = 'LOG';
        state.dayMinutes = 1140;
        state.timePhase = 'DUSK';
        state.caught = 12;
        state.coins = 450;
        state.logOpen = true;
    }

    for (let i = 0; i < 2; i++) {
        drawScene(ctx, state, W, H);
        drawHUD(ctx, state, W, H);
        
        if (state.mode === 'TITLE') {
            ctx.fillStyle = '#FFF';
            ctx.font = 'bold 20px sans-serif';
            ctx.fillText('1 SHALLOWS', 300, 430);
            ctx.fillText('2 OLD PIER', 600, 430);
            ctx.fillText('3 DEEP ROCKS', 900, 430);
            ctx.font = '24px italic sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('One day, dawn to dusk, 300 coins', W/2, H/2 + 120);
            ctx.textAlign = 'left';
        }

        if (state.leapingKoi) {
            ctx.fillStyle = '#FFD700';
            ctx.shadowBlur = 15; ctx.shadowColor = '#FFD700';
            ctx.beginPath(); ctx.ellipse(state.leapingKoi.x, state.leapingKoi.y, 40, 25, -Math.PI/4, 0, Math.PI*2); ctx.fill();
            ctx.shadowBlur = 0;
            ctx.fillStyle = 'rgba(255,255,255,0.8)';
            for (let j = 0; j < 8; j++) {
                ctx.beginPath(); ctx.arc(state.leapingKoi.x + (Math.random()-0.5)*100, state.leapingKoi.y + 40 + Math.random()*20, 3, 0, Math.PI*2); ctx.fill();
            }
        }
    }
    
    window.__shotReady = true;
    return true;
}
