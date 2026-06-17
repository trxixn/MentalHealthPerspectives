// YouTube Video IDs
const videoSources = {
    schizo: 'Bv6QPTqECko',
    ptsd: 'W9-4DpT83XM',
    anxiety: 'GvlLiDX0Y0A'
};

let player;
let isApiReady = false;

// Global callback for YouTube API
function onYouTubeIframeAPIReady() {
    isApiReady = true;
    console.log("YouTube API Ready");
}

// Load YouTube IFrame API
const tag = document.createElement('script');
tag.src = "https://www.youtube.com/iframe_api";
const firstScriptTag = document.getElementsByTagName('script')[0];
firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);

document.addEventListener('DOMContentLoaded', () => {
    const introScreen = document.getElementById('intro-screen');
    const startBtn = document.getElementById('start-btn');
    const appContent = document.getElementById('app-content');
    const buttons = document.querySelectorAll('.condition-btn');
    const videoWrapper = document.getElementById('video-wrapper');
    const infoBtn = document.getElementById('info-btn');
    const infoContainer = document.getElementById('info-container');

    // Info Panel Toggle
    infoBtn.addEventListener('click', () => {
        infoContainer.classList.toggle('active');
    });

    // Start experience logic
    startBtn.addEventListener('click', () => {
        introScreen.classList.add('hidden');
        appContent.classList.remove('hidden');
        setTimeout(() => {
            appContent.classList.add('visible');
        }, 50);
    });

    function loadVideo(videoId) {
        if (!isApiReady) {
            console.warn("YouTube API not ready yet. Retrying in 500ms...");
            setTimeout(() => loadVideo(videoId), 500);
            return;
        }

        if (!player) {
            player = new YT.Player('youtube-player', {
                height: '100%',
                width: '100%',
                videoId: videoId,
                playerVars: {
                    'autoplay': 1,
                    'mute': 1,
                    'modestbranding': 1,
                    'rel': 0,
                    'playsinline': 1,
                    'origin': window.location.origin
                },
                events: {
                    'onReady': (event) => {
                        event.target.playVideo();
                    }
                }
            });
        } else {
            player.loadVideoById(videoId);
        }
    }

    buttons.forEach(button => {
        button.addEventListener('click', () => {
            const condition = button.getAttribute('data-condition');
            const videoId = videoSources[condition];

            if (videoId) {
                buttons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');

                if (videoWrapper.classList.contains('hidden-video')) {
                    videoWrapper.classList.remove('hidden-video');
                    appContent.classList.add('video-active');
                }

                loadVideo(videoId);
            }
        });
    });
});
