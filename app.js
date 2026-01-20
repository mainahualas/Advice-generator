// Get DOM elements
const adviceNumber = document.getElementById('adviceNumber');
const adviceText = document.getElementById('adviceText');
const diceButton = document.getElementById('diceButton');

// Async function to fetch advice from API
async function getAdvice() {
    try {
        // Add loading state
        diceButton.classList.add('loading');
        adviceText.innerHTML = '<span class="loading-text">Loading...</span>';
        
        // Fetch advice from the Advice Slip API
        // Adding timestamp to prevent caching
        const response = await fetch(`https://api.adviceslip.com/advice?timestamp=${Date.now()}`);
        
        // Check if response is ok
        if (!response.ok) {
            throw new Error('Failed to fetch advice');
        }
        
        // Parse JSON data
        const data = await response.json();
        
        // Extract advice and id
        const { id, advice } = data.slip;
        
        // Update the UI with new advice
        adviceNumber.textContent = `ADVICE #${id}`;
        adviceText.textContent = advice;
        
    } catch (error) {
        // Handle errors
        console.error('Error fetching advice:', error);
        adviceText.innerHTML = '<span class="error-text">Oops! Could not load advice. Try again.</span>';
    } finally {
        // Remove loading state
        diceButton.classList.remove('loading');
    }
}

// Event listener for the dice button
diceButton.addEventListener('click', getAdvice);

// Optional: Load initial advice when page loads
// Uncomment the line below if you want advice to load automatically
// getAdvice();