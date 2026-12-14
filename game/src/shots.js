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
    state.bobber = { x: 600, y: 425 };
    state.hook = { x: 600, y: 550 };
    
    state.fish = [];
    const colors = ['#C0C0C0', '#FF4500', '#2E8B57', '#8B4513', '#FFD700', '#1E90FF', '#DC143C'];
    for (let i = 0; i < 7; i++) {
        state.fish.push({ x: 120 + i * 160, y: 460 + (i % 3) * 65, vx: 0.5, color: colors[i] });
    }

    if (shot === 'start') {
        state.mode = 'TITLE';
        state.dayMinutes = 360;
        state.timePhase = 'DAWN';
    } else if (shot === 'play') {
        state.mode = 'REELING';
        state.dayMinutes = 720;
        state.timePhase = 'NOON';
        state.caught = 4;
        state.coins = 128;
        state.tension = 52;
        state.biteMarker = true; // Hooked fish + bite '!`
        state.bobber = { x: 620, y: 430 };
    } else if (shot === 'catch') {
        state.mode = 'PLAY';
        state.dayMinutes = 1110;
        state.timePhase = 'DUSK';
        state.caught = 9;
        state.coins = 320;
        state.catchCard = { species: 'GOLDEN KOI', weight: 3.2, value: 120 };
        state.leapingKoi = { x: 1030, y: 315 };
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

        if (state.leapingKoi) {
            // Detailed leaping Golden Koi illustration
            ctx.save();
            ctx.translate(state.leapingKoi.x, state.leapingKoi.y);
            ctx.rotate(-0.45);
            ctx.shadowBlur = 18; ctx.shadowColor = '#FFD700';

            // Body
            ctx.fillStyle = '#FFD700';
            ctx.beginPath(); ctx.ellipse(0, 0, 52, 28, 0, 0, Math.PI * 2); ctx.fill();
            
            // Orange/White patch
            ctx.fillStyle = '#FF4500';
            ctx.beginPath(); ctx.ellipse(-12, -3, 20, 12, 0, 0, Math.PI * 2); ctx.fill();
            
            // Forked tail
            ctx.fillStyle = '#FFD700';
            ctx.beginPath();
            ctx.moveTo(-52, 0); ctx.lineTo(-76, -20); ctx.lineTo(-64, 0); ctx.lineTo(-76, 20); ctx.fill();

            // Whisker barbels & eye
            ctx.strokeStyle = '#FFD700'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(40, -4); ctx.quadraticCurveTo(55, -12, 62, -15); ctx.stroke();
            ctx.fillStyle = '#000';
            ctx.beginPath(); ctx.arc(32, -8, 3, 0, Math.PI * 2); ctx.fill();

            ctx.restore();
            ctx.shadowBlur = 0;

            // Water splashes
            ctx.fillStyle = 'rgba(255,255,255,0.9)';
            for (let j = 0; j < 12; j++) {
                ctx.beginPath();
                ctx.arc(state.leapingKoi.x + ((j * 17) % 90) - 45, state.leapingKoi.y + 35 + (j * 5) % 18, 3 + (j % 2), 0, Math.PI*2);
                ctx.fill();
            }
        }
    }
    
    window.__shotReady = true;
    return true;
}
