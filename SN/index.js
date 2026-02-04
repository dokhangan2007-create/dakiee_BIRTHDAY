// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    createBalloons();
    setupModalHandler();
});

// Create floating balloons
function createBalloons() {
    const balloonsContainer = document.getElementById('balloons');
    const balloonCount = 10;

    for (let i = 0; i < balloonCount; i++) {
        const balloon = document.createElement('div');
        balloon.className = 'balloon'; 
        balloonsContainer.appendChild(balloon);
    }
}

// Modal form submission handler
function setupModalHandler() {
    const form = document.getElementById('birthdayForm');
    const errorMessage = document.getElementById('errorMessage');
    const question1 = document.getElementById('question1');
    const question2 = document.getElementById('question2');
    const mainContent = document.getElementById('mainContent');
    const modalOverlay = document.getElementById('modalOverlay');

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        // Get values and normalize
        const answer1 = question1.value.trim().toLowerCase();
        const answer2 = question2.value.trim().toLowerCase();

        // Correct answers
        const correctAnswer1 = '3';
        const correctAnswer2 = 'không';

        // Check if answers are correct
        if (answer1 === correctAnswer1 && answer2 === correctAnswer2) {
            // Correct! Show main content
            errorMessage.style.display = 'none';
            modalOverlay.style.display = 'none';
            mainContent.style.display = 'flex';
        } else {
            // Wrong! Show error
            errorMessage.style.display = 'block';
            question1.value = '';
            question2.value = '';
            question1.focus();
        }
    });

    // Allow enter key to submit
    question2.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            form.dispatchEvent(new Event('submit'));
        }
    });
}

console.log('🎉 Trang web sinh nhật!');
