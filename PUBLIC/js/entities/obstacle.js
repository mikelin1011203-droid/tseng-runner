import { drawPixelMatrix } from '../graphics/pixel-art.js';

import {
    OBSTACLE_PALETTE,
    PIXEL_BAG,
    PIXEL_DESK,
    PIXEL_PAPERS,
    PIXEL_PLANE
} from '../graphics/object-sprites.js';

export class Obstacle {
    constructor(type, x, groundY) {
        this.type = type;
        this.x = x;
        this.pixelSize = 3;

        if (type === 'BAG') {
            this.matrix = PIXEL_BAG;
        } else if (type === 'DESK') {
            this.matrix = PIXEL_DESK;
        } else if (type === 'PAPERS') {
            this.matrix = PIXEL_PAPERS;
        } else {
            this.matrix = PIXEL_PLANE;
        }

        this.width = this.matrix[0].length * this.pixelSize;
        this.height = this.matrix.length * this.pixelSize;
        this.y = type === 'PLANE'
            ? groundY - 40 - this.height
            : groundY - this.height;

        this.passed = false;
    }

    update(dt, speed) {
        const extra = this.type === 'PLANE' ? 120 : 0;
        this.x -= (speed + extra) * dt;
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
        if (this.type === 'PLANE') {
            return {
                x: this.x + 6,
                y: this.y + 6,
                width: this.width - 12,
                height: this.height
            };
        }

        return {
            x: this.x + 6,
            y: this.y + 6,
            width: this.width - 12,
            height: this.height - 10
        };
    }
}
