document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    const searchButton = document.getElementById('searchButton');
    const searchResults = document.getElementById('searchResults');
    
    searchInput.addEventListener('input', function() {
        const query = this.value.trim().toLowerCase();
        
        if (query.length === 0) {
            searchResults.style.display = 'none';
            return;
        }
        
        const results = videos.filter(video => 
            video.title.toLowerCase().includes(query) || 
            video.tags.some(tag => tag.toLowerCase().includes(query))
        );
        
        displaySearchResults(results, query);
    });
    
    searchButton.addEventListener('click', function() {
        const query = searchInput.value.trim().toLowerCase();
        
        if (query.length === 0) return;
        
        const results = videos.filter(video => 
            video.title.toLowerCase().includes(query) || 
            video.tags.some(tag => tag.toLowerCase().includes(query))
        );
        
        if (results.length > 0) {
            openVideoPlayer(results[0].id);
        }
    });
    
    function displaySearchResults(results, query) {
        searchResults.innerHTML = '';
        
        if (results.length === 0) {
            searchResults.innerHTML = '<div class="search-result-item">No se encontraron resultados</div>';
            searchResults.style.display = 'block';
            return;
        }
        
        results.forEach(video => {
            const resultItem = document.createElement('div');
            resultItem.className = 'search-result-item';
            
            // Resaltar las coincidencias en el título
            const highlightedTitle = highlightMatches(video.title, query);
            
            resultItem.innerHTML = `
                <div class="result-thumbnail">
                    <img src="${video.thumbnail}" alt="${video.title}">
                </div>
                <div class="result-info">
                    <div class="result-title">${highlightedTitle}</div>
                    <div class="result-channel">${video.channel.name}</div>
                    <div class="result-views">${video.views}</div>
                </div>
            `;
            
            resultItem.addEventListener('click', function() {
                openVideoPlayer(video.id);
                searchResults.style.display = 'none';
                searchInput.value = '';
            });
            
            searchResults.appendChild(resultItem);
        });
        
        searchResults.style.display = 'block';
    }
    
    function highlightMatches(text, query) {
        if (!query) return text;
        
        const regex = new RegExp(`(${query})`, 'gi');
        return text.replace(regex, '<span class="search-highlight">$1</span>');
    }
    
    // Cerrar resultados al hacer clic fuera
    document.addEventListener('click', function(e) {
        if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
            searchResults.style.display = 'none';
        }
    });
});