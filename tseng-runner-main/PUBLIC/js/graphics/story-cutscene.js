import { RunnerEntity } from '../entities/runner-entity.js';
import { drawPixelMatrix } from './pixel-art.js';
import {
    OBSTACLE_PALETTE,
    PIXEL_BAG,
    PIXEL_DESK,
    PIXEL_LIGHTNING,
    PIXEL_PAPERS
} from './object-sprites.js';
import {
    drawBackground,
    drawDinoAfterimages,
    drawParticles,
    drawShockwave,
    drawSpeechBubble,
    drawSpeedLines
} from './renderer.js';

function drawAlertMark(ctx, x, y, color = '#ef4444', text = '!') {
    ctx.save();
    const bob = Math.sin(performance.now() * 0.015) * 3;
    ctx.fillStyle = '#090d16';
    ctx.fillRect(Math.floor(x - 10), Math.floor(y - 24 + bob), 22, 22);
    ctx.fillStyle = color;
    ctx.fillRect(Math.floor(x - 12), Math.floor(y - 26 + bob), 22, 22);
    ctx.strokeStyle = '#111827';
    ctx.lineWidth = 2;
    ctx.strokeRect(Math.floor(x - 12), Math.floor(y - 26 + bob), 22, 22);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 14px "Press Start 2P", "Noto Sans TC", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, Math.floor(x - 1), Math.floor(y - 14 + bob));
    ctx.restore();
}

export function createStoryPlayer() {
    let activeStory = null;
    let storyKey = 'TEACHER';
    let sceneIndex = 0;
    let sceneTime = 0;
    let bgScrollX = 0;
    let shockwaveX = -120;
    let speedLinesAlpha = 0;
    let redTintAlpha = 0;
    let goldTintAlpha = 0;
    let particles = [];
    let afterimages = [];
    let props = [];
    let teacher = null;
    let boy = null;
    let girl = null;
    let jumpedInScene = false;
    let shockwaveFired = false;
    let stageMetrics = {
        topBarH: 44,
        bottomBarH: 44,
        minBubbleY: 54,
        stageGroundY: 260
    };

    function computeStageMetrics(height, groundY, layout = null) {
        const topReserved = Math.max(46, Number(layout && layout.topSafeY) || Math.floor(height * 0.11) + 6);
        const bottomReserved = Math.max(118, Number(layout && layout.bottomSafeH) || Math.floor(height * 0.28));
        const maxGround = Math.max(topReserved + 104, height - bottomReserved);
        const stageGroundY = Math.max(topReserved + 96, Math.min(groundY, maxGround));
        const topBarH = Math.max(32, Math.min(topReserved - 4, Math.floor(height * 0.08)));
        const availableBelowGround = Math.max(0, height - stageGroundY - 14);
        const bottomBarH = Math.min(availableBelowGround, Math.max(34, Math.floor(height * 0.09)));

        stageMetrics = {
            topBarH,
            bottomBarH,
            minBubbleY: topBarH + 8,
            stageGroundY
        };
        return stageMetrics;
    }

    function spawnBurst(x, y, color, count = 10, scale = 1) {
        for (let i = 0; i < count; i++) {
            particles.push({
                x: x + (Math.random() - 0.5) * 18,
                y: y + (Math.random() - 0.5) * 18,
                vx: (Math.random() - 0.5) * 240 * scale,
                vy: (-Math.random() * 200 - 40) * scale,
                size: Math.random() > 0.4 ? 5 : 4,
                color,
                life: 0.45 + Math.random() * 0.3
            });
        }
    }

    function freezeStride(actor) {
        if (!actor) return;
        actor.runFrame = 0;
        actor.runFrameTimer = 0;
        actor.animPhase = 0;
    }

    function setupScene(idx, width, height, groundY, layout = null) {
        const { stageGroundY } = computeStageMetrics(height, groundY, layout);
        sceneIndex = idx;
        sceneTime = 0;
        shockwaveX = -120;
        speedLinesAlpha = 0;
        redTintAlpha = 0;
        goldTintAlpha = 0;
        particles = [];
        afterimages = [];
        props = [];
        jumpedInScene = false;
        shockwaveFired = false;

        teacher = new RunnerEntity('TEACHER', stageGroundY, width * 0.25);
        boy = new RunnerEntity('STUDENT', stageGroundY, width * 0.55, 'BOY');
        girl = new RunnerEntity('STUDENT', stageGroundY, width * 0.68, 'GIRL');

        const centerX = width * 0.5;
        if (storyKey === 'TEACHER') {
            if (idx === 0) {
                teacher.x = Math.max(24, centerX - 96);
                props.push({ type: 'DESK', x: centerX + 20, y: stageGroundY - 27 });
                props.push({ type: 'PAPERS', x: centerX + 26, y: stageGroundY - 62 });
            } else if (idx === 1) {
                teacher.x = -70;
                boy.x = width * 0.18;
                girl.x = Math.max(boy.x + 76, width * 0.34);
                props.push({ type: 'BAG', x: Math.min(width - 64, width * 0.72), y: stageGroundY - 27 });
            } else {
                teacher.x = width * 0.16;
                boy.x = Math.max(teacher.x + 120, width * 0.52);
                girl.x = Math.max(boy.x + 74, width * 0.68);
            }
        } else if (storyKey === 'STUDENT_BOY') {
            if (idx === 0) {
                boy.x = centerX - 24;
                props.push({ type: 'BAG', x: centerX + 52, y: stageGroundY - 27 });
                props.push({ type: 'PAPERS', x: Math.max(20, centerX - 102), y: stageGroundY - 39 });
            } else if (idx === 1) {
                boy.x = width * 0.62;
                teacher.x = -64;
                teacher.isAngryAura = true;
            } else {
                teacher.x = width * 0.16;
                teacher.isAngryAura = true;
                boy.x = Math.max(teacher.x + 110, width * 0.52);
                boy.isDinoDash = true;
                spawnBurst(boy.x + 24, boy.y + 24, '#4ade80', 18, 1.3);
            }
        } else if (storyKey === 'STUDENT_GIRL') {
            if (idx === 0) {
                girl.x = width * 0.30;
                props.push({ type: 'LIGHTNING', x: Math.min(width - 60, width * 0.68), y: stageGroundY - 84 });
            } else if (idx === 1) {
                girl.x = width * 0.64;
                teacher.x = -64;
                teacher.isAngryAura = true;
                props.push({ type: 'PAPERS', x: width * 0.42, y: stageGroundY - 39 });
            } else {
                teacher.x = width * 0.15;
                teacher.isAngryAura = true;
                girl.x = Math.max(teacher.x + 110, width * 0.54);
                girl.isGirlSpeedBoost = true;
                spawnBurst(girl.x + 24, girl.y + 24, '#f472b6', 18, 1.3);
            }
        } else if (storyKey === 'TEACHER_VICTORY') {
            if (idx === 0) {
                teacher.x = width * 0.16;
                boy.x = Math.min(width - 130, width * 0.58);
                girl.x = Math.min(width - 64, boy.x + 72);
                props.push({ type: 'BAG', x: boy.x - 54, y: stageGroundY - 27 });
            } else if (idx === 1) {
                teacher.x = Math.max(28, centerX - 140);
                props.push({ type: 'DESK', x: centerX - 40, y: stageGroundY - 27 });
                props.push({ type: 'PAPERS', x: centerX - 34, y: stageGroundY - 62 });
                boy.x = centerX + 36;
                girl.x = Math.min(width - 56, centerX + 110);
            } else {
                goldTintAlpha = 0.12;
                teacher.x = centerX - 24;
                props.push({ type: 'DESK', x: centerX - 110, y: stageGroundY - 27 });
                props.push({ type: 'PAPERS', x: centerX - 104, y: stageGroundY - 62 });
                props.push({ type: 'DESK', x: centerX + 64, y: stageGroundY - 27 });
                props.push({ type: 'PAPERS', x: centerX + 70, y: stageGroundY - 62 });
                spawnBurst(teacher.x + 24, teacher.y + 8, '#facc15', 16, 1.1);
            }
        } else if (storyKey === 'TEACHER_DEFEAT') {
            if (idx === 0) {
                teacher.x = width * 0.24;
                teacher.stumbleTimer = 99;
                boy.x = Math.max(teacher.x + 110, width * 0.54);
                girl.x = Math.min(width - 64, boy.x + 70);
            } else {
                teacher.x = Math.max(30, centerX - 92);
                props.push({ type: 'DESK', x: centerX + 16, y: stageGroundY - 27 });
                props.push({ type: 'PAPERS', x: centerX + 22, y: stageGroundY - 62 });
                props.push({ type: 'BAG', x: centerX + 92, y: stageGroundY - 27 });
            }
        } else if (storyKey === 'STUDENT_BOY_LEGEND') {
            if (idx === 0) {
                teacher.x = width * 0.14;
                teacher.isAngryAura = true;
                boy.x = Math.max(teacher.x + 120, width * 0.52);
                boy.isDinoDash = true;
                spawnBurst(boy.x + 24, boy.y + 24, '#4ade80', 16, 1.2);
            } else {
                goldTintAlpha = 0.12;
                teacher.x = width * 0.18;
                teacher.stumbleTimer = 99;
                boy.x = Math.max(teacher.x + 140, width * 0.62);
                props.push({ type: 'LIGHTNING', x: boy.x + 76, y: stageGroundY - 84 });
                spawnBurst(boy.x + 24, boy.y + 12, '#facc15', 14, 1.1);
            }
        } else if (storyKey === 'STUDENT_BOY_CAUGHT') {
            if (idx === 0) {
                teacher.x = width * 0.12;
                teacher.isAngryAura = true;
                boy.x = Math.min(width - 72, width * 0.62);
            } else {
                teacher.x = Math.max(28, centerX - 110);
                boy.x = centerX + 26;
                props.push({ type: 'DESK', x: centerX - 42, y: stageGroundY - 27 });
                props.push({ type: 'PAPERS', x: centerX - 36, y: stageGroundY - 62 });
                props.push({ type: 'BAG', x: boy.x + 60, y: stageGroundY - 27 });
            }
        } else if (storyKey === 'STUDENT_GIRL_LEGEND') {
            if (idx === 0) {
                teacher.x = width * 0.14;
                teacher.isAngryAura = true;
                girl.x = Math.max(teacher.x + 120, width * 0.54);
                girl.isGirlSpeedBoost = true;
                spawnBurst(girl.x + 24, girl.y + 24, '#f472b6', 16, 1.2);
            } else {
                goldTintAlpha = 0.12;
                teacher.x = width * 0.18;
                teacher.stumbleTimer = 99;
                girl.x = Math.max(teacher.x + 140, width * 0.62);
                props.push({ type: 'LIGHTNING', x: girl.x + 76, y: stageGroundY - 84 });
                spawnBurst(girl.x + 24, girl.y + 12, '#f472b6', 16, 1.1);
            }
        } else if (storyKey === 'STUDENT_GIRL_CAUGHT') {
            if (idx === 0) {
                teacher.x = width * 0.14;
                teacher.isAngryAura = true;
                girl.x = Math.min(width - 72, width * 0.62);
            } else {
                teacher.x = Math.max(28, centerX - 110);
                girl.x = centerX + 26;
                props.push({ type: 'DESK', x: centerX - 42, y: stageGroundY - 27 });
                props.push({ type: 'PAPERS', x: centerX - 36, y: stageGroundY - 62 });
                props.push({ type: 'BAG', x: girl.x + 60, y: stageGroundY - 27 });
            }
        }
    }

    function start(story, key, width, height, groundY, layout = null) {
        activeStory = story;
        storyKey = key;
        bgScrollX = 0;
        setupScene(0, width, height, groundY, layout);
    }

    function update(dt, width, height, groundY, layout, onSceneChange, onComplete) {
        if (!activeStory) return;
        const scenes = activeStory.scenes;
        const scene = scenes[sceneIndex];
        if (!scene) return;

        const { stageGroundY } = computeStageMetrics(height, groundY, layout);
        sceneTime += dt;
        bgScrollX += scene.scrollSpeed * dt;

        if (teacher) teacher.groundY = stageGroundY;
        if (boy) boy.groundY = stageGroundY;
        if (girl) girl.groundY = stageGroundY;

        if (storyKey === 'TEACHER') {
            if (sceneIndex === 0) {
                if (!jumpedInScene && sceneTime > 0.75) {
                    jumpedInScene = true;
                    teacher.jump();
                    spawnBurst(teacher.x + 24, teacher.y + 10, '#facc15', 10, 0.9);
                }
                teacher.update(dt);
                if (teacher.jumpCount === 0) freezeStride(teacher);
            } else if (sceneIndex === 1) {
                boy.update(dt);
                girl.update(dt);
                const maxBoyX = Math.max(boy.x, width - 165);
                const maxGirlX = Math.max(girl.x, width - 85);
                boy.x = Math.min(maxBoyX, boy.x + 115 * dt);
                girl.x = Math.min(maxGirlX, Math.max(boy.x + 72, girl.x + 115 * dt));
                if (!jumpedInScene && boy.x > width * 0.5) {
                    jumpedInScene = true;
                    boy.jump();
                    girl.jump();
                }
            } else {
                teacher.update(dt);
                boy.update(dt);
                girl.update(dt);
                teacher.x = Math.min(width * 0.28, teacher.x + 75 * dt);
                boy.x = Math.min(width - 145, boy.x + 70 * dt);
                girl.x = Math.min(width - 68, Math.max(boy.x + 72, girl.x + 70 * dt));
                speedLinesAlpha = Math.min(0.55, speedLinesAlpha + dt * 1.4);
                if (!shockwaveFired && sceneTime > 0.55) {
                    shockwaveFired = true;
                    shockwaveX = teacher.x + teacher.width;
                    spawnBurst(shockwaveX, teacher.y + 20, '#f472b6', 14, 1.1);
                }
                if (shockwaveFired) shockwaveX += 480 * dt;
            }
        } else if (storyKey === 'STUDENT_BOY') {
            if (sceneIndex === 0) {
                boy.update(dt);
                if (boy.jumpCount === 0) freezeStride(boy);
                if (!jumpedInScene && sceneTime > 0.85) {
                    jumpedInScene = true;
                    boy.jump();
                    spawnBurst(boy.x + 24, boy.y + 16, '#38bdf8', 10, 0.9);
                }
            } else if (sceneIndex === 1) {
                redTintAlpha = Math.min(0.24, Math.abs(Math.sin(sceneTime * 5)) * 0.24);
                teacher.update(dt);
                boy.update(dt);
                teacher.x = Math.min(width * 0.28, teacher.x + 250 * dt);
                boy.x = Math.min(width - 72, Math.max(teacher.x + 120, boy.x + 65 * dt));
                if (Math.random() < 0.35) {
                    spawnBurst(teacher.x + 12, teacher.y + 28, '#ef4444', 1, 0.7);
                }
            } else {
                teacher.update(dt);
                boy.update(dt);
                speedLinesAlpha = Math.min(0.65, speedLinesAlpha + dt * 1.6);
                boy.x = Math.min(width - 78, boy.x + 68 * dt);
                if (Math.random() < 0.75) {
                    afterimages.push({
                        x: boy.x,
                        y: boy.y + 6,
                        frame: boy.runFrame,
                        isGirl: false,
                        isSliding: false,
                        life: 0.24
                    });
                }
            }
        } else if (storyKey === 'STUDENT_GIRL') {
            if (sceneIndex === 0) {
                girl.update(dt);
                if (!jumpedInScene && sceneTime > 0.9) {
                    jumpedInScene = true;
                    girl.jump();
                    spawnBurst(girl.x + 24, girl.y + 18, '#f472b6', 12, 1.0);
                }
            } else if (sceneIndex === 1) {
                redTintAlpha = Math.min(0.2, Math.abs(Math.sin(sceneTime * 4.5)) * 0.2);
                teacher.update(dt);
                girl.update(dt);
                teacher.x = Math.min(width * 0.28, teacher.x + 240 * dt);
                girl.x = Math.min(width - 72, Math.max(teacher.x + 120, girl.x + 75 * dt));
                if (!jumpedInScene && sceneTime > 1.1) {
                    jumpedInScene = true;
                    girl.jump();
                }
            } else {
                teacher.update(dt);
                girl.update(dt);
                speedLinesAlpha = Math.min(0.7, speedLinesAlpha + dt * 1.8);
                girl.x = Math.min(width - 78, girl.x + 75 * dt);
                if (Math.random() < 0.75) {
                    afterimages.push({
                        x: girl.x,
                        y: girl.y,
                        frame: girl.runFrame,
                        isGirl: true,
                        isSliding: false,
                        life: 0.24
                    });
                }
            }
        } else if (storyKey === 'TEACHER_VICTORY') {
            if (sceneIndex === 0) {
                teacher.update(dt);
                boy.update(dt);
                girl.update(dt);
                speedLinesAlpha = Math.min(0.45, speedLinesAlpha + dt * 1.3);
                teacher.x = Math.min(boy.x - 104, teacher.x + 130 * dt);
                if (!shockwaveFired && sceneTime > 0.45) {
                    shockwaveFired = true;
                    shockwaveX = teacher.x + teacher.width;
                    spawnBurst(boy.x + 12, boy.y + 16, '#34d399', 14, 1.1);
                }
                if (shockwaveFired) shockwaveX += 460 * dt;
                if (sceneTime > 1.3) {
                    freezeStride(boy);
                    freezeStride(girl);
                }
            } else if (sceneIndex === 1) {
                teacher.update(dt);
                boy.update(dt);
                girl.update(dt);
                freezeStride(teacher);
                freezeStride(boy);
                freezeStride(girl);
            } else {
                teacher.update(dt);
                freezeStride(teacher);
                if (!jumpedInScene && sceneTime > 0.8) {
                    jumpedInScene = true;
                    teacher.jump();
                    spawnBurst(teacher.x + 24, teacher.y + 8, '#facc15', 18, 1.2);
                }
            }
        } else if (storyKey === 'TEACHER_DEFEAT') {
            if (sceneIndex === 0) {
                redTintAlpha = Math.min(0.18, Math.abs(Math.sin(sceneTime * 3.5)) * 0.18);
                teacher.update(dt);
                freezeStride(teacher);
                boy.update(dt);
                girl.update(dt);
                boy.x = Math.min(width - 140, boy.x + 85 * dt);
                girl.x = Math.min(width - 68, Math.max(boy.x + 70, girl.x + 85 * dt));
            } else {
                teacher.update(dt);
                freezeStride(teacher);
                if (!jumpedInScene && sceneTime > 0.9) {
                    jumpedInScene = true;
                    teacher.jump();
                    spawnBurst(teacher.x + 24, teacher.y + 10, '#ef4444', 12, 1.0);
                }
            }
        } else if (storyKey === 'STUDENT_BOY_LEGEND') {
            if (sceneIndex === 0) {
                teacher.update(dt);
                boy.update(dt);
                speedLinesAlpha = Math.min(0.68, speedLinesAlpha + dt * 1.6);
                boy.x = Math.min(width - 78, boy.x + 70 * dt);
                if (Math.random() < 0.78) {
                    afterimages.push({
                        x: boy.x,
                        y: boy.y + 6,
                        frame: boy.runFrame,
                        isGirl: false,
                        isSliding: false,
                        life: 0.24
                    });
                }
            } else {
                teacher.update(dt);
                freezeStride(teacher);
                boy.update(dt);
                if (!jumpedInScene && sceneTime > 0.75) {
                    jumpedInScene = true;
                    boy.jump();
                    spawnBurst(boy.x + 24, boy.y + 12, '#4ade80', 18, 1.25);
                }
            }
        } else if (storyKey === 'STUDENT_BOY_CAUGHT') {
            if (sceneIndex === 0) {
                redTintAlpha = Math.min(0.22, Math.abs(Math.sin(sceneTime * 5)) * 0.22);
                teacher.update(dt);
                boy.update(dt);
                teacher.x = Math.min(boy.x - 90, teacher.x + 220 * dt);
                if (teacher.x >= boy.x - 95) {
                    freezeStride(boy);
                    if (!jumpedInScene) {
                        jumpedInScene = true;
                        boy.jump();
                        spawnBurst(boy.x + 24, boy.y + 16, '#ef4444', 14, 1.0);
                    }
                }
            } else {
                teacher.update(dt);
                boy.update(dt);
                freezeStride(teacher);
                freezeStride(boy);
            }
        } else if (storyKey === 'STUDENT_GIRL_LEGEND') {
            if (sceneIndex === 0) {
                teacher.update(dt);
                girl.update(dt);
                speedLinesAlpha = Math.min(0.72, speedLinesAlpha + dt * 1.7);
                girl.x = Math.min(width - 78, girl.x + 78 * dt);
                if (Math.random() < 0.78) {
                    afterimages.push({
                        x: girl.x,
                        y: girl.y,
                        frame: girl.runFrame,
                        isGirl: true,
                        isSliding: false,
                        life: 0.24
                    });
                }
            } else {
                teacher.update(dt);
                freezeStride(teacher);
                girl.update(dt);
                if (!jumpedInScene && sceneTime > 0.75) {
                    jumpedInScene = true;
                    girl.jump();
                    spawnBurst(girl.x + 24, girl.y + 12, '#f472b6', 18, 1.25);
                }
            }
        } else if (storyKey === 'STUDENT_GIRL_CAUGHT') {
            if (sceneIndex === 0) {
                redTintAlpha = Math.min(0.22, Math.abs(Math.sin(sceneTime * 4.8)) * 0.22);
                teacher.update(dt);
                girl.update(dt);
                teacher.x = Math.min(girl.x - 90, teacher.x + 215 * dt);
                if (teacher.x >= girl.x - 95) {
                    freezeStride(girl);
                    if (!jumpedInScene) {
                        jumpedInScene = true;
                        girl.jump();
                        spawnBurst(girl.x + 24, girl.y + 16, '#ef4444', 14, 1.0);
                    }
                }
            } else {
                teacher.update(dt);
                girl.update(dt);
                freezeStride(teacher);
                freezeStride(girl);
            }
        }

        for (let i = particles.length - 1; i >= 0; i--) {
            const pt = particles[i];
            pt.x += pt.vx * dt;
            pt.y += pt.vy * dt;
            pt.vy += 560 * dt;
            pt.life -= dt;
            if (pt.life <= 0) particles.splice(i, 1);
        }

        for (let i = afterimages.length - 1; i >= 0; i--) {
            afterimages[i].life -= dt;
            if (afterimages[i].life <= 0) afterimages.splice(i, 1);
        }

        if (sceneTime >= scene.duration) {
            if (sceneIndex + 1 < scenes.length) {
                setupScene(sceneIndex + 1, width, height, groundY, layout);
                if (typeof onSceneChange === 'function') {
                    onSceneChange(sceneIndex, scenes[sceneIndex]);
                }
            } else if (typeof onComplete === 'function') {
                onComplete();
            }
        }
    }

    function nextScene(width, height, groundY, layout, onSceneChange, onComplete) {
        if (!activeStory) return;
        if (sceneIndex + 1 < activeStory.scenes.length) {
            setupScene(sceneIndex + 1, width, height, groundY, layout);
            if (typeof onSceneChange === 'function') {
                onSceneChange(sceneIndex, activeStory.scenes[sceneIndex]);
            }
        } else if (typeof onComplete === 'function') {
            onComplete();
        }
    }

    function render(ctx, width, height, groundY, layout = null) {
        if (!activeStory) return;
        const scenes = activeStory.scenes;
        const scene = scenes[sceneIndex];
        if (!scene) return;

        const { topBarH, bottomBarH, minBubbleY, stageGroundY } = computeStageMetrics(height, groundY, layout);

        ctx.save();
        ctx.clearRect(0, 0, width, height);

        drawBackground(ctx, width, height, stageGroundY, bgScrollX, scene.sceneTheme || 'CORRIDOR');

        if (redTintAlpha > 0) {
            ctx.fillStyle = `rgba(225, 29, 72, ${redTintAlpha})`;
            ctx.fillRect(0, 0, width, stageGroundY);
        }
        if (goldTintAlpha > 0) {
            ctx.fillStyle = `rgba(250, 204, 21, ${goldTintAlpha})`;
            ctx.fillRect(0, 0, width, stageGroundY);
        }

        const lineColor = storyKey.includes('GIRL')
            ? 'rgba(244, 114, 182, 0.42)'
            : (storyKey.includes('BOY') ? 'rgba(74, 222, 128, 0.42)' : 'rgba(250, 204, 21, 0.38)');
        drawSpeedLines(ctx, width, stageGroundY, speedLinesAlpha, lineColor);

        for (const p of props) {
            let mat = PIXEL_BAG;
            let bob = 0;
            if (p.type === 'DESK') mat = PIXEL_DESK;
            else if (p.type === 'PAPERS') mat = PIXEL_PAPERS;
            else if (p.type === 'LIGHTNING') {
                mat = PIXEL_LIGHTNING;
                bob = Math.sin(performance.now() * 0.008) * 5;
            }
            drawPixelMatrix(ctx, mat, OBSTACLE_PALETTE, p.x, p.y + bob, 3);
        }

        drawDinoAfterimages(ctx, afterimages);

        if (storyKey === 'TEACHER') {
            if (sceneIndex === 0 && teacher) {
                teacher.draw(ctx, false);
                drawAlertMark(ctx, teacher.x + 24, teacher.y, '#ef4444', '!');
                if (sceneTime > 0.6) {
                    drawSpeechBubble(ctx, '全班札記都空白？！', teacher.x + 24, teacher.y - 28, width, minBubbleY);
                }
            } else if (sceneIndex === 1) {
                if (boy) boy.draw(ctx, false);
                if (girl) girl.draw(ctx, false);
                if (boy && sceneTime > 0.4) {
                    drawSpeechBubble(ctx, '趁現在快溜！', boy.x + 24, boy.y - 2, width, minBubbleY);
                }
                if (girl && sceneTime > 1.2) {
                    drawSpeechBubble(ctx, '拜拜啦曾老師～', girl.x + 24, girl.y - 34, width, minBubbleY);
                }
            } else {
                if (boy) boy.draw(ctx, false);
                if (girl) girl.draw(ctx, false);
                if (teacher) teacher.draw(ctx, true);
                if (shockwaveFired && shockwaveX < width + 60) {
                    drawShockwave(ctx, shockwaveX, stageGroundY);
                }
                if (teacher && sceneTime > 0.5) {
                    drawSpeechBubble(ctx, '回來寫札記！！', teacher.x + 24, teacher.y - 2, width, minBubbleY);
                }
            }
        } else if (storyKey === 'STUDENT_BOY') {
            if (sceneIndex === 0 && boy) {
                boy.draw(ctx, false);
                drawAlertMark(ctx, boy.x + 24, boy.y, '#38bdf8', '!');
                if (sceneTime > 0.55) {
                    drawSpeechBubble(ctx, '慘了！札記忘了寫！', boy.x + 24, boy.y - 28, width, minBubbleY);
                }
            } else if (sceneIndex === 1) {
                if (teacher) teacher.draw(ctx, false);
                if (boy) boy.draw(ctx, false);
                if (teacher && sceneTime > 0.6) {
                    drawSpeechBubble(ctx, '給我站住！！', teacher.x + 24, teacher.y - 2, width, minBubbleY);
                }
                if (boy && sceneTime > 1.2) {
                    drawSpeechBubble(ctx, '哇啊！老師追來了！', boy.x + 24, boy.y - 2, width, minBubbleY);
                }
            } else {
                if (teacher) teacher.draw(ctx, false);
                if (boy) boy.draw(ctx, false);
                if (boy && sceneTime > 0.4) {
                    drawSpeechBubble(ctx, '吼喔喔！暴龍俯衝！', boy.x + 24, boy.y - 2, width, minBubbleY);
                }
            }
        } else if (storyKey === 'STUDENT_GIRL') {
            if (sceneIndex === 0 && girl) {
                girl.draw(ctx, false);
                if (sceneTime > 0.45) {
                    drawSpeechBubble(ctx, '衝去買黑糖珍奶囉！', girl.x + 24, girl.y - 2, width, minBubbleY);
                }
            } else if (sceneIndex === 1) {
                if (teacher) teacher.draw(ctx, false);
                if (girl) girl.draw(ctx, false);
                drawAlertMark(ctx, girl.x + 24, girl.y, '#f472b6', '!');
                if (teacher && sceneTime > 0.6) {
                    drawSpeechBubble(ctx, '寫完札記才能走！', teacher.x + 24, teacher.y - 2, width, minBubbleY);
                }
            } else {
                if (teacher) teacher.draw(ctx, false);
                if (girl) girl.draw(ctx, false);
                if (girl && sceneTime > 0.4) {
                    drawSpeechBubble(ctx, '好刺激喔！全速衝刺！', girl.x + 24, girl.y - 2, width, minBubbleY);
                }
            }
        } else if (storyKey === 'TEACHER_VICTORY') {
            if (sceneIndex === 0) {
                if (boy) boy.draw(ctx, false);
                if (girl) girl.draw(ctx, false);
                if (teacher) teacher.draw(ctx, true);
                if (shockwaveFired && shockwaveX < width + 60) {
                    drawShockwave(ctx, shockwaveX, stageGroundY);
                }
                if (teacher && sceneTime > 0.5) {
                    drawSpeechBubble(ctx, '29 位全員逮住！！', teacher.x + 24, teacher.y - 2, width, minBubbleY);
                }
                if (boy && sceneTime > 1.3) {
                    drawSpeechBubble(ctx, '投降了啦老師～', boy.x + 24, boy.y - 2, width, minBubbleY);
                }
            } else if (sceneIndex === 1) {
                if (teacher) teacher.draw(ctx, false);
                if (boy) boy.draw(ctx, false);
                if (girl) girl.draw(ctx, false);
                if (boy && sceneTime > 0.5) {
                    drawSpeechBubble(ctx, '乖乖補寫聯絡簿…', boy.x + 24, boy.y - 2, width, minBubbleY);
                }
                if (girl && sceneTime > 1.3) {
                    drawSpeechBubble(ctx, '這題心得怎麼寫啦', girl.x + 24, girl.y - 34, width, minBubbleY);
                }
            } else {
                if (teacher) teacher.draw(ctx, true);
                if (teacher && sceneTime > 0.4) {
                    drawSpeechBubble(ctx, '全班寫完，放學快樂！', teacher.x + 24, teacher.y - 2, width, minBubbleY);
                }
            }
        } else if (storyKey === 'TEACHER_DEFEAT') {
            if (sceneIndex === 0) {
                if (teacher) teacher.draw(ctx, false);
                if (boy) boy.draw(ctx, false);
                if (girl) girl.draw(ctx, false);
                if (teacher) drawAlertMark(ctx, teacher.x + 24, teacher.y, '#ef4444', '...');
                if (teacher && sceneTime > 0.45) {
                    drawSpeechBubble(ctx, '呼…體力見底了…', teacher.x + 24, teacher.y - 28, width, minBubbleY);
                }
                if (girl && sceneTime > 1.1) {
                    drawSpeechBubble(ctx, '明天見囉老師！', girl.x + 24, girl.y - 2, width, minBubbleY);
                }
            } else {
                if (teacher) teacher.draw(ctx, false);
                if (teacher && sceneTime > 0.5) {
                    drawSpeechBubble(ctx, '明天早自習全部補寫！', teacher.x + 24, teacher.y - 2, width, minBubbleY);
                }
            }
        } else if (storyKey === 'STUDENT_BOY_LEGEND') {
            if (sceneIndex === 0) {
                if (teacher) teacher.draw(ctx, false);
                if (boy) boy.draw(ctx, false);
                if (boy && sceneTime > 0.4) {
                    drawSpeechBubble(ctx, '衝破 1000M！出校門啦！', boy.x + 24, boy.y - 2, width, minBubbleY);
                }
            } else {
                if (teacher) teacher.draw(ctx, false);
                if (boy) boy.draw(ctx, false);
                if (boy && sceneTime > 0.4) {
                    drawSpeechBubble(ctx, '進入大街！繼續狂奔！', boy.x + 24, boy.y - 2, width, minBubbleY);
                }
                if (teacher && sceneTime > 1.2) {
                    drawSpeechBubble(ctx, '竟然跑到大街上了？！', teacher.x + 24, teacher.y - 2, width, minBubbleY);
                }
            }
        } else if (storyKey === 'STUDENT_BOY_CAUGHT') {
            if (sceneIndex === 0) {
                if (teacher) teacher.draw(ctx, false);
                if (boy) boy.draw(ctx, false);
                drawAlertMark(ctx, boy.x + 24, boy.y, '#ef4444', '!');
                if (teacher && sceneTime > 0.45) {
                    drawSpeechBubble(ctx, '抓到了！想逃去哪！', teacher.x + 24, teacher.y - 2, width, minBubbleY);
                }
            } else {
                if (teacher) teacher.draw(ctx, false);
                if (boy) boy.draw(ctx, false);
                if (boy && sceneTime > 0.45) {
                    drawSpeechBubble(ctx, '早知道先寫完札記…', boy.x + 24, boy.y - 2, width, minBubbleY);
                }
                if (teacher && sceneTime > 1.2) {
                    drawSpeechBubble(ctx, '寫滿十行再回家！', teacher.x + 24, teacher.y - 2, width, minBubbleY);
                }
            }
        } else if (storyKey === 'STUDENT_GIRL_LEGEND') {
            if (sceneIndex === 0) {
                if (teacher) teacher.draw(ctx, false);
                if (girl) girl.draw(ctx, false);
                if (girl && sceneTime > 0.4) {
                    drawSpeechBubble(ctx, '1000M 衝出校門囉！', girl.x + 24, girl.y - 2, width, minBubbleY);
                }
            } else {
                if (teacher) teacher.draw(ctx, false);
                if (girl) girl.draw(ctx, false);
                if (girl && sceneTime > 0.4) {
                    drawSpeechBubble(ctx, '大街珍奶入手！繼續衝！', girl.x + 24, girl.y - 2, width, minBubbleY);
                }
                if (teacher && sceneTime > 1.2) {
                    drawSpeechBubble(ctx, '喂！怎麼還在大街上跑！', teacher.x + 24, teacher.y - 2, width, minBubbleY);
                }
            }
        } else if (storyKey === 'STUDENT_GIRL_CAUGHT') {
            if (sceneIndex === 0) {
                if (teacher) teacher.draw(ctx, false);
                if (girl) girl.draw(ctx, false);
                drawAlertMark(ctx, girl.x + 24, girl.y, '#f472b6', '!');
                if (teacher && sceneTime > 0.45) {
                    drawSpeechBubble(ctx, '寫完札記才能放行！', teacher.x + 24, teacher.y - 2, width, minBubbleY);
                }
            } else {
                if (teacher) teacher.draw(ctx, false);
                if (girl) girl.draw(ctx, false);
                if (girl && sceneTime > 0.45) {
                    drawSpeechBubble(ctx, '我的黑糖珍奶飛走了…', girl.x + 24, girl.y - 2, width, minBubbleY);
                }
                if (teacher && sceneTime > 1.2) {
                    drawSpeechBubble(ctx, '明天再喝，先寫作業！', teacher.x + 24, teacher.y - 2, width, minBubbleY);
                }
            }
        }

        drawParticles(ctx, particles);

        // 電影式上下黑邊 (確保不遮擋故事舞台地面與角色雙腳)
        ctx.fillStyle = '#07090f';
        ctx.fillRect(0, 0, width, topBarH);
        if (bottomBarH > 0) {
            ctx.fillRect(0, height - bottomBarH, width, bottomBarH);
        }
        ctx.fillStyle = 'rgba(250, 204, 21, 0.35)';
        ctx.fillRect(0, topBarH - 2, width, 2);
        if (bottomBarH > 0) {
            ctx.fillRect(0, height - bottomBarH, width, 2);
        }

        // 換幕淡入淡出轉場
        let fadeAlpha = 0;
        if (sceneTime < 0.28) {
            fadeAlpha = 1 - sceneTime / 0.28;
        } else if (sceneTime > scene.duration - 0.28) {
            fadeAlpha = (sceneTime - (scene.duration - 0.28)) / 0.28;
        }
        if (fadeAlpha > 0) {
            ctx.fillStyle = `rgba(7, 9, 15, ${Math.min(1, Math.max(0, fadeAlpha))})`;
            ctx.fillRect(0, 0, width, height);
        }

        ctx.restore();
    }

    return {
        start,
        update,
        nextScene,
        render,
        getCurrentSceneIndex: () => sceneIndex
    };
}
