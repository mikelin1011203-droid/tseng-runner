export function drawSpeechBubble(ctx, text, targetX, targetY, canvasWidth) {
    if (!text) return;
    ctx.save();
    ctx.font = '900 13px "Noto Sans TC", sans-serif';
    const textMetrics = ctx.measureText(text);
    const padX = 12;
    const boxW = Math.ceil(textMetrics.width + padX * 2);
    const boxH = 30;

    let boxX = Math.floor(targetX - boxW / 2);
    boxX = Math.max(10, Math.min(canvasWidth - boxW - 10, boxX));
    const boxY = Math.max(46, Math.floor(targetY - boxH - 12));

    ctx.fillStyle = '#090d16';
    ctx.fillRect(boxX + 3, boxY + 3, boxW, boxH);

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(boxX, boxY, boxW, boxH);

    ctx.strokeStyle = '#111827';
    ctx.lineWidth = 3;
    ctx.strokeRect(boxX, boxY, boxW, boxH);

    const tailX = Math.max(boxX + 10, Math.min(boxX + boxW - 14, Math.floor(targetX - 4)));
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(tailX, boxY + boxH - 1, 8, 6);
    ctx.fillStyle = '#111827';
    ctx.fillRect(tailX - 2, boxY + boxH + 1, 2, 5);
    ctx.fillRect(tailX + 8, boxY + boxH + 1, 2, 5);
    ctx.fillRect(tailX, boxY + boxH + 5, 8, 2);

    ctx.fillStyle = '#111827';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, boxX + boxW / 2, boxY + boxH / 2 + 1);
    ctx.restore();
}
