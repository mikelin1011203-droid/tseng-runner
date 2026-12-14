/**
 * 各模式專屬故事背景與三幕式動畫分鏡腳本
 */

export const MODE_STORIES = Object.freeze({
    TEACHER: {
        chapter: 'CHAPTER 01 ・ 班導視角',
        title: '放學鐘聲後的 29 張空白札記',
        badgeColor: 'text-amber-300 border-amber-400/60 bg-amber-950/60',
        menuSummary:
            '晚上 6:45，教學大樓早已熄燈。曾老師巡堂發現全班 29 位同學沒寫聯絡簿札記就偷溜了！開局將播放 3 幕動畫劇情。',
        speaker: '熱血班導・曾老師',
        quote: '「書包給我揹好，全部回來寫完札記再回家！」',
        reviveTitle: '黑咖啡雙倍濃縮・熱血復甦！',
        reviveSpeech: '我還可以再追！誰都別想交白卷！',
        actorRole: 'TEACHER',
        actorGender: 'BOY',
        scenes: [
            {
                duration: 4.0,
                speaker: '熱血班導・曾老師',
                caption: '晚上 6:45，巡堂的曾老師發現講桌上整疊聯絡簿札記竟然全都是空白！',
                scrollSpeed: 0,
                sfx: 'alert'
            },
            {
                duration: 4.2,
                speaker: '三年級同學們',
                caption: '走廊遠處傳來笑聲——全班 29 位同學背起書包，趁著夜色集體開溜了！',
                scrollSpeed: 190,
                sfx: 'jump'
            },
            {
                duration: 4.2,
                speaker: '熱血班導・曾老師',
                caption: '「想溜出校門？門都沒有！」曾老師使出熱血吼聲，全速展開走廊追捕！',
                scrollSpeed: 280,
                sfx: 'skill'
            }
        ]
    },
    STUDENT_BOY: {
        chapter: 'CHAPTER 02-A ・ 男同學視角',
        title: '暴龍少年・聯絡簿大逃亡',
        badgeColor: 'text-sky-300 border-sky-400/60 bg-sky-950/60',
        menuSummary:
            '忘記寫札記被點名了！曾老師殺氣騰騰追上來，男同學體內的暴龍基因突然覺醒，踏上深夜走廊大逃亡！',
        speaker: '暴龍男同學',
        quote: '「吼喔喔！就算書包掉滿地我也要衝出校門！」',
        reviveTitle: '保健室運動飲料・元氣復甦！',
        reviveSpeech: '才不會就這樣被罰寫！暴龍再起！',
        actorRole: 'STUDENT',
        actorGender: 'BOY',
        scenes: [
            {
                duration: 3.8,
                speaker: '暴龍男同學',
                caption: '放學鐘聲剛響，男同學突然想起今天的表藝課札記一個字都還沒寫……',
                scrollSpeed: 70,
                sfx: 'alert'
            },
            {
                duration: 4.2,
                speaker: '狂暴曾老師',
                caption: '走廊日光燈驟然轉紅！曾老師拿著未交名單殺氣騰騰地衝了過來！',
                scrollSpeed: 230,
                sfx: 'rage'
            },
            {
                duration: 4.2,
                speaker: '暴龍男同學',
                caption: '危急之際遠古暴龍基因覺醒！「吼喔喔！暴龍俯衝，衝破深夜走廊！」',
                scrollSpeed: 340,
                sfx: 'skill'
            }
        ]
    },
    STUDENT_GIRL: {
        chapter: 'CHAPTER 02-B ・ 女同學視角',
        title: '疾風少女・極速閃電突圍',
        badgeColor: 'text-pink-300 border-pink-400/60 bg-pink-950/60',
        menuSummary:
            '再慢一秒就趕不上校門口的黑糖珍奶攤！面對怒氣追擊的曾老師，女同學啟動閃電疾風步全速突圍！',
        speaker: '疾風女同學',
        quote: '「好刺激喔！這波全速衝刺老師絕對追不到！」',
        reviveTitle: '熱可可能量補給・疾風復甦！',
        reviveSpeech: '鞋帶重新繫好了！全速繼續突圍！',
        actorRole: 'STUDENT',
        actorGender: 'GIRL',
        scenes: [
            {
                duration: 3.8,
                speaker: '疾風女同學',
                caption: '校門口的限量黑糖珍奶再十分鐘就要收攤，女同學準備衝出教學大樓！',
                scrollSpeed: 120,
                sfx: 'collect'
            },
            {
                duration: 4.2,
                speaker: '熱血曾老師',
                caption: '「還沒交札記不准走！」曾老師瞬間攔截走廊，考卷與書包飛散滿地！',
                scrollSpeed: 220,
                sfx: 'rage'
            },
            {
                duration: 4.2,
                speaker: '疾風女同學',
                caption: '女同學吸收走廊閃電能量，開啟「極速加速」化作粉色殘影全力突圍！',
                scrollSpeed: 360,
                sfx: 'fever'
            }
        ]
    }
});

export const ENDING_STORIES = Object.freeze({
    TEACHER_VICTORY: {
        chapter: 'ENDING 01-A ・ 班導完美結局',
        title: '全班留下！29 本聯絡簿大作戰圓滿落幕',
        badgeColor: 'text-emerald-300 border-emerald-400/60 bg-emerald-950/60',
        actorRole: 'TEACHER',
        actorGender: 'BOY',
        scenes: [
            {
                duration: 3.8,
                speaker: '熱血班導・曾老師',
                speakerRole: 'TEACHER',
                caption: '最後一位同學也被成功攔截！29 位同學一個都沒逃出曾老師的走廊守護線！',
                scrollSpeed: 140,
                sfx: 'skill'
            },
            {
                duration: 4.0,
                speaker: '三年級同學們',
                speakerRole: 'STUDENT',
                speakerGender: 'BOY',
                caption: '課桌整齊排開，大家乖乖拿起原子筆，在講桌前開始補寫今天的表藝課札記。',
                scrollSpeed: 0,
                sfx: 'collect'
            },
            {
                duration: 4.2,
                speaker: '熱血班導・曾老師',
                speakerRole: 'TEACHER',
                caption: '「寫完這本就能安心回家啦！」月光灑落走廊，曾老師露出欣慰又滿足的笑容。',
                scrollSpeed: 0,
                sfx: 'victory'
            }
        ]
    },
    TEACHER_DEFEAT: {
        chapter: 'ENDING 01-B ・ 班導惜敗結局',
        title: '體力見底！走廊盡頭傳來的青春笑聲',
        badgeColor: 'text-rose-300 border-rose-400/60 bg-rose-950/60',
        actorRole: 'TEACHER',
        actorGender: 'BOY',
        scenes: [
            {
                duration: 3.8,
                speaker: '熱血班導・曾老師',
                speakerRole: 'TEACHER',
                caption: '連續閃避書包與課桌後氣力放盡，曾老師停在走廊喘氣，遠處同學正加速溜出校門……',
                scrollSpeed: 55,
                sfx: 'crash'
            },
            {
                duration: 4.0,
                speaker: '熱血班導・曾老師',
                speakerRole: 'TEACHER',
                caption: '望著講桌上依然空白的聯絡簿，曾老師握緊雙拳：「明天早自習，全部給我補回來！」',
                scrollSpeed: 0,
                sfx: 'rage'
            }
        ]
    },
    STUDENT_BOY_LEGEND: {
        chapter: 'VICTORY 02-A ・ 衝出校園進入大街',
        title: '1000M 突破！暴龍少年衝出校園大街',
        badgeColor: 'text-emerald-300 border-emerald-400/60 bg-emerald-950/60',
        actorRole: 'STUDENT',
        actorGender: 'BOY',
        scenes: [
            {
                duration: 3.6,
                speaker: '暴龍男同學',
                speakerRole: 'STUDENT',
                speakerGender: 'BOY',
                sceneTheme: 'CORRIDOR',
                caption: '暴龍力量突破極限！男同學一口氣衝破 1000 公尺大關，越過校門把曾老師甩在後方！',
                scrollSpeed: 310,
                sfx: 'fever'
            },
            {
                duration: 4.0,
                speaker: '暴龍男同學',
                speakerRole: 'STUDENT',
                speakerGender: 'BOY',
                sceneTheme: 'STREET',
                caption: '跑出校園進入深夜大街！路燈與霓虹在眼前展開，「繼續在大街上狂奔衝紀錄吧！」',
                scrollSpeed: 280,
                sfx: 'victory'
            }
        ]
    },
    STUDENT_BOY_CAUGHT: {
        chapter: 'ENDING 02-A ・ 男同學被捕結局',
        title: '暴龍熄火！深夜走廊的補寫危機',
        badgeColor: 'text-rose-300 border-rose-400/60 bg-rose-950/60',
        actorRole: 'STUDENT',
        actorGender: 'BOY',
        scenes: [
            {
                duration: 3.8,
                speaker: '狂暴曾老師',
                speakerRole: 'TEACHER',
                caption: '暴龍衝刺能量剛好見底！曾老師一個箭步追上走廊，當場把男同學抓個正著！',
                scrollSpeed: 170,
                sfx: 'alert'
            },
            {
                duration: 4.0,
                speaker: '暴龍男同學',
                speakerRole: 'STUDENT',
                speakerGender: 'BOY',
                caption: '書包與考卷擺在課桌旁，男同學只好乖乖低頭寫札記：「早知道下課就先寫完……」',
                scrollSpeed: 0,
                sfx: 'crash'
            }
        ]
    },
    STUDENT_GIRL_LEGEND: {
        chapter: 'VICTORY 02-B ・ 衝出校園進入大街',
        title: '1000M 突破！疾風少女街頭狂奔',
        badgeColor: 'text-emerald-300 border-emerald-400/60 bg-emerald-950/60',
        actorRole: 'STUDENT',
        actorGender: 'GIRL',
        scenes: [
            {
                duration: 3.6,
                speaker: '疾風女同學',
                speakerRole: 'STUDENT',
                speakerGender: 'GIRL',
                sceneTheme: 'CORRIDOR',
                caption: '粉色閃電突破 1000 公尺防線！女同學帥氣衝出校門，把追趕的曾老師甩在走廊裡！',
                scrollSpeed: 330,
                sfx: 'fever'
            },
            {
                duration: 4.0,
                speaker: '疾風女同學',
                speakerRole: 'STUDENT',
                speakerGender: 'GIRL',
                sceneTheme: 'STREET',
                caption: '跑出校園進入閃亮大街！「耶～搶到最後一杯黑糖珍奶！在大街上繼續全速奔跑囉！」',
                scrollSpeed: 290,
                sfx: 'victory'
            }
        ]
    },
    STUDENT_GIRL_CAUGHT: {
        chapter: 'ENDING 02-B ・ 女同學被捕結局',
        title: '珍奶夢碎！曾老師的閃電攔截',
        badgeColor: 'text-rose-300 border-rose-400/60 bg-rose-950/60',
        actorRole: 'STUDENT',
        actorGender: 'GIRL',
        scenes: [
            {
                duration: 3.8,
                speaker: '熱血曾老師',
                speakerRole: 'TEACHER',
                caption: '眼看校門就在前方，曾老師突然爆發衝刺攔截走廊：「寫完札記才能放行！」',
                scrollSpeed: 165,
                sfx: 'alert'
            },
            {
                duration: 4.0,
                speaker: '疾風女同學',
                speakerRole: 'STUDENT',
                speakerGender: 'GIRL',
                caption: '看著珍奶攤收攤的時間逼近，女同學只好坐回課桌前：「嗚嗚……我的黑糖珍奶飛走了啦～」',
                scrollSpeed: 0,
                sfx: 'crash'
            }
        ]
    }
});

export function getStoryForSession(mode, studentGender) {
    if (mode === 'TEACHER') {
        return MODE_STORIES.TEACHER;
    }
    return studentGender === 'GIRL' ? MODE_STORIES.STUDENT_GIRL : MODE_STORIES.STUDENT_BOY;
}

export function getEndingStoryKey(mode, studentGender, isVictory, distance) {
    if (mode === 'TEACHER') {
        return isVictory ? 'TEACHER_VICTORY' : 'TEACHER_DEFEAT';
    }
    const isLegend = Number(distance || 0) >= 1000;
    if (studentGender === 'GIRL') {
        return isLegend ? 'STUDENT_GIRL_LEGEND' : 'STUDENT_GIRL_CAUGHT';
    }
    return isLegend ? 'STUDENT_BOY_LEGEND' : 'STUDENT_BOY_CAUGHT';
}

export function getEndingStoryForSession(mode, studentGender, isVictory, distance) {
    const key = getEndingStoryKey(mode, studentGender, isVictory, distance);
    return ENDING_STORIES[key];
}
