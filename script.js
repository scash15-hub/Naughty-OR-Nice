function getPoints(answer) {
    if (answer === 'nice') {
        return 1;
    } else if (answer === 'naughty') {
        return 0;
    } else {
        return 0; // blank answers count as No
    }
}

function createConfetti() {
    const colors = ['#00c853', '#b2ff59', '#ffd700', '#00bfff'];
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * window.innerWidth + 'px';
        confetti.style.top = '-10px';
        confetti.style.borderRadius = '50%';
        confetti.style.opacity = '1';
        confetti.style.zIndex = '9999';
        confetti.style.pointerEvents = 'none';
        document.body.appendChild(confetti);
        
        const duration = 2000 + Math.random() * 1000;
        const xDrift = (Math.random() - 0.5) * 200;
        
        setTimeout(() => {
            confetti.animate([
                { transform: 'translateY(0) translateX(0)', opacity: 1 },
                { transform: `translateY(${window.innerHeight}px) translateX(${xDrift}px)`, opacity: 0 }
            ], {
                duration: duration,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            });
            
            setTimeout(() => confetti.remove(), duration);
        }, Math.random() * 100);
    }
}

function shakeButton(btn) {
    for (let i = 0; i < 6; i++) {
        setTimeout(() => {
            btn.style.transform = i % 2 === 0 ? 'translateX(-10px)' : 'translateX(10px)';
        }, i * 50);
    }
    setTimeout(() => {
        btn.style.transform = 'scale(1)';
    }, 300);
}

function getPersonalizedMessage(score) {
    if (score === 7) {
        return "🌟 Perfect! You're a Hanukkah Star! 🌟";
    } else if (score === 6) {
        return "✨ Almost Perfect! You're Shining Bright! ✨";
    } else if (score >= 5) {
        return "💫 Very Nice! Keep Spreading Light! 💫";
    } else if (score === 4) {
        return "🕯️ You're Nice! Light the Menorah! 🕯️";
    } else if (score === 3) {
        return "👀 Room to Grow! Try Again Next Time! 👀";
    } else {
        return "⚠️ Work on Being Nicer! ⚠️";
    }
}

function checkNaughtyOrNice() {
    const q1 = document.getElementById('q1').value;
    const q2 = document.getElementById('q2').value;
    const q3 = document.getElementById('q3').value;
    const q4 = document.getElementById('q4').value;
    const q5 = document.getElementById('q5').value;
    const q6 = document.getElementById('q6').value;
    const q7 = document.getElementById('q7').value;

    const score = getPoints(q1) + getPoints(q2) + getPoints(q3) + getPoints(q4) + getPoints(q5) + getPoints(q6) + getPoints(q7);

    const btn = document.querySelector('.btn-warning');
    const resetBtn = document.querySelector('.btn-secondary');
    const message = getPersonalizedMessage(score);

    if (score > 3.5) {
        btn.textContent = `${message}`;
        btn.style.background = "linear-gradient(90deg, #00c853, #b2ff59)";
        btn.style.color = "#ffffff";
        btn.classList.add('nice-result');
        createConfetti();
    } else {
        btn.textContent = `${message}`;
        btn.style.background = "linear-gradient(90deg, #d50000, #ff8a80)";
        btn.style.color = "#ffffff";
        btn.classList.add('naughty-result');
        shakeButton(btn);
    }

    btn.style.transform = "scale(1.1)";
    setTimeout(() => {
        btn.style.transform = "scale(1)";
    }, 200);
    
    btn.disabled = true;
    resetBtn.style.display = 'block';
}

function resetQuiz() {
    document.getElementById('q1').value = '';
    document.getElementById('q2').value = '';
    document.getElementById('q3').value = '';
    document.getElementById('q4').value = '';
    document.getElementById('q5').value = '';
    document.getElementById('q6').value = '';
    document.getElementById('q7').value = '';
    
    const btn = document.querySelector('.btn-warning');
    const resetBtn = document.querySelector('.btn-secondary');
    
    btn.textContent = '🔍 Check My Hanukkah Status';
    btn.style.background = '';
    btn.style.color = '';
    btn.classList.remove('nice-result', 'naughty-result');
    btn.disabled = false;
    resetBtn.style.display = 'none';
}
