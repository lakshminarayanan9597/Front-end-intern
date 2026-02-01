
// ===================================
// Task 4: Theme/Background Color Logic
// ===================================

// Function to apply a color and save it to localStorage
function applyBackgroundColor(color) {
    document.body.style.backgroundColor = color;
    localStorage.setItem('userThemeColor', color);
}

// Function to generate a random color with better variety
function generateRandomColor() {
    const hues = [0, 45, 90, 135, 180, 210, 240, 270, 300, 330];
    const saturations = [30, 40, 50, 60];
    const lightnesses = [75, 80, 85, 90];
    
    const randomHue = hues[Math.floor(Math.random() * hues.length)];
    const randomSaturation = saturations[Math.floor(Math.random() * saturations.length)];
    const randomLightness = lightnesses[Math.floor(Math.random() * lightnesses.length)];
    
    return `hsl(${randomHue}, ${randomSaturation}%, ${randomLightness}%)`;
}

// Function to determine if text should be dark or light based on background
function getContrastTextColor(hslColor) {
    // Extract lightness value from hsl color
    const match = hslColor.match(/(\d+)%\)/);
    const lightness = match ? parseInt(match[1]) : 85;
    
    // If background is light, use dark text; if dark, use light text
    return lightness > 80 ? '#2c3e50' : '#ffffff';
}

// Restore saved color on page load
function initializeTheme() {
    const savedColor = localStorage.getItem('userThemeColor');
    if (savedColor) {
        document.body.style.backgroundColor = savedColor;
        document.body.style.color = getContrastTextColor(savedColor);
    } else {
        // Apply a default light color
        document.body.style.backgroundColor = '#f8f9fa';
        document.body.style.color = '#2c3e50';
    }
}

// Set up color button event listener
window.addEventListener('DOMContentLoaded', () => {
    initializeTheme();
    
    const colorBtn = document.getElementById('colorBtn');
    if (colorBtn) {
        colorBtn.addEventListener('click', () => {
            const newColor = generateRandomColor();
            applyBackgroundColor(newColor);
            document.body.style.color = getContrastTextColor(newColor);
        });
    }
});

// ===================================
// Task 5: API Integration & Data Fetch
// ===================================

// Main function to fetch and display art data
async function fetchEnglishArtData() {
    const apiContainer = document.getElementById('api-content');
    
    if (!apiContainer) return;

    // Show loading state
    apiContainer.innerHTML = `
        <div class="col-12">
            <div class="text-center py-5">
                <div class="spinner-border text-success" role="status">
                    <span class="visually-hidden">Loading...</span>
                </div>
                <p class="mt-3 text-muted">Fetching beautiful artworks...</p>
            </div>
        </div>
    `;
    apiContainer.classList.add('loading-fade');

    try {
        // Fetch art data with random page
        const randomPage = Math.floor(Math.random() * 100) + 1;
        const response = await fetch(`https://api.artic.edu/api/v1/artworks?page=${randomPage}&limit=6&fields=id,title,artist_display,place_of_origin`);
        
        if (!response.ok) throw new Error("Failed to fetch art data");

        const json = await response.json();
        const artworks = json.data;

        apiContainer.innerHTML = '';
        apiContainer.classList.remove('loading-fade');

        // Render artworks
        if (artworks && artworks.length > 0) {
            artworks.forEach(art => {
                apiContainer.innerHTML += `
                    <div class="col-12 col-md-6 col-lg-4">
                        <div class="card custom-card shadow-sm h-100">
                            <div class="card-body">
                                <h5 class="card-title text-success">${art.title || 'Untitled'}</h5>
                                <p class="card-text text-muted small">${art.artist_display || 'Unknown Artist'}</p>
                                <span class="badge bg-light text-dark border">📍 ${art.place_of_origin || 'Art Institute Collection'}</span>
                            </div>
                        </div>
                    </div>
                `;
            });
        } else {
            apiContainer.innerHTML = '<p class="col-12 text-center text-warning">No artworks found. Try refreshing!</p>';
        }

    } catch (error) {
        apiContainer.innerHTML = `<div class="col-12"><div class="alert alert-danger text-center">⚠️ Error: ${error.message}</div></div>`;
        apiContainer.classList.remove('loading-fade');
        console.error("Fetch error:", error);
    }
}

// Set up refresh button event listener and initial fetch
window.addEventListener('DOMContentLoaded', () => {
    // Initial fetch
    fetchEnglishArtData();
    
    // Refresh button listener
    const refreshBtn = document.getElementById('refreshBtn');
    if (refreshBtn) {
        refreshBtn.addEventListener('click', fetchEnglishArtData);
    }
});