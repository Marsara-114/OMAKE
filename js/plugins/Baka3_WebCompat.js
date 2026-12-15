/*:
 * @target MZ
 * @plugindesc Web 试玩版兼容垫片（替代 CycloneSteam）
 * @author Baka3 OMAKE Web Demo
 *
 * @help
 * 原作通过 Cyclone-Steam.js 调用 Steam 成就，而该插件在浏览器中
 * 需要 require('./greenworks')（NW.js 原生模块），无法在网页运行。
 *
 * 本垫片提供同名对象，保证下列脚本调用不会抛 ReferenceError：
 *     CycloneSteam.greenworks.init()
 *     CycloneSteam.activateAchievement(id)
 *
 * 浏览器中：
 *   - init() 返回 false（无 Steam 交互层）
 *   - activateAchievement() 只记录到控制台，不做任何事
 *
 * 在给 OMAKE 房间做本地/网页试玩时，仅影响成就解锁，不影响剧情与地图。
 */
(() => {
    "use strict";
    if (window.CycloneSteam) {
        return;
    }
    window.CycloneSteam = {
        greenworks: {
            init: function() {
                return false;
            }
        },
        activateAchievement: function(id) {
            try {
                console.log("[Baka3_WebCompat] achievement (web stub): " + id);
            } catch (e) {}
            return true;
        }
    };
})();
