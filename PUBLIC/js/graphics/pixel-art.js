/**
 * 將像素矩陣繪製到 Canvas。
 *
 * @param {CanvasRenderingContext2D} ctx Canvas 2D 繪圖環境
 * @param {string[]} matrix 像素矩陣
 * @param {Object<string, string>} palette 字元與顏色的對照表
 * @param {number} x 繪製起點的 X 座標
 * @param {number} y 繪製起點的 Y 座標
 * @param {number} pixelSize 每個像素的尺寸
 */
export function drawPixelMatrix(ctx, matrix, palette, x, y, pixelSize) {
    const px = Math.floor(x);
    const py = Math.floor(y);

    for (let row = 0; row < matrix.length; row++) {
        const line = matrix[row];

        for (let col = 0; col < line.length; col++) {
            const ch = line[col];

            if (ch !== '.' && palette[ch]) {
                ctx.fillStyle = palette[ch];
                ctx.fillRect(
                    px + col * pixelSize,
                    py + row * pixelSize,
                    pixelSize,
                    pixelSize
                );
            }
        }
    }
}
