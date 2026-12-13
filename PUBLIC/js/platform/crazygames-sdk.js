/**
 * CrazyGames SDK v3 整合橋接模組
 *
 * 負責：
 * 1. 安全初始化 window.CrazyGames.SDK (支援離線與本機開發降級)
 * 2. gameplayStart / gameplayStop 狀態防重複管理
 * 3. happytime 重大里程碑慶祝
 * 4. Rewarded / Midgame 廣告與音訊靜音同步
 * 5. SDK.data 雲端存檔與 localStorage 安全讀寫備援
 */

const STORAGE_PREFIX = 'tseng_runner_';

export function createCrazyGamesBridge({
    onAdStart = () => {},
    onAdEnd = () => {},
    onToast = () => {}
} = {}) {
    let sdk = null;
    let initialized = false;
    let environment = 'disabled';
    let isGameplayActive = false;
    let isAdPlaying = false;

    function getSdkObject() {
        return typeof window !== 'undefined' && window.CrazyGames && window.CrazyGames.SDK
            ? window.CrazyGames.SDK
            : null;
    }

    async function init() {
        if (initialized) return { environment, available: environment === 'crazygames' || environment === 'local' };
        sdk = getSdkObject();
        if (!sdk) {
            initialized = true;
            environment = 'disabled';
            return { environment, available: false };
        }

        try {
            await sdk.init();
            environment = sdk.environment || 'local';
            initialized = true;
        } catch (err) {
            environment = 'disabled';
            initialized = true;
        }

        return {
            environment,
            available: environment === 'crazygames' || environment === 'local'
        };
    }

    function isSdkUsable() {
        return Boolean(sdk && initialized && (environment === 'crazygames' || environment === 'local'));
    }

    function gameplayStart() {
        if (isGameplayActive) return;
        isGameplayActive = true;
        if (isSdkUsable() && sdk.game && typeof sdk.game.gameplayStart === 'function') {
            try {
                sdk.game.gameplayStart();
            } catch (e) {
                // 忽略非平台環境錯誤
            }
        }
    }

    function gameplayStop() {
        if (!isGameplayActive) return;
        isGameplayActive = false;
        if (isSdkUsable() && sdk.game && typeof sdk.game.gameplayStop === 'function') {
            try {
                sdk.game.gameplayStop();
            } catch (e) {
                // 忽略非平台環境錯誤
            }
        }
    }

    function happytime() {
        if (isSdkUsable() && sdk.game && typeof sdk.game.happytime === 'function') {
            try {
                sdk.game.happytime();
            } catch (e) {
                // 忽略非平台環境錯誤
            }
        }
    }

    function requestRewardedAd({ onReward, onFail } = {}) {
        if (isAdPlaying) return;

        // 本機測試或非 CrazyGames 環境：直接啟用「免費緊急復甦」演示流程
        if (!isSdkUsable() || environment === 'disabled' || !sdk.ad || typeof sdk.ad.requestAd !== 'function') {
            if (typeof onReward === 'function') onReward({ simulated: true });
            return;
        }

        isAdPlaying = true;
        onAdStart();

        try {
            sdk.ad.requestAd('rewarded', {
                adStarted: () => {
                    isAdPlaying = true;
                },
                adFinished: () => {
                    isAdPlaying = false;
                    onAdEnd();
                    if (typeof onReward === 'function') onReward({ simulated: false });
                },
                adError: (error) => {
                    isAdPlaying = false;
                    onAdEnd();
                    // local 測試環境常無廣告填充，僅於 crazygames 正式環境要求完整觀看
                    if (environment === 'local') {
                        if (typeof onReward === 'function') onReward({ simulated: true });
                    } else {
                        onToast('廣告暫時無法載入，請稍後再試');
                        if (typeof onFail === 'function') onFail(error);
                    }
                }
            });
        } catch (err) {
            isAdPlaying = false;
            onAdEnd();
            if (typeof onFail === 'function') onFail(err);
        }
    }

    function requestMidgameAd({ onDone } = {}) {
        if (isAdPlaying || !isSdkUsable() || environment !== 'crazygames' || !sdk.ad || typeof sdk.ad.requestAd !== 'function') {
            if (typeof onDone === 'function') onDone();
            return;
        }

        isAdPlaying = true;
        onAdStart();

        try {
            sdk.ad.requestAd('midgame', {
                adStarted: () => {
                    isAdPlaying = true;
                },
                adFinished: () => {
                    isAdPlaying = false;
                    onAdEnd();
                    if (typeof onDone === 'function') onDone();
                },
                adError: () => {
                    isAdPlaying = false;
                    onAdEnd();
                    if (typeof onDone === 'function') onDone();
                }
            });
        } catch (err) {
            isAdPlaying = false;
            onAdEnd();
            if (typeof onDone === 'function') onDone();
        }
    }

    function getDataItem(key, fallback = null) {
        const fullKey = STORAGE_PREFIX + key;
        if (isSdkUsable() && sdk.data && typeof sdk.data.getItem === 'function') {
            try {
                const val = sdk.data.getItem(fullKey);
                if (val !== null && val !== undefined) return val;
            } catch (e) {
                // 若 dataModuleDisabled 則降級至 localStorage
            }
        }
        try {
            const val = window.localStorage.getItem(fullKey);
            return val !== null ? val : fallback;
        } catch (e) {
            return fallback;
        }
    }

    function setDataItem(key, value) {
        const fullKey = STORAGE_PREFIX + key;
        const strVal = String(value);
        if (isSdkUsable() && sdk.data && typeof sdk.data.setItem === 'function') {
            try {
                sdk.data.setItem(fullKey, strVal);
            } catch (e) {
                // 降級處理
            }
        }
        try {
            window.localStorage.setItem(fullKey, strVal);
        } catch (e) {
            // iframe 隱私模式可能停用 localStorage，安全忽略
        }
    }

    async function getPlatformUsername() {
        if (!isSdkUsable() || !sdk.user || typeof sdk.user.getUser !== 'function') {
            return '';
        }
        try {
            const user = await sdk.user.getUser();
            return user && user.username ? String(user.username).slice(0, 10) : '';
        } catch (e) {
            return '';
        }
    }

    return {
        init,
        gameplayStart,
        gameplayStop,
        happytime,
        requestRewardedAd,
        requestMidgameAd,
        getDataItem,
        setDataItem,
        getPlatformUsername,
        getEnvironment: () => environment,
        isAdActive: () => isAdPlaying
    };
}
