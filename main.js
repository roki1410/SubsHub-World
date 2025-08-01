// Datos de ejemplo para los videos
const videos = [
    {
        id: 1,
        title: "Video 1 - Morena Latina",
        thumbnail: "images/thumbnails/video1.jpg",
        previewClips: [
            "images/thumbnails/video1-clip1.jpg",
            "images/thumbnails/video1-clip2.jpg",
            "images/thumbnails/video1-clip3.jpg",
            "images/thumbnails/video1-clip4.jpg"
        ],
        duration: "10:30",
        views: "1.2M vistas",
        likes: "45K",
        channel: {
            name: "Canal Morena",
            avatar: "images/profile-pics/channel1.jpg",
            subscribers: "500K"
        },
        actors: [
            {
                name: "Actor 1",
                avatar: "images/profile-pics/actor1.jpg",
                role: "Protagonista"
            },
            {
                name: "Actor 2",
                avatar: "images/profile-pics/actor2.jpg",
                role: "Secundario"
            }
        ],
        description: "Este es un video de ejemplo con una morena latina muy hermosa.",
        tags: ["morena", "latina", "español"],
        category: ["morena", "latina", "español"],
        videoUrl: "videos/video1.mp4",
        saved: false,
        liked: false,
        watched: false
    },
    // Agrega más videos aquí (hasta 6)
    {
        id: 2,
        title: "Video 2 - Inglés Profesional",
        thumbnail: "images/thumbnails/video2.jpg",
        previewClips: [
            "images/thumbnails/video2-clip1.jpg",
            "images/thumbnails/video2-clip2.jpg",
            "images/thumbnails/video2-clip3.jpg",
            "images/thumbnails/video2-clip4.jpg"
        ],
        duration: "15:45",
        views: "850K vistas",
        likes: "32K",
        channel: {
            name: "English Channel",
            avatar: "images/profile-pics/channel2.jpg",
            subscribers: "1.2M"
        },
        actors: [
            {
                name: "Actor 3",
                avatar: "images/profile-pics/actor3.jpg",
                role: "Presentador"
            }
        ],
        description: "Video profesional en inglés con subtítulos disponibles.",
        tags: ["inglés", "profesional", "educación"],
        category: ["inglés"],
        videoUrl: "videos/video2.mp4",
        saved: false,
        liked: false,
        watched: false
    },
    // Puedes agregar más videos según necesites
];

// Cargar videos en la página
document.addEventListener('DOMContentLoaded', function() {
    const videoGrid = document.getElementById('videoGrid');
    
    videos.forEach(video => {
        const videoCard = document.createElement('div');
        videoCard.className = 'video-card';
        videoCard.dataset.id = video.id;
        videoCard.dataset.category = video.category.join(' ');
        
        videoCard.innerHTML = `
            <div class="video-thumbnail">
                <img src="${video.thumbnail}" alt="${video.title}">
                <div class="preview-clips">
                    ${video.previewClips.map(clip => 
                        `<div class="preview-clip" style="background-image: url('${clip}')"></div>`
                    ).join('')}
                </div>
                <span class="video-duration">${video.duration}</span>
            </div>
            <div class="video-info">
                <h3 class="video-title">${video.title}</h3>
                <div class="video-meta">
                    <span>${video.views}</span>
                    <span>${video.likes} <i class="fas fa-thumbs-up"></i></span>
                </div>
            </div>
        `;
        
        videoGrid.appendChild(videoCard);
    });
    
    // Event listeners para los videos
    document.querySelectorAll('.video-card').forEach(card => {
        card.addEventListener('click', function(e) {
            // Evitar que se active si se hace clic en un enlace dentro del card
            if (e.target.tagName === 'A' || e.target.closest('a')) return;
            
            const videoId = parseInt(this.dataset.id);
            openVideoPlayer(videoId);
        });
    });
    
    // Sidebar toggle
    const sidebarToggle = document.getElementById('sidebarToggle');
    const sidebar = document.getElementById('sidebar');
    const mainContent = document.querySelector('.main-content');
    
    sidebarToggle.addEventListener('click', function() {
        sidebar.classList.toggle('collapsed');
        mainContent.classList.toggle('expanded');
    });
    
    // Filtrado por categoría
    document.querySelectorAll('[data-category]').forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const category = this.dataset.category;
            filterVideosByCategory(category);
        });
    });
});

// Abrir reproductor de video
function openVideoPlayer(videoId) {
    const video = videos.find(v => v.id === videoId);
    if (!video) return;
    
    // Marcar como visto
    video.watched = true;
    
    const overlay = document.getElementById('videoPlayerOverlay');
    const videoPlayer = document.getElementById('mainVideoPlayer');
    const videoTitle = document.getElementById('videoPlayerTitle');
    const videoViews = document.getElementById('videoViews');
    const videoLikes = document.getElementById('videoLikes');
    const videoDescription = document.getElementById('videoDescription');
    const videoTags = document.getElementById('videoTags');
    const actorsList = document.getElementById('actorsList');
    const channelInfo = document.getElementById('channelInfo');
    const likeBtn = document.getElementById('likeBtn');
    const saveBtn = document.getElementById('saveBtn');
    
    // Configurar el video
    videoPlayer.src = video.videoUrl;
    videoTitle.textContent = video.title;
    videoViews.textContent = video.views;
    videoLikes.textContent = `${video.likes} Me gusta`;
    videoDescription.textContent = video.description;
    
    // Configurar etiquetas
    videoTags.innerHTML = video.tags.map(tag => 
        `<span>#${tag}</span>`
    ).join(' ');
    
    // Configurar actores
    actorsList.innerHTML = video.actors.map(actor => `
        <div class="actor-card" onclick="openActorPage('${actor.name}')">
            <img src="${actor.avatar}" alt="${actor.name}">
            <div class="actor-info">
                <span class="actor-name">${actor.name}</span>
                <span class="actor-role">${actor.role}</span>
            </div>
        </div>
    `).join('');
    
    // Configurar canal
    channelInfo.innerHTML = `
        <div class="channel-card" onclick="openChannelPage('${video.channel.name}')">
            <img src="${video.channel.avatar}" alt="${video.channel.name}">
            <div class="channel-info">
                <span class="channel-name">${video.channel.name}</span>
                <span class="channel-subs">${video.channel.subscribers} suscriptores</span>
            </div>
        </div>
    `;
    
    // Configurar botones de like y guardar
    likeBtn.classList.toggle('liked', video.liked);
    saveBtn.classList.toggle('saved', video.saved);
    
    // Mostrar el reproductor
    overlay.style.display = 'flex';
    
    // Reproducir el video
    setTimeout(() => {
        videoPlayer.play();
    }, 300);
    
    // Configurar eventos para los controles
    setupVideoControls(video);
}

// Configurar controles del reproductor
function setupVideoControls(video) {
    const videoPlayer = document.getElementById('mainVideoPlayer');
    const playPauseBtn = document.getElementById('playPauseBtn');
    const rewindBtn = document.getElementById('rewindBtn');
    const forwardBtn = document.getElementById('forwardBtn');
    const nextVideoBtn = document.getElementById('nextVideoBtn');
    const likeBtn = document.getElementById('likeBtn');
    const saveBtn = document.getElementById('saveBtn');
    const closePlayer = document.getElementById('closePlayer');
    const overlay = document.getElementById('videoPlayerOverlay');
    
    // Play/Pause
    playPauseBtn.addEventListener('click', function() {
        if (videoPlayer.paused) {
            videoPlayer.play();
            playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
        } else {
            videoPlayer.pause();
            playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
        }
    });
    
    videoPlayer.addEventListener('play', function() {
        playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
    });
    
    videoPlayer.addEventListener('pause', function() {
        playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
    });
    
    // Rebobinar 5 segundos
    rewindBtn.addEventListener('click', function() {
        videoPlayer.currentTime = Math.max(0, videoPlayer.currentTime - 5);
    });
    
    // Adelantar 5 segundos
    forwardBtn.addEventListener('click', function() {
        videoPlayer.currentTime = Math.min(videoPlayer.duration, videoPlayer.currentTime + 5);
    });
    
    // Siguiente video (simulado)
    nextVideoBtn.addEventListener('click', function() {
        const currentIndex = videos.findIndex(v => v.id === video.id);
        const nextIndex = (currentIndex + 1) % videos.length;
        openVideoPlayer(videos[nextIndex].id);
    });
    
    // Me gusta
    likeBtn.addEventListener('click', function() {
        video.liked = !video.liked;
        likeBtn.classList.toggle('liked', video.liked);
        
        if (video.liked) {
            video.likes = incrementCount(video.likes);
            likeBtn.innerHTML = '<i class="fas fa-thumbs-up"></i>';
        } else {
            video.likes = decrementCount(video.likes);
            likeBtn.innerHTML = '<i class="far fa-thumbs-up"></i>';
        }
        
        document.getElementById('videoLikes').textContent = `${video.likes} Me gusta`;
    });
    
    // Guardar para más tarde
    saveBtn.addEventListener('click', function() {
        video.saved = !video.saved;
        saveBtn.classList.toggle('saved', video.saved);
        
        if (video.saved) {
            saveBtn.innerHTML = '<i class="fas fa-bookmark"></i> Guardado';
        } else {
            saveBtn.innerHTML = '<i class="far fa-bookmark"></i> Guardar';
        }
    });
    
    // Cerrar reproductor
    closePlayer.addEventListener('click', function() {
        videoPlayer.pause();
        overlay.style.display = 'none';
    });
    
    overlay.addEventListener('click', function(e) {
        if (e.target === overlay) {
            videoPlayer.pause();
            overlay.style.display = 'none';
        }
    });
}

// Filtrar videos por categoría
function filterVideosByCategory(category) {
    const videoCards = document.querySelectorAll('.video-card');
    
    videoCards.forEach(card => {
        if (card.dataset.category.includes(category)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Funciones auxiliares
function incrementCount(countStr) {
    const num = parseFloat(countStr.replace(/[^\d.]/g, ''));
    const suffix = countStr.replace(/[\d.]/g, '');
    
    if (num >= 1000) {
        return (num + 1).toFixed(1) + suffix;
    }
    return (num + 1) + suffix;
}

function decrementCount(countStr) {
    const num = parseFloat(countStr.replace(/[^\d.]/g, ''));
    const suffix = countStr.replace(/[\d.]/g, '');
    
    if (num >= 1000) {
        return (num - 1).toFixed(1) + suffix;
    }
    return (num - 1) + suffix;
}

// Funciones para abrir páginas en nuevas pestañas
function openActorPage(actorName) {
    window.open(`actor.html?name=${encodeURIComponent(actorName)}`, '_blank');
}

function openChannelPage(channelName) {
    window.open(`channel.html?name=${encodeURIComponent(channelName)}`, '_blank');
}