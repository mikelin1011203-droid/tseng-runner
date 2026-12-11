export class SoundEngine {
    constructor() {
        this.ctx = null;
        this.muted = false;
        this.adMuted = false;
    }

    init() {
        if (!this.ctx) {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (AudioCtx) this.ctx = new AudioCtx();
        }

        if (this.ctx && this.ctx.state === 'suspended' && !this.adMuted) {
            this.ctx.resume().catch(() => {});
        }
    }

    toggleMute() {
        this.muted = !this.muted;
        return this.muted;
    }

    setAdMuted(isMuted) {
        this.adMuted = Boolean(isMuted);
        if (!this.ctx) return;
        if (this.adMuted && this.ctx.state === 'running') {
            this.ctx.suspend().catch(() => {});
        } else if (!this.adMuted && this.ctx.state === 'suspended') {
            this.ctx.resume().catch(() => {});
        }
    }

    suspend() {
        if (this.ctx && this.ctx.state === 'running') {
            this.ctx.suspend().catch(() => {});
        }
    }

    resume() {
        if (this.ctx && this.ctx.state === 'suspended' && !this.adMuted) {
            this.ctx.resume().catch(() => {});
        }
    }

    playTone(freq, endFreq, duration, type = 'square', volume = 0.08) {
        if (this.muted || this.adMuted || !this.ctx) return;

        try {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();

            osc.type = type;
            osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

            if (endFreq) {
                osc.frequency.exponentialRampToValueAtTime(
                    endFreq,
                    this.ctx.currentTime + duration
                );
            }

            gain.gain.setValueAtTime(volume, this.ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(
                0.001,
                this.ctx.currentTime + duration
            );

            osc.connect(gain);
            gain.connect(this.ctx.destination);

            osc.start();
            osc.stop(this.ctx.currentTime + duration);
        } catch (e) {
            // 音效播放失敗時不影響遊戲執行
        }
    }

    playJump(isDouble = false) {
        this.playTone(
            isDouble ? 360 : 220,
            isDouble ? 680 : 440,
            0.13,
            'square',
            0.08
        );
    }

    playSlide() {
        this.playTone(260, 110, 0.16, 'triangle', 0.09);
    }

    playCollect() {
        this.playTone(587, 880, 0.09, 'square', 0.07);
        setTimeout(
            () => this.playTone(880, 1174, 0.12, 'square', 0.07),
            70
        );
    }

    playCatchImpact() {
        this.playTone(220, 110, 0.10, 'triangle', 0.11);
        setTimeout(
            () => this.playTone(523, 1046, 0.16, 'square', 0.10),
            45
        );
        setTimeout(
            () => this.playTone(784, 1568, 0.20, 'square', 0.09),
            110
        );
    }

    playSkill() {
        this.playTone(300, 900, 0.22, 'sawtooth', 0.10);
        setTimeout(
            () => this.playTone(600, 1200, 0.22, 'square', 0.09),
            90
        );
    }

    playFever() {
        const notes = [523, 659, 784, 1046];

        notes.forEach((n, idx) => {
            setTimeout(
                () => this.playTone(n, n * 1.1, 0.1, 'square', 0.08),
                idx * 65
            );
        });
    }

    playVictory() {
        const notes = [523, 659, 784, 1046, 784, 1046];

        notes.forEach((n, idx) => {
            setTimeout(
                () => this.playTone(n, n, 0.13, 'square', 0.09),
                idx * 95
            );
        });
    }

    playRageWarning() {
        this.playTone(440, 880, 0.14, 'sawtooth', 0.11);
        setTimeout(
            () => this.playTone(440, 980, 0.18, 'sawtooth', 0.12),
            150
        );
    }

    playCrash() {
        this.playTone(170, 55, 0.25, 'sawtooth', 0.12);
    }

    playRevive() {
        const notes = [392, 523, 659, 784, 1046];
        notes.forEach((n, idx) => {
            setTimeout(
                () => this.playTone(n, n * 1.06, 0.14, 'triangle', 0.10),
                idx * 75
            );
        });
    }

    playCountdownTick(isFinal = false) {
        this.playTone(isFinal ? 880 : 440, isFinal ? 1320 : 440, isFinal ? 0.2 : 0.09, 'square', 0.08);
    }
}
