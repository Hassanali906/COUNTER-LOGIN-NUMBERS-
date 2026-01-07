// counter wala 

let count = 0;
const value = document.getElementById('value');

function update(num) {
    if (num === 0) count = 0;
    else count += num;
    
    if (count > 0) value.style.color = "green";
    else if (count < 0) value.style.color = "red";
    else value.style.color = "black";
    
    value.textContent = count;
}


// login Password 

// HTML elements ko select karna
const passwordInput = document.getElementById('password');
const toggleBtn = document.getElementById('toggleBtn');

// Click event listener lagana
toggleBtn.addEventListener('click', function() {
    // Check karna ke current type kya hai
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleBtn.textContent = '🙈'; // Jab password dikhe toh icon badal jaye
    } else {
        passwordInput.type = 'password';
        toggleBtn.textContent = '👁️'; // Jab password hide ho jaye
    }
});


// Even And odd Number 

function analyzeNumber() {
    const numInput = document.getElementById('userInput').value;
    const resultBox = document.getElementById('resultBox');
    const evenOddText = document.getElementById('evenOddResult');
    const primeText = document.getElementById('primeResult');

    // Khali input check karein
    if (numInput === "") {
        alert("Please enter a number first!");
        return;
    }

    const n = parseInt(numInput);
    resultBox.style.display = "block"; // Result box dikhayein

    // 1. Even or Odd Logic
    if (n % 2 === 0) {
        evenOddText.innerHTML = `🔹 Type: <span style="color: blue;">Even</span>`;
    } else {
        evenOddText.innerHTML = `🔹 Type: <span style="color: orange;">Odd</span>`;
    }

    // 2. Prime Number Logic
    let isPrime = true;
    if (n <= 1) {
        isPrime = false;
    } else {
        for (let i = 2; i <= Math.sqrt(n); i++) {
            if (n % i === 0) {
                isPrime = false;
                break;
            }
        }
    }

    if (isPrime) {
        primeText.innerHTML = `🔹 Prime: <span style="color: green;">Yes, it is a Prime number</span>`;
    } else {
        primeText.innerHTML = `🔹 Prime: <span style="color: red;">No, it is not a Prime number</span>`;
    }
}
