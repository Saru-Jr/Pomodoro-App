const startBtn = document.querySelector('.btn-start'); 
const session = document.querySelector('.minutes'); 
const secondDiv = document.querySelector('.seconds');
const minuteDiv = document.querySelector('.minutes');
let myInterval; 
let state = true;
let totalSeconds; // Déclarée ici pour être accessible partout

const bells = new Audio('bells.mp3'); // Remplace le chemin si besoin

const updateSeconds = () => {
  totalSeconds--;

  let minutesLeft = Math.floor(totalSeconds / 60);
  let secondsLeft = totalSeconds % 60;

  minuteDiv.textContent = `${minutesLeft}`;
  secondDiv.textContent = secondsLeft < 10 ? '0' + secondsLeft : secondsLeft;

  if (minutesLeft === 0 && secondsLeft === 0) {
    bells.play();
    clearInterval(myInterval);
    state = true; // Permet de relancer une session
  }
};

const appTimer = () => {
  if (state) {
    state = false;
    totalSeconds = Number.parseInt(session.textContent) * 60;
    updateSeconds(); // Affiche la première valeur immédiatement
    myInterval = setInterval(updateSeconds, 1000);
  } else {
    alert('Session has already started.');
  }
};

startBtn.addEventListener('click', appTimer);