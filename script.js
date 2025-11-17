function caesarShift(str, amount) {
    if (amount < 0) {
        return caesarShift(str, amount + 26);
    }

    let output = '';

    for (let i = 0; i < str.length; i++) {
        let c = str[i];
        if (c.match(/[a-z]/i)) {
            let code = str.charCodeAt(i);
            if (code >= 65 && code <= 90) {
                c = String.fromCharCode(((code - 65 + amount) % 26) + 65);
            } else if (code >= 97 && code <= 122) {
                c = String.fromCharCode(((code - 97 + amount) % 26) + 97);
            }
        }
        output += c;
    }

    return output;
}

document.addEventListener("DOMContentLoaded", function() {
    const wordForm = document.getElementById('wordForm');
    const guessForm = document.getElementById('guessForm');
    const cipherSection = document.getElementById('cipherSection');
    const result = document.getElementById('result');
    const originalWordElement = document.getElementById('originalWord');
    const shiftedWordElement = document.getElementById('shiftedWord');
    const resultMessage = document.getElementById('resultMessage');

    let shiftValue;

    wordForm.addEventListener('submit', function(event) {
        event.preventDefault();
        const word = document.getElementById('word').value;
        shiftValue = Math.floor(Math.random() * 26) + 1;
        const shiftedWord = caesarShift(word, shiftValue);
        originalWordElement.textContent = word;
        shiftedWordElement.textContent = shiftedWord;
        wordForm.style.display = 'none';
        cipherSection.style.display = 'block';
        result.style.display = 'none'; // Hide the result section initially
        console.log(`Original Word: ${word}`);
        console.log(`Shifted Word: ${shiftedWord}`);
        console.log(`Shift Value: ${shiftValue}`);
    });

    guessForm.addEventListener('submit', function(event) {
        event.preventDefault();
        const guess = parseInt(document.getElementById('guess').value);
        let feedbackMessage = '';

        if (guess === shiftValue) {
            feedbackMessage = 'Congratulations! You guessed the correct shift value.';
            cipherSection.style.display = 'none';
        } else {
            const difference = Math.abs(guess - shiftValue);
            if (difference < 5) {
                feedbackMessage = 'You are close! ';
            }
            if (guess < shiftValue) {
                feedbackMessage += 'The shift value is greater than your guess.';
            } else {
                feedbackMessage += 'The shift value is less than your guess.';
            }
        }

        resultMessage.textContent = feedbackMessage;
        result.style.display = 'block'; // Ensure result section is visible for feedback
        console.log(`User Guess: ${guess}`);
    });
});
