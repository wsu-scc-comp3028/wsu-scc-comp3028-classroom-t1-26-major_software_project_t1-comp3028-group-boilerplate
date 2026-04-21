document.addEventListener('DOMContentLoaded', () => {
    const searchBtn = document.getElementById('searchBtn');
    const searchInput = document.getElementById('searchInput');
    
    if (searchBtn) {
        searchBtn.addEventListener('click', performSearch);
    }
    
    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') performSearch();
        });
    }
});

async function performSearch() {
    const keyword = document.getElementById('searchInput').value.trim();
    
    if (!keyword) {
        showMessage('Please enter a search term');
        return;
    }
    
    showLoading();
    
    try {
        // Call your backend API (to be implemented)
        const results = await apiRequest(`/search?keyword=${encodeURIComponent(keyword)}`);
        displayResults(results);
    } catch (error) {
        console.error('Search failed:', error);
        showMessage('No opportunities found. Search again.');
    }
}

function displayResults(opportunities) {
    const container = document.getElementById('opportunitiesList');
    const countDiv = document.getElementById('resultsCount');
    
    if (!opportunities || opportunities.length === 0) {
        container.innerHTML = '<p class="no-results">No opportunities found. Search again.</p>';
        countDiv.textContent = '';
        return;
    }
    
    countDiv.textContent = `Found ${opportunities.length} opportunities`;
    
    container.innerHTML = opportunities.map(opp => `
        <div class="opportunity-card" data-id="${opp.opp_id}">
            <h3>${opp.opp_title}</h3>
            <p class="opp-type">${opp.opp_type}</p>
            <p class="opp-description">${opp.opp_description || 'Information not available'}</p>
            <div class="opp-meta">
                <span>📅 ${opp.opp_date || 'Date TBA'}</span>
                <span>📍 ${opp.opp_location || 'Location TBA'}</span>
                <span>🎯 ${opp.opp_spots} spots available</span>
            </div>
            <button onclick="viewOpportunity(${opp.opp_id})">View Details</button>
        </div>
    `).join('');
}

function viewOpportunity(oppId) {
    window.location.href = `/opportunity-details.html?id=${oppId}`;
}

function showLoading() {
    const container = document.getElementById('opportunitiesList');
    container.innerHTML = '<div class="loading">Searching for opportunities...</div>';
}

function showMessage(message) {
    const container = document.getElementById('opportunitiesList');
    container.innerHTML = `<p class="message">${message}</p>`;
}