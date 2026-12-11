import { drawPixelMatrix } from '../graphics/pixel-art.js';

import {
    TEACHER_PALETTE,
    TEACHER_RUN_1,
    TEACHER_RUN_2,
    TEACHER_SLIDE,
    STUDENT_PALETTE,
    STUDENT_RUN_1,
    STUDENT_RUN_2,
    STUDENT_SLIDE,
    GIRL_STUDENT_PALETTE,
    GIRL_RUN_1,
    GIRL_RUN_2,
    GIRL_SLIDE,
    STUDENT_DINO_1,
    STUDENT_DINO_2
} from '../graphics/character-sprites.js';

/**
 * 玩家與 NPC 的角色實體。
 */
export class RunnerEntity {
    constructor(role, groundY, xPos, gender = 'BOY') {
        this.role = role;
        this.gender = gender;
        this.groundY = groundY;
        this.pixelSize = 3;
        this.normalWidth = 16 * this.pixelSize;
        this.normalHeight = 16 * this.pixelSize;
        this.slideWidth = 16 * this.pixelSize;
        this.slideHeight = 12 * this.pixelSize;

        this.width = this.normalWidth;
        this.height = this.normalHeight;
        this.x = xPos;
        this.y = groundY - this.height;

        this.vy = 0;
        this.gravity = 2250;
        this.jumpForce = -760;
        this.jumpCount = 0;
        this.maxJumps = 2;

        this.isSliding = false;
        this.slideTimer = 0;
        this.slideDuration = 0.55;

        this.runFrameTimer = 0;
        this.runFrame = 0;
        this.animPhase = 0;
        this.stumbleTimer = 0;
        this.isDinoDash = false;
        this.isGirlSpeedBoost = false;
        this.isReviving = false;
        this.reviveInvulnTimer = 0;

        // 流暢動畫變形參數 (擠壓/拉伸/傾斜)
        this.scaleX = 1;
        this.scaleY = 1;
        this.leanAngle = 0;
        this.doubleJumpSpin = 0;
        this.justLanded = false;
    }

    jump() {
        if (this.jumpCount < this.maxJumps) {
            if (this.isSliding) this.stopSlide();
            const isDouble = this.jumpCount === 1;
            this.vy = isDouble ? this.jumpForce * 0.92 : this.jumpForce;
            this.jumpCount++;
            this.scaleX = isDouble ? 0.78 : 0.82;
            this.scaleY = isDouble ? 1.26 : 1.2;
            if (isDouble) {
                this.doubleJumpSpin = Math.PI * 2;
            }
            return true;
        }
        return false;
    }

    slide() {
        if (this.jumpCount > 0) {
            this.vy = 920;
        }
        if (!this.isSliding) {
            this.isSliding = true;
            this.height = this.slideHeight;
            this.scaleX = 1.2;
            this.scaleY = 0.84;
            if (this.jumpCount === 0) {
                this.y = this.groundY - this.height;
            }
        }
        this.slideTimer = this.slideDuration;
    }

    stopSlide() {
        this.isSliding = false;
        this.height = this.normalHeight;
        this.y = this.groundY - this.height;
        this.scaleX = 0.9;
        this.scaleY = 1.1;
    }

    update(dt) {
        this.justLanded = false;
        const wasInAir = this.jumpCount > 0;

        this.vy += this.gravity * dt;
        this.y += this.vy * dt;

        if (this.y + this.height >= this.groundY) {
            this.y = this.groundY - this.height;
            this.vy = 0;
            if (wasInAir) {
                this.justLanded = true;
                this.scaleX = 1.24;
                this.scaleY = 0.78;
            }
            this.jumpCount = 0;
            this.doubleJumpSpin = 0;
        }

        if (this.isSliding) {
            this.slideTimer -= dt;
            if (this.slideTimer <= 0) {
                this.stopSlide();
            }
        }

        if (this.stumbleTimer > 0) {
            this.stumbleTimer -= dt;
        }

        if (this.reviveInvulnTimer > 0) {
            this.reviveInvulnTimer = Math.max(0, this.reviveInvulnTimer - dt);
        }

        // 彈性恢復形變
        const springFactor = 1 - Math.exp(-16 * dt);
        this.scaleX += (1 - this.scaleX) * springFactor;
        this.scaleY += (1 - this.scaleY) * springFactor;

        if (this.doubleJumpSpin > 0) {
            this.doubleJumpSpin = Math.max(0, this.doubleJumpSpin - dt * 18);
        }

        const targetLean = this.isSliding
            ? -0.06
            : (this.isDinoDash || this.isGirlSpeedBoost ? 0.14 : (this.jumpCount > 0 ? this.vy * 0.00018 : 0.04));
        this.leanAngle += (targetLean - this.leanAngle) * springFactor;

        if (this.jumpCount === 0 && !this.isSliding) {
            this.runFrameTimer += dt;
            const boost = this.isDinoDash || this.isGirlSpeedBoost;
            this.animPhase += dt * (boost ? 24 : 15);
            const animRate = boost ? 0.055 : 0.1;
            if (this.runFrameTimer >= animRate) {
                this.runFrameTimer = 0;
                this.runFrame = this.runFrame === 0 ? 1 : 0;
            }
        }
    }

    draw(ctx, showFeverAura = false) {
        ctx.save();

        // 腳底像素陰影
        const shadowScale = Math.max(0.3, 1 - (this.groundY - (this.y + this.height)) / 220);
        ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
        ctx.fillRect(
            Math.floor(this.x + (this.width * (1 - shadowScale)) / 2),
            Math.floor(this.groundY - 4),
            Math.floor(this.width * shadowScale),
            6
        );

        // 復甦無敵閃爍與光環
        if (this.reviveInvulnTimer > 0) {
            const blink = Math.floor(performance.now() * 0.02) % 2 === 0;
            if (blink) ctx.globalAlpha = 0.72;
            const ringPulse = Math.sin(performance.now() * 0.015) * 3;
            ctx.strokeStyle = '#34d399';
            ctx.lineWidth = 2;
            ctx.strokeRect(
                Math.floor(this.x - 6 - ringPulse),
                Math.floor(this.y - 6 - ringPulse),
                Math.floor(this.width + 12 + ringPulse * 2),
                Math.floor(this.height + 12 + ringPulse * 2)
            );
        }

        // 無敵衝刺氣場
        if (this.isDinoDash) {
            ctx.fillStyle = 'rgba(74, 222, 128, 0.35)';
            ctx.fillRect(Math.floor(this.x - 6), Math.floor(this.y + 4), this.width + 14, this.height - 2);
        } else if (this.isGirlSpeedBoost) {
            ctx.fillStyle = 'rgba(244, 114, 182, 0.38)';
            ctx.fillRect(Math.floor(this.x - 6), Math.floor(this.y - 4), this.width + 12, this.height + 8);
        } else if (this.isAngryAura) {
            const pulse = Math.sin(performance.now() * 0.025) * 3;
            ctx.fillStyle = 'rgba(239, 68, 68, 0.45)';
            ctx.fillRect(Math.floor(this.x - 7 - pulse), Math.floor(this.y - 7 - pulse), Math.floor(this.width + 14 + pulse * 2), Math.floor(this.height + 14 + pulse * 2));
        } else if (showFeverAura) {
            ctx.fillStyle = 'rgba(250, 204, 21, 0.32)';
            ctx.fillRect(Math.floor(this.x - 5), Math.floor(this.y - 5), this.width + 10, this.height + 10);
        }

        if (this.stumbleTimer > 0) {
            ctx.globalAlpha = 0.6;
        }

        // 以腳底中心為基準進行流暢擠壓、微幅起伏與傾斜
        const strideBob = (this.jumpCount === 0 && !this.isSliding) ? Math.sin(this.animPhase) * 1.8 : 0;
        const pivotX = this.x + this.width / 2;
        const pivotY = this.y + this.height;
        ctx.translate(pivotX, pivotY + strideBob);
        if (this.doubleJumpSpin > 0) {
            ctx.translate(0, -this.height / 2);
            ctx.rotate(this.doubleJumpSpin);
            ctx.translate(0, this.height / 2);
        } else {
            ctx.rotate(this.leanAngle);
        }
        ctx.scale(this.scaleX, this.scaleY);
        const drawOriginX = -this.width / 2;
        const drawOriginY = -this.height;

        const isGirl = this.role === 'STUDENT' && this.gender === 'GIRL';
        const palette = this.role === 'TEACHER'
            ? TEACHER_PALETTE
            : (isGirl ? GIRL_STUDENT_PALETTE : STUDENT_PALETTE);
        let matrix;
        if (this.isDinoDash && this.role === 'STUDENT' && !isGirl) {
            matrix = this.runFrame === 0 ? STUDENT_DINO_1 : STUDENT_DINO_2;
            drawPixelMatrix(ctx, matrix, palette, drawOriginX, drawOriginY + 2 * this.pixelSize, this.pixelSize);
        } else if (this.isSliding) {
            matrix = this.role === 'TEACHER'
                ? TEACHER_SLIDE
                : (isGirl ? GIRL_SLIDE : STUDENT_SLIDE);
            drawPixelMatrix(ctx, matrix, palette, drawOriginX, drawOriginY - 4 * this.pixelSize, this.pixelSize);
        } else {
            if (this.role === 'TEACHER') {
                matrix = this.runFrame === 0 ? TEACHER_RUN_1 : TEACHER_RUN_2;
            } else if (isGirl) {
                matrix = this.runFrame === 0 ? GIRL_RUN_1 : GIRL_RUN_2;
            } else {
                matrix = this.runFrame === 0 ? STUDENT_RUN_1 : STUDENT_RUN_2;
            }
            drawPixelMatrix(ctx, matrix, palette, drawOriginX, drawOriginY, this.pixelSize);
        }

        ctx.restore();
    }

    getHitbox() {
        if (this.isDinoDash) {
            return {
                x: this.x + 8,
                y: this.y + 14,
                width: this.width - 14,
                height: this.height - 16
            };
        }
        return {
            x: this.x + 10,
            y: this.y + 8,
            width: this.width - 20,
            height: this.height - 10
        };
    }
}
