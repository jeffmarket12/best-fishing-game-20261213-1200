export function drawHUD(ctx, state, W, H) {
    // 1. TOP HUD BAR (Clean non-overlapping horizontal layout across 1280px)
    ctx.fillStyle = 'rgba(0, 0, 0, 0.9)';
    ctx.fillRect(0, 0, W, 55);

    // Title (left)
    ctx.fillStyle = '#FFD700';
    ctx.font = 'bold 18px sans-serif';
    ctx.fillText('DAWNCATCH', 15, 33);

    // Clock (next)
    ctx.fillStyle = '#FFF';
    ctx.font = '16px monospace';
    const hours = Math.floor(state.dayMinutes / 60).toString().padStart(2, '0');
    const mins = (state.dayMinutes % 60).toString().padStart(2, '0');
    ctx.fillText(`${hours}:${mins} ${state.timePhase}`, 145, 33);

    // Caught with fish icon
    ctx.fillStyle = '#FF7043';
    ctx.beginPath(); ctx.ellipse(290, 27, 8, 5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#FFF';
    ctx.font = '15px sans-serif';
    ctx.fillText(`CAUGHT:${state.caught}`, 305, 33);

    // Coins with coin symbol
    ctx.fillStyle = '#FFD700';
    ctx.beginPath(); ctx.arc(435, 27, 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#000';
    ctx.font = 'bold 11px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('$', 435, 31);
    ctx.textAlign = 'left';

    ctx.fillStyle = '#FFF';
    ctx.font = '15px sans-serif';
    ctx.fillText(`COINS:${state.coins}`, 450, 33);

    // Goal Bar with gradient & percentage
    ctx.fillStyle = '#FFD700';
    ctx.font = '14px sans-serif';
    ctx.fillText('GOAL', 570, 33);
    
    ctx.fillStyle = '#333';
    ctx.fillRect(615, 20, 110, 16);
    const goalGrad = ctx.createLinearGradient(615, 0, 725, 0);
    goalGrad.addColorStop(0, '#00C853');
    goalGrad.addColorStop(1, '#69F0AE');
    ctx.fillStyle = goalGrad;
    const goalPct = Math.min(1, state.coins / 300);
    ctx.fillRect(615, 20, 110 * goalPct, 16);
    ctx.strokeStyle = '#FFF';
    ctx.lineWidth = 1;
    ctx.strokeRect(615, 20, 110, 16);

    ctx.fillStyle = '#FFF';
    ctx.font = 'bold 11px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`${Math.round(goalPct * 100)}%`, 670, 32);
    ctx.textAlign = 'left';

    // Spot & Gear (right side)
    ctx.fillStyle = '#FFD700';
    ctx.font = '13px sans-serif';
    ctx.fillText(`SPOT: ${state.spot}`, 745, 24);
    ctx.fillStyle = '#CCC';
    ctx.font = '12px sans-serif';
    ctx.fillText(`Rod Lv${state.gear.rod} • Line Lv${state.gear.line} • Bait: ${state.gear.bait}`, 745, 42);

    // 2. TITLE OVERLAY (Cleanly spaced vertical layout without overlaps)
    if (state.mode === 'TITLE') {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.75)';
        ctx.fillRect(W/2 - 450, H/2 - 180, 900, 260);
        ctx.strokeStyle = 'rgba(255, 215, 0, 0.5)';
        ctx.lineWidth = 2;
        ctx.strokeRect(W/2 - 450, H/2 - 180, 900, 260);

        ctx.fillStyle = '#FFD700';
        ctx.font = 'bold 50px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('DAWNCATCH COVE', W/2, H/2 - 120);
        
        ctx.fillStyle = '#FFF';
        ctx.font = '18px sans-serif';
        ctx.fillText('Hold SPACE to cast • Watch for bite • Reel in the green tension', W/2, H/2 - 80);

        // Spot pills row inside start panel
        const spots = ['1 SHALLOWS', '2 OLD PIER (Active)', '3 DEEP ROCKS'];
        const xs = [W/2 - 260, W/2, W/2 + 260];
        spots.forEach((sp, idx) => {
            const sx = xs[idx];
            const sy = H/2 - 30;
            ctx.fillStyle = idx === 1 ? 'rgba(0, 120, 60, 0.95)' : 'rgba(30, 30, 45, 0.9)';
            ctx.fillRect(sx - 75, sy - 14, 150, 28);
            ctx.strokeStyle = idx === 1 ? '#00E676' : '#777';
            ctx.lineWidth = 2;
            ctx.strokeRect(sx - 75, sy - 14, 150, 28);

            ctx.fillStyle = idx === 1 ? '#00E676' : '#FFD700';
            ctx.font = 'bold 13px sans-serif';
            ctx.fillText(sp, sx, sy + 5);
        });

        ctx.fillStyle = '#00E676';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('Press ENTER to start your fishing day', W/2, H/2 + 25);

        ctx.fillStyle = '#FFD700';
        ctx.font = 'italic 15px sans-serif';
        ctx.fillText('Goal: Earn 300 coins from dawn to dusk', W/2, H/2 + 60);
        ctx.textAlign = 'left';
    }

    // 3. TENSION METER
    if (state.mode === 'REELING') {
        const tx = W/2 - 150;
        const ty = H - 100;
        ctx.fillStyle = 'rgba(0,0,0,0.85)';
        ctx.fillRect(tx - 15, ty - 45, 330, 85);
        ctx.strokeStyle = '#FFD700';
        ctx.lineWidth = 2;
        ctx.strokeRect(tx - 15, ty - 45, 330, 85);

        ctx.fillStyle = '#333';
        ctx.fillRect(tx, ty, 300, 22);
        ctx.fillStyle = '#00C853';
        ctx.fillRect(tx + 90, ty, 120, 22);
        ctx.fillStyle = '#FFF';
        ctx.fillRect(tx + (state.tension / 100) * 300 - 3, ty - 6, 6, 34);
        ctx.fillStyle = '#FFD700';
        ctx.font = 'bold 18px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('REEL! KEEP TENSION IN GREEN', W/2, ty - 18);
        ctx.textAlign = 'left';
    }

    // 4. CATCH CARD
    if (state.catchCard) {
        const cardGrad = ctx.createLinearGradient(W/2 - 220, H/2 - 140, W/2 + 220, H/2 + 140);
        cardGrad.addColorStop(0, '#1C1C28');
        cardGrad.addColorStop(1, '#0F0F14');
        ctx.fillStyle = cardGrad;
        ctx.fillRect(W/2 - 220, H/2 - 140, 440, 280);

        ctx.strokeStyle = '#FFD700';
        ctx.lineWidth = 4;
        ctx.strokeRect(W/2 - 220, H/2 - 140, 440, 280);
        ctx.strokeStyle = 'rgba(255, 215, 0, 0.4)';
        ctx.lineWidth = 1;
        ctx.strokeRect(W/2 - 212, H/2 - 132, 424, 264);

        ctx.fillStyle = '#FFD700';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('NEW LEGENDARY CATCH!', W/2, H/2 - 95);

        ctx.fillStyle = '#FFD700';
        ctx.font = '20px sans-serif';
        ctx.fillText('★★★★★', W/2, H/2 - 68);

        // Detailed Golden Koi Illustration on card
        ctx.save();
        ctx.translate(W/2 + 100, H/2 - 10);
        ctx.fillStyle = '#FFD700';
        ctx.beginPath(); ctx.ellipse(0, 0, 55, 32, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath();
        ctx.moveTo(-55, 0); ctx.lineTo(-80, -25); ctx.lineTo(-70, 0); ctx.lineTo(-80, 25); ctx.fill();
        ctx.fillStyle = '#FFF';
        ctx.beginPath(); ctx.ellipse(-10, -5, 25, 14, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#000';
        ctx.beginPath(); ctx.arc(35, -10, 4, 0, Math.PI * 2); ctx.fill();
        ctx.restore();

        ctx.textAlign = 'left';
        ctx.fillStyle = '#FFD700';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText(state.catchCard.species, W/2 - 190, H/2 - 15);

        ctx.fillStyle = '#FFF';
        ctx.font = '22px sans-serif';
        ctx.fillText(`Weight: ${state.catchCard.weight} kg`, W/2 - 190, H/2 + 25);

        ctx.fillStyle = '#00E676';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText(`Value: +${state.catchCard.value} coins`, W/2 - 190, H/2 + 65);

        ctx.fillStyle = '#AAA';
        ctx.font = '15px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Press SPACE to continue fishing', W/2, H/2 + 115);
        ctx.textAlign = 'left';
    }

    // 5. CATCH LOG + SHOP
    if (state.logOpen) {
        ctx.fillStyle = 'rgba(15, 15, 22, 0.96)';
        ctx.fillRect(80, 80, 1120, 560);
        ctx.strokeStyle = '#FFD700';
        ctx.lineWidth = 4;
        ctx.strokeRect(80, 80, 1120, 560);
        ctx.strokeStyle = 'rgba(255, 215, 0, 0.3)';
        ctx.lineWidth = 1;
        ctx.strokeRect(88, 88, 1104, 544);

        ctx.fillStyle = '#FFD700';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('🎣 CATCH LOG', 120, 135);
        
        ctx.fillStyle = '#FFF';
        ctx.font = '18px monospace';
        const logs = [
            'SUNPERCH    1.8kg    42c',
            'PIKE        2.4kg    68c',
            'CATFISH     3.1kg    85c',
            'GOLDEN KOI  3.2kg   120c'
        ];
        logs.forEach((line, i) => {
            const colors = ['#FF4500', '#2E8B57', '#8B4513', '#FFD700'];
            ctx.fillStyle = colors[i % colors.length];
            ctx.fillRect(120, 168 + i * 45, 16, 16);
            ctx.fillStyle = '#FFF';
            ctx.fillText(line, 148, 182 + i * 45);
        });
        ctx.fillText('--------------------------', 120, 375);
        ctx.fillStyle = '#FFD700';
        ctx.fillText('DAY TOTAL:           315c', 120, 415);

        ctx.fillStyle = '#FFD700';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('🛒 GEAR SHOP', 640, 135);

        const items = [
            { name: 'Rod Lv2', effect: '+cast distance & power', price: '150c' },
            { name: 'Line Lv2', effect: '+tension forgiveness', price: '100c' },
            { name: 'Glowworm Bait', effect: 'rarer fish attraction', price: '60c' }
        ];
        items.forEach((item, i) => {
            ctx.fillStyle = '#FFF';
            ctx.font = 'bold 18px sans-serif';
            ctx.fillText(item.name, 640, 180 + i * 65);
            ctx.fillStyle = '#AAA';
            ctx.font = '14px sans-serif';
            ctx.fillText(item.effect, 640, 202 + i * 65);

            ctx.fillStyle = '#FFD700';
            ctx.fillRect(1020, 172 + i * 65, 85, 30);
            ctx.fillStyle = '#000';
            ctx.font = 'bold 16px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(item.price, 1062, 192 + i * 65);
            ctx.textAlign = 'left';
        });

        ctx.fillStyle = '#00E676';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText(`BALANCE: ${state.coins} coins`, 640, 420);
        
        ctx.fillStyle = '#AAA';
        ctx.font = '16px sans-serif';
        ctx.fillText('Press [L] to close log & shop', 120, 600);
    }
}
