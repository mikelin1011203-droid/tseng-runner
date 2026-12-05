import { drawPixelMatrix } from '../graphics/pixel-art.js';

import {
    OBSTACLE_PALETTE,
    PIXEL_LIGHTNING
} from '../graphics/object-sprites.js';

export class Collectible {
    constructor(x, y) {
        this.x = x;
        this.baseY = y;
        this.y = y;
        this.pixelSize = 3;
        this.matrix = PIXEL_LIGHTNING;
        this.width = this.matrix[0].length * this.pixelSize;
        this.height = this.matrix.length * this.pixelSize;
        this.bobOffset = Math.random() * Math.PI * 2;
    }

    update(dt, speed) {
        this.x -= speed * dt;
        this.bobOffset += dt * 6;
        this.y = this.baseY + Math.sin(this.bobOffset) * 4;
    }

    draw(ctx) {
        drawPixelMatrix(
            ctx,
            this.matrix,
            OBSTACLE_PALETTE,
            this.x,
            this.y,
            this.pixelSize
        );
    }

    getHitbox() {
        return {
            x: this.x - 5,
            y: this.y - 5,
            width: this.width + 10,
            height: this.height + 10
        };
    }
}
