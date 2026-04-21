document.addEventListener('DOMContentLoaded', () => {
    const applyBtn = document.getElementById('applyFilters');
    if (applyBtn) {
        applyBtn.addEventListener('click', applyFilters);
    }
});

async function applyFilters() {
    const type = document.getElementById('typeFilter').value;
    const startDate = document.getElementById('startDate').value;
    const endDate = document.getElementById('endDate').value;
    
    let queryParams = [];
    if (type) queryParams.push(`type=${encodeURIComponent(type)}`);
    if (startDate) queryParams.push(`startDate=${startDate}`);
    if (endDate) queryParams.push(`endDate=${endDate}`);
    
    showLoading();
    
    try {
        const url = `/search${queryParams.length ? '?' + queryParams.join('&') : ''}`;
        const results = await apiRequest(url);
        displayResults(results);
    } catch (error) {
        console.error('Filter failed:', error);
        showMessage('Error applying filters');
    }
}