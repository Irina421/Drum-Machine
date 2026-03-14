let bttns = document.querySelectorAll(".drum-pad");

function playSound(bttn) {
  const audio = bttn.querySelector('audio');
  
  audio.currentTime = 0;
  audio.play();

  const display = document.getElementById('display');
  display.innerText = bttn.id; 
}

bttns.forEach(bttn => {
  bttn.addEventListener('click', () => playSound(bttn));
});

window.addEventListener('keydown', (e) => {
  const key = e.key.toUpperCase(); 
  const audio = document.getElementById(key);

  if (audio) {
    const parentButton = audio.parentElement;
    playSound(parentButton);
  }
});