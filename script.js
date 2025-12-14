let playerId; // Store player ID

// API URL (needs to be replaced with your own backend endpoint)
const apiUrl = 'https://api.example.com/playerStatus';

// Function to link player ID
document.getElementById('linkButton').addEventListener('click', function() {
    playerId = document.getElementById('playerId').value;
    if (playerId) {
        console.log('Linked Player ID:', playerId);
        // You can fetch real-time apple status here if needed
        updateAppleStatus();
    } else {
        alert('Please enter a valid player ID.');
    }
});

// Function to handle apple selection
function handleAppleClick(event) {
    if (!playerId) {
        alert('Please link your Player ID first.');
        return;
    }
    
    const selectedApple = event.target.dataset.apple;
    const realTimeData = {
        playerId: playerId,
        apple: selectedApple
    };
    
    linkPlayerId(realTimeData);
}

// Link player ID and fetch real-time updates
function linkPlayerId(realTimeData) {
    fetch(apiUrl, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(realTimeData)
    })
    .then(response => response.json())
    .then(data => {
        document.getElementById('status').innerText = 'Apple Status: ' + data.appleStatus;
    })
    .catch(error => {
        console.error('Error updating player status:', error);
    });
}

// Add event listeners to apple buttons
document.querySelectorAll('.appleButton').forEach(button => {
    button.addEventListener('click', handleAppleClick);
});

// Function to fetch the current apple location/status for the player
function updateAppleStatus() {
    // Fetch the apple status from your backend (assuming there's an endpoint)
    fetch(`${apiUrl}?playerId=${playerId}`)
        .then(response => response.json())
        .then(data => {
            document.getElementById('status').innerText = 'Your Apple Status: ' + data.appleStatus;
        })
        .catch(error => {
            console.error('Error fetching apple status:', error);
        });
}
