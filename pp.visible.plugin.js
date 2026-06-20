/**
 * @name Voice Avatar Enhancer Red
 * @author shinigamie93
 * @version 1.0.0
 * @description Améliore les avatars en vocal (bordure rouge + visibilité)
 */

module.exports = class VoiceAvatarEnhancer {
    start() {
        this.applyStyles();
    }

    stop() {
        BdApi.clearCSS("voice-avatar-enhancer-red");
    }

    applyStyles() {
        const css = `
        /* avatars vocaux */
        [class*="voiceUser_"] img,
        [class*="avatar_"] {
            opacity: 1 !important;
            filter: none !important;
            border-radius: 50% !important;

            /* style rouge */
            border: 2px solid #ff2b2b !important;
            box-shadow: 0 0 8px rgba(255, 43, 43, 0.5) !important;

            transition: 0.2s ease;
        }

        /* effet quand tu passes la souris */
        [class*="voiceUser_"] img:hover {
            transform: scale(1.08);
            box-shadow: 0 0 12px rgba(255, 0, 0, 0.8) !important;
        }

        /* noms vocaux plus lisibles */
        [class*="voiceUser_"] {
            color: #e6e6e6 !important;
        }
        `;

        BdApi.injectCSS("voice-avatar-enhancer-red", css);
    }
};
