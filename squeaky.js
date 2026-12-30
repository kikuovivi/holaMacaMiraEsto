let mimg = document.getElementById("mimg");

function playSqueakySound() {
    let squeakyAudio = new Audio("ok/cute-squeaky-toy-noise.mp3");
    squeakyAudio.play();
}

mimg.addEventListener("click", playSqueakySound);
