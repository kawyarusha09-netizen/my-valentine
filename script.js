// The text you want to type out
const message = "Baby i adore u";
const speed = 100; 
let i = 0;

// MUSIC LOGIC: Try to play on load, fallback to play on first click
window.onload = function() {
    const music = document.getElementById("bg-music");
    
    // Set volume (optional: 0.5 is 50% volume)
    music.volume = 0.5;

    // Try to play immediately
    music.play().catch(function(error) {
        // If autoplay is blocked, wait for the first interaction (click)
        console.log("Autoplay blocked - waiting for click");
        document.body.addEventListener('click', function() {
            music.play();
        }, { once: true }); // {once:true} means it only runs the first time
    });
};

function moveButton() {
    var noBtn = document.getElementById('no-btn');
    var x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
    var y = Math.random() * (window.innerHeight - noBtn.offsetHeight);

    noBtn.style.position = 'fixed';
    noBtn.style.left = x + 'px';
    noBtn.style.top = y + 'px';
}

function typeWriter() {
    if (i < message.length) {
        document.getElementById("typing-text").innerHTML += message.charAt(i);
        i++;
        setTimeout(typeWriter, speed);
    }
}

function acceptLove() {
    document.getElementById('question-section').style.display = 'none';
    document.getElementById('success-section').style.display = 'block';
    
    // Start the typing animation
    typeWriter();
}