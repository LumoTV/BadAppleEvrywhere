// page_inject.js
const REPLACEMENT_VIDEO_ID = 'FtutLA63Cp8';

function replaceVideo() {
    const checkPlayer = setInterval(() => {
        const player = document.querySelector('video');
        if (player && window.yt && window.yt.player) {
            clearInterval(checkPlayer);
            try {
                // Récupérer le player YouTube existant
                const ytPlayer = document.querySelector('#movie_player');
                if (ytPlayer && ytPlayer.loadVideoById) {
                    console.log('[YT-Replacer] Remplacement vidéo via API YouTube');
                    ytPlayer.loadVideoById(REPLACEMENT_VIDEO_ID);
                }
            } catch (e) {
                console.error('[YT-Replacer] Erreur remplacement vidéo', e);
            }
        }
    }, 500);
}

// Premier lancement
replaceVideo();

// Observer pour SPA
let lastUrl = location.href;
const observer = new MutationObserver(() => {
    if (location.href !== lastUrl) {
        lastUrl = location.href;
        replaceVideo();
    }
});
observer.observe(document, { childList: true, subtree: true });
