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
const _spriteCache = new WeakMap();

/**
 * 取得或建立快取後的像素離屏 Canvas。
 *
 * @param {string[]} matrix 像素矩陣
 * @param {Object<string, string>} palette 字元與顏色的對照表
 * @param {number} pixelSize 每個像素的尺寸
 * @returns {HTMLCanvasElement|null}
 */
export function getCachedSpriteCanvas(matrix, palette, pixelSize) {
    if (!matrix || !matrix.length || !palette) return null;

    let paletteMap = _spriteCache.get(matrix);
    if (!paletteMap) {
        paletteMap = new WeakMap();
        _spriteCache.set(matrix, paletteMap);
    }

    let sizeMap = paletteMap.get(palette);
    if (!sizeMap) {
        sizeMap = new Map();
        paletteMap.set(palette, sizeMap);
    }

    let cachedCanvas = sizeMap.get(pixelSize);
    if (!cachedCanvas) {
        const rows = matrix.length;
        const cols = matrix[0].length;
        cachedCanvas = document.createElement('canvas');
        cachedCanvas.width = cols * pixelSize;
        cachedCanvas.height = rows * pixelSize;
        const cCtx = cachedCanvas.getContext('2d');
        cCtx.imageSmoothingEnabled = false;

        for (let row = 0; row < rows; row++) {
            const line = matrix[row];
            for (let col = 0; col < line.length; col++) {
                const ch = line[col];
                if (ch !== '.' && palette[ch]) {
                    cCtx.fillStyle = palette[ch];
                    cCtx.fillRect(col * pixelSize, row * pixelSize, pixelSize, pixelSize);
                }
            }
        }
        sizeMap.set(pixelSize, cachedCanvas);
    }

    return cachedCanvas;
}

/**
 * 預先編譯像素矩陣快取，避免遊戲開局首幀繪製時即時建立大量離屏 Canvas 造成卡頓。
 *
 * @param {Array<{matrix: string[], palette: Object<string, string>, pixelSize?: number}>} entries
 */
export function prewarmPixelMatrices(entries) {
    for (const entry of entries) {
        if (!entry) continue;
        getCachedSpriteCanvas(entry.matrix, entry.palette, entry.pixelSize || 3);
    }
}

export function drawPixelMatrix(ctx, matrix, palette, x, y, pixelSize) {
    const cachedCanvas = getCachedSpriteCanvas(matrix, palette, pixelSize);
    if (!cachedCanvas) return;
    ctx.drawImage(cachedCanvas, Math.floor(x), Math.floor(y));
}
