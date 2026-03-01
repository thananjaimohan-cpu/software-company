document.addEventListener('DOMContentLoaded', function() {
    const tradeForm = document.getElementById('trade-form');
    
    tradeForm.addEventListener('submit', function(event) {
        event.preventDefault();
        
        const company = document.getElementById('company').value;
        const action = document.getElementById('action').value;
        const quantity = document.getElementById('quantity').value;
        
        alert(`Trade executed: ${action} ${quantity} shares of ${company}`);
        
        // Reset form
        tradeForm.reset();
    });
    
    // Simulate real-time price updates
    setInterval(function() {
        const shareItems = document.querySelectorAll('.share-item');
        shareItems.forEach(item => {
            const priceElement = item.querySelector('p:nth-child(2)');
            const currentPrice = parseFloat(priceElement.textContent.replace('Price: $', ''));
            const change = (Math.random() * 10 - 5).toFixed(2);
            const newPrice = (currentPrice + parseFloat(change)).toFixed(2);
            
            priceElement.textContent = `Price: $${newPrice}`;
            
            const changeElement = item.querySelector('p:nth-child(3)');
            const changePercent = (change / currentPrice * 100).toFixed(1);
            changeElement.textContent = `Change: ${changePercent > 0 ? '+' : ''}${changePercent}%`;
            changeElement.style.color = changePercent > 0 ? 'green' : 'red';
        });
    }, 5000);
});