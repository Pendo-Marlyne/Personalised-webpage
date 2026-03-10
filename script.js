
function calculateAgeInMonths(age) {
    return age * 12;
}

function displayQuotes() {
    const quotesDiv = document.getElementById('quotes');
    quotesDiv.innerHTML = ''; // Clear previous quotes
    const quotes = [
        "Success is not final, failure is not fatal: It is the courage to continue that counts. - Winston Churchill",
        "Don't watch the clock; do what it does. Keep going. - Sam Levenson",
        "You are never too old to set another goal or to dream a new dream. - C.S. Lewis",
        "No human is limited. - Eliud Kipchoge",
        "It's the little things citizens do. That's what will make the difference. My little thing is planting trees. - Wangari Maathai", 
        "Unity is strength, division is weakness. - Kenyan Proverb",
        "Haraka haraka haina baraka. - Kenyan Swahili Proverb"
    ];
    //Show quotes
    for (let i = 0; i < 5; i++) {
        const randomIndex = Math.floor(Math.random() * quotes.length);
        const p = document.createElement('p');
        p.textContent = quotes[randomIndex];
        p.classList.add('quote');
        quotesDiv.appendChild(p);
    }
}

function loadUserData() {
    const name = localStorage.getItem('name');
    const age = localStorage.getItem('age');
    
    if (name && age) {
    
        document.getElementById('greeting').textContent = `Hello, ${name}!`;
        

        const months = calculateAgeInMonths(parseInt(age));
        document.getElementById('ageInMonths').textContent = `You are approximately ${months} months old.`;
        
        const adultDiv = document.getElementById('adultContent');
        adultDiv.classList.remove('text-green-600', 'text-red-600'); 
        if (parseInt(age) >= 18) {
            adultDiv.textContent = 'You can access adult content.';
            adultDiv.classList.add('text-green-600');
        } else {
            adultDiv.textContent = 'You are too young for adult content.';
            adultDiv.classList.add('text-red-600');
        }
        
        // Display quotes
        displayQuotes();
    }
}

// Handle form submission
document.getElementById('userForm').addEventListener('submit', function(event) {
    event.preventDefault();
    
    const name = document.getElementById('name').value;
    const age = document.getElementById('age').value;
    
    // Store in localStorage
    localStorage.setItem('name', name);
    localStorage.setItem('age', age);
    
    // Load and display data
    loadUserData();
    
    // Clear form
    document.getElementById('name').value = '';
    document.getElementById('age').value = '';
});

// Load data on page load
window.addEventListener('load', loadUserData);