export function drawHUD(ctx, state, W, H) {
    // 1. TOP HUD BAR
    ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
    ctx.fillRect(0, 0, W, 70);

    ctx.fillStyle = '#FFD700';
    ctx.font = 'bold 22px sans-serif';
    ctx.fillText('DAWNCATCH COVE', 20, 42);

    ctx.fillStyle = '#FFF';
    ctx.font = '20px monospace';
    const hours = Math.floor(state.dayMinutes / 60).toString().padStart(2, '0');
    const mins = (state.dayMinutes % 60).toString().padStart(2, '0');
    ctx.fillText(`${hours}:${mins} ${state.timePhase}`, 240, 42);
    
    ctx.fillText(`CAUGHT: ${state.caught}`, 460, 42);
    ctx.fillText(`COINS: ${state.coins}`, 620, 42);
    
    // Goal Bar
    ctx.fillText('GOAL:', 780, 42);
    ctx.fillStyle = '#333';
    ctx.fillRect(850, 25, 120, 20);
    ctx.fillStyle = '#00E676';
    const goalPct = Math.min(1, state.coins / 300);
    ctx.fillRect(850, 25, 120 * goalPct, 20);
    ctx.strokeStyle = '#FFF';
    ctx.strokeRect(850, 25, 120, 20);

    ctx.fillStyle = '#FFF';
    ctx.font = '16px sans-serif';
    ctx.fillText(`SPOT: ${state.spot}`, 1000, 32);
    ctx.fillText(`ROD Lv${state.gear.rod} LINE Lv${state.gear.line} BAIT: ${state.gear.bait}`, 1000, 55);

    // 2. TITLE OVERLAY (Removed dark overlay for better dawn view)
    if (state.mode === 'TITLE') {
        ctx.fillStyle = '#FFD700';
        ctx.font = 'bold 72px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('DAWNCATCH COVE', W/2, H/2 - 40);
        ctx.fillStyle = '#FFF';
        ctx.font = '24px sans-serif';
        ctx.fillText('Hold SPACE to cast • Watch for the bite • Reel in the green', W/2, H/2 + 20);
        ctx.fillText('Press ENTER to start', W/2, H/2 + 80);
        ctx.textAlign = 'left';
    }

    // 3. TENSION METER
    if (state.mode === 'REELING') {
        const tx = W/2 - 150;
        const ty = H - 100;
        ctx.fillStyle = 'rgba(0,0,0,0.7)';
        ctx.fillRect(tx - 10, ty - 40, 320, 80);
        ctx.fillStyle = '#444';
        ctx.fillRect(tx, ty, 300, 20);
        ctx.fillStyle = '#00C853';
        ctx.fillRect(tx + 90, ty, 120, 20);
        ctx.fillStyle = '#FFF';
        ctx.fillRect(tx + (state.tension / 100) * 300 - 2, ty - 5, 4, 30);
        ctx.fillStyle = '#FFF';
        ctx.font = 'bold 18px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('REEL! KEEP TENSION IN GREEN', W/2, ty - 15);
        ctx.textAlign = 'left';
    }

    // 4. CATCH CARD
    if (state.catchCard) {
        ctx.fillStyle = 'rgba(0,0,0,0.85)';
        ctx.fillRect(W/2 - 200, H/2 - 120, 400, 240);
        ctx.strokeStyle = '#FFD700';
        ctx.lineWidth = 3;
        ctx.strokeRect(W/2 - 200, H/2 - 120, 400, 240);
        ctx.fillStyle = '#FFD700';
        ctx.font = 'bold 32px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('NEW CATCH!', W/2, H/2 - 60);
        ctx.fillStyle = '#FFF';
        ctx.font = '28px sans-serif';
        ctx.fillText(state.catchCard.species, W/2, H/2 - 10);
        ctx.font = '20px sans-serif';
        ctx.fillText(`${state.catchCard.weight} kg • ${state.catchCard.value} coins`, W/2, H/2 + 30);
        ctx.fillStyle = '#AAA';
        ctx.font = '16px sans-serif';
        ctx.fillText('Press SPACE to continue', W/2, H/2 + 80);
        ctx.textAlign = 'left';
    }

    // 5. CATCH LOG + SHOP (New Panel for Shot 4)
    if (state.logOpen) {
        ctx.fillStyle = 'rgba(20, 20, 25, 0.95)';
        ctx.fillRect(100, 100, 1080, 520);
        ctx.strokeStyle = '#5D4037';
        ctx.lineWidth = 5;
        ctx.strokeRect(100, 100, 1080, 520);

        // LOG
        ctx.fillStyle = '#FFD700';
        ctx.font = 'bold 32px sans-serif';
        ctx.fillText('CATCH LOG', 150, 160);
        ctx.fillStyle = '#FFF';
        ctx.font = '20px monospace';
        const logs = [
            'SUNPERCH   1.8kg   42c',
            'PIKE       2.4kg   68c',
            'CATFISH    3.1kg   85c',
            'GOLDEN KOI 3.2kg  120c'
        ];
        logs.forEach((line, i) => ctx.fillText(line, 150, 220 + i * 40));
        ctx.fillText('----------------------', 150, 380);
        ctx.fillText('DAY TOTAL:        315c', 150, 420);

        // SHOP
        ctx.fillStyle = '#FFD700';
        ctx.fillText('GEAR SHOP', 650, 160);
        ctx.fillStyle = '#FFF';
        const items = [
            'ROD Lv2           150c',
            'LINE Lv2          100c',
            'GLOWWORM BAIT      60c'
        ];
        items.forEach((line, i) => ctx.fillText(line, 650, 220 + i * 40));
        ctx.fillStyle = '#00E676';
        ctx.fillText(`BALANCE: ${state.coins}c`, 650, 420);
        
        ctx.fillStyle = '#AAA';
        ctx.font = '16px sans-serif';
        ctx.fillText('Press L to close', 150, 580);
    }
}
