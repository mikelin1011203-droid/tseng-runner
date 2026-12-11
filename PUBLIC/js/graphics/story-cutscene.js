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
    let particles = [];
    let afterimages = [];
    let props = [];
    let teacher = null;
    let boy = null;
    let girl = null;
    let jumpedInScene = false;
    let shockwaveFired = false;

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

    function setupScene(idx, width, groundY) {
        sceneIndex = idx;
        sceneTime = 0;
        shockwaveX = -120;
        speedLinesAlpha = 0;
        redTintAlpha = 0;
        particles = [];
        afterimages = [];
        props = [];
        jumpedInScene = false;
        shockwaveFired = false;

        teacher = new RunnerEntity('TEACHER', groundY, width * 0.25);
        boy = new RunnerEntity('STUDENT', groundY, width * 0.55, 'BOY');
        girl = new RunnerEntity('STUDENT', groundY, width * 0.65, 'GIRL');

        const centerX = width * 0.5;
        if (storyKey === 'TEACHER') {
            if (idx === 0) {
                teacher.x = centerX - 90;
                props.push({ type: 'DESK', x: centerX + 18, y: groundY - 27 });
                props.push({ type: 'PAPERS', x: centerX + 24, y: groundY - 62 });
            } else if (idx === 1) {
                teacher.x = -70;
                boy.x = width * 0.22;
                girl.x = width * 0.34;
                props.push({ type: 'BAG', x: width * 0.66, y: groundY - 27 });
            } else {
                teacher.x = width * 0.24;
                boy.x = width * 0.72;
                girl.x = width * 0.84;
            }
        } else if (storyKey === 'STUDENT_BOY') {
            if (idx === 0) {
                boy.x = centerX - 24;
                props.push({ type: 'BAG', x: centerX + 36, y: groundY - 27 });
                props.push({ type: 'PAPERS', x: centerX - 84, y: groundY - 39 });
            } else if (idx === 1) {
                boy.x = width * 0.62;
                teacher.x = -64;
                teacher.isAngryAura = true;
            } else {
                teacher.x = width * 0.16;
                teacher.isAngryAura = true;
                boy.x = width * 0.52;
                boy.isDinoDash = true;
                spawnBurst(boy.x + 24, boy.y + 24, '#4ade80', 18, 1.3);
            }
        } else {
            if (idx === 0) {
                girl.x = width * 0.32;
                props.push({ type: 'LIGHTNING', x: width * 0.66, y: groundY - 84 });
            } else if (idx === 1) {
                girl.x = width * 0.62;
                teacher.x = -64;
                teacher.isAngryAura = true;
                props.push({ type: 'PAPERS', x: width * 0.42, y: groundY - 39 });
            } else {
                teacher.x = width * 0.14;
                teacher.isAngryAura = true;
                girl.x = width * 0.54;
                girl.isGirlSpeedBoost = true;
                spawnBurst(girl.x + 24, girl.y + 24, '#f472b6', 18, 1.3);
            }
        }
    }

    function start(story, key, width, groundY) {
        activeStory = story;
        storyKey = key;
        bgScrollX = 0;
        setupScene(0, width, groundY);
    }

    function update(dt, width, groundY, onSceneChange, onComplete) {
        if (!activeStory) return;
        const scenes = activeStory.scenes;
        const scene = scenes[sceneIndex];
        if (!scene) return;

        sceneTime += dt;
        bgScrollX += scene.scrollSpeed * dt;

        // 同步各演員的地面基準與動作
        if (teacher) teacher.groundY = groundY;
        if (boy) boy.groundY = groundY;
        if (girl) girl.groundY = groundY;

        if (storyKey === 'TEACHER') {
            if (sceneIndex === 0) {
                // 老師呆立驚訝，只做微小彈跳
                if (!jumpedInScene && sceneTime > 0.75) {
                    jumpedInScene = true;
                    teacher.jump();
                    spawnBurst(teacher.x + 24, teacher.y + 10, '#facc15', 10, 0.9);
                }
                teacher.update(dt);
            } else if (sceneIndex === 1) {
                boy.update(dt);
                girl.update(dt);
                boy.x += 125 * dt;
                girl.x += 118 * dt;
                if (!jumpedInScene && boy.x > width * 0.56) {
                    jumpedInScene = true;
                    boy.jump();
                    girl.jump();
                }
            } else {
                teacher.update(dt);
                boy.update(dt);
                girl.update(dt);
                teacher.x = Math.min(width * 0.34, teacher.x + 85 * dt);
                boy.x += 110 * dt;
                girl.x += 110 * dt;
                speedLinesAlpha = Math.min(0.55, speedLinesAlpha + dt * 1.4);
                if (!shockwaveFired && sceneTime > 0.55) {
                    shockwaveFired = true;
                    shockwaveX = teacher.x + teacher.width;
                    spawnBurst(shockwaveX, teacher.y + 20, '#f472b6', 14, 1.1);
                }
                if (shockwaveFired) shockwaveX += 560 * dt;
            }
        } else if (storyKey === 'STUDENT_BOY') {
            if (sceneIndex === 0) {
                boy.update(dt);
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
                boy.x = Math.min(width * 0.74, boy.x + 85 * dt);
                if (Math.random() < 0.35) {
                    spawnBurst(teacher.x + 12, teacher.y + 28, '#ef4444', 1, 0.7);
                }
            } else {
                teacher.update(dt);
                boy.update(dt);
                speedLinesAlpha = Math.min(0.65, speedLinesAlpha + dt * 1.6);
                boy.x = Math.min(width * 0.68, boy.x + 70 * dt);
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
        } else {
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
                teacher.x = Math.min(width * 0.26, teacher.x + 240 * dt);
                girl.x = Math.min(width * 0.74, girl.x + 95 * dt);
                if (!jumpedInScene && sceneTime > 1.1) {
                    jumpedInScene = true;
                    girl.jump();
                }
            } else {
                teacher.update(dt);
                girl.update(dt);
                speedLinesAlpha = Math.min(0.7, speedLinesAlpha + dt * 1.8);
                girl.x = Math.min(width * 0.7, girl.x + 80 * dt);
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
                setupScene(sceneIndex + 1, width, groundY);
                if (typeof onSceneChange === 'function') {
                    onSceneChange(sceneIndex, scenes[sceneIndex]);
                }
            } else if (typeof onComplete === 'function') {
                onComplete();
            }
        }
    }

    function nextScene(width, groundY, onSceneChange, onComplete) {
        if (!activeStory) return;
        if (sceneIndex + 1 < activeStory.scenes.length) {
            setupScene(sceneIndex + 1, width, groundY);
            if (typeof onSceneChange === 'function') {
                onSceneChange(sceneIndex, activeStory.scenes[sceneIndex]);
            }
        } else if (typeof onComplete === 'function') {
            onComplete();
        }
    }

    function render(ctx, width, height, groundY) {
        if (!activeStory) return;
        const scenes = activeStory.scenes;
        const scene = scenes[sceneIndex];
        if (!scene) return;

        ctx.save();
        ctx.clearRect(0, 0, width, height);

        drawBackground(ctx, width, height, groundY, bgScrollX);

        if (redTintAlpha > 0) {
            ctx.fillStyle = `rgba(225, 29, 72, ${redTintAlpha})`;
            ctx.fillRect(0, 0, width, groundY);
        }

        const lineColor = storyKey === 'STUDENT_GIRL'
            ? 'rgba(244, 114, 182, 0.42)'
            : (storyKey === 'STUDENT_BOY' ? 'rgba(74, 222, 128, 0.42)' : 'rgba(250, 204, 21, 0.38)');
        drawSpeedLines(ctx, width, height, speedLinesAlpha, lineColor);

        // 道具繪製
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

        // 依劇情幕次繪製對應角色與情緒演出
        if (storyKey === 'TEACHER') {
            if (sceneIndex === 0 && teacher) {
                teacher.draw(ctx, false);
                drawAlertMark(ctx, teacher.x + 24, teacher.y, '#ef4444', '!');
                if (sceneTime > 0.6) {
                    drawSpeechBubble(ctx, '全班札記都空白？！', teacher.x + 24, teacher.y - 22, width);
                }
            } else if (sceneIndex === 1) {
                if (boy) boy.draw(ctx, false);
                if (girl) girl.draw(ctx, false);
                if (boy && sceneTime > 0.4) {
                    drawSpeechBubble(ctx, '趁現在快溜！', boy.x + 24, boy.y, width);
                }
                if (girl && sceneTime > 1.2) {
                    drawSpeechBubble(ctx, '拜拜啦曾老師～', girl.x + 24, girl.y, width);
                }
            } else {
                if (boy) boy.draw(ctx, false);
                if (girl) girl.draw(ctx, false);
                if (teacher) teacher.draw(ctx, true);
                if (shockwaveFired && shockwaveX < width + 60) {
                    drawShockwave(ctx, shockwaveX, groundY);
                }
                if (teacher && sceneTime > 0.5) {
                    drawSpeechBubble(ctx, '回來寫札記！！', teacher.x + 24, teacher.y, width);
                }
            }
        } else if (storyKey === 'STUDENT_BOY') {
            if (sceneIndex === 0 && boy) {
                boy.draw(ctx, false);
                drawAlertMark(ctx, boy.x + 24, boy.y, '#38bdf8', '!');
                if (sceneTime > 0.55) {
                    drawSpeechBubble(ctx, '慘了！札記忘了寫！', boy.x + 24, boy.y - 22, width);
                }
            } else if (sceneIndex === 1) {
                if (teacher) teacher.draw(ctx, false);
                if (boy) boy.draw(ctx, false);
                if (teacher && sceneTime > 0.6) {
                    drawSpeechBubble(ctx, '給我站住！！', teacher.x + 24, teacher.y, width);
                }
                if (boy && sceneTime > 1.2) {
                    drawSpeechBubble(ctx, '哇啊！老師追來了！', boy.x + 24, boy.y, width);
                }
            } else {
                if (teacher) teacher.draw(ctx, false);
                if (boy) boy.draw(ctx, false);
                if (boy && sceneTime > 0.4) {
                    drawSpeechBubble(ctx, '吼喔喔！暴龍俯衝！', boy.x + 24, boy.y, width);
                }
            }
        } else {
            if (sceneIndex === 0 && girl) {
                girl.draw(ctx, false);
                if (sceneTime > 0.45) {
                    drawSpeechBubble(ctx, '衝去買黑糖珍奶囉！', girl.x + 24, girl.y, width);
                }
            } else if (sceneIndex === 1) {
                if (teacher) teacher.draw(ctx, false);
                if (girl) girl.draw(ctx, false);
                drawAlertMark(ctx, girl.x + 24, girl.y, '#f472b6', '!');
                if (teacher && sceneTime > 0.6) {
                    drawSpeechBubble(ctx, '寫完札記才能走！', teacher.x + 24, teacher.y, width);
                }
            } else {
                if (teacher) teacher.draw(ctx, false);
                if (girl) girl.draw(ctx, false);
                if (girl && sceneTime > 0.4) {
                    drawSpeechBubble(ctx, '好刺激喔！全速衝刺！', girl.x + 24, girl.y, width);
                }
            }
        }

        drawParticles(ctx, particles);

        // 電影式上下黑邊 (Letterbox)
        const barH = Math.max(44, Math.floor(height * 0.11));
        ctx.fillStyle = '#07090f';
        ctx.fillRect(0, 0, width, barH);
        ctx.fillRect(0, height - barH, width, barH);
        ctx.fillStyle = 'rgba(250, 204, 21, 0.35)';
        ctx.fillRect(0, barH - 2, width, 2);
        ctx.fillRect(0, height - barH, width, 2);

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
