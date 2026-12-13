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

export function getStoryForSession(mode, studentGender) {
    if (mode === 'TEACHER') {
        return MODE_STORIES.TEACHER;
    }
    return studentGender === 'GIRL' ? MODE_STORIES.STUDENT_GIRL : MODE_STORIES.STUDENT_BOY;
}
