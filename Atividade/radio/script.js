function tocar(id) {
    let audios = document.querySelectorAll("audio");
    audios.forEach(audio => {
        audio.pause();
        audio.currentTime = 0;
    });
    document.getElementById(id).play();
}

function pausar(id) {
    document.getElementById(id).pause();
}