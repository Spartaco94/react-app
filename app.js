const formRegistro = document.getElementById('registro-form');
const formProfilo = document.getElementById('profilo-form');
const startTimerButton = document.getElementById('start-timer');
const timerDisplay = document.getElementById('timer-display');
let timerInterval;

formRegistro.addEventListener('submit', (event) => {
    event.preventDefault();
    const esercizio = document.getElementById('esercizio').value;
    const serie = document.getElementById('serie').value;
    const ripetizioni = document.getElementById('ripetizioni').value;
    const peso = document.getElementById('peso').value;

    const allenamento = { esercizio, serie, ripetizioni, peso };
    addAllenamento(allenamento);
});

formProfilo.addEventListener('submit', (event) => {
    event.preventDefault();
    const nome = document.getElementById('nome').value;
    localStorage.setItem('nome', nome);
    alert('Impostazioni salvate!');
});

startTimerButton.addEventListener('click', startTimer);

function addAllenamento(allenamento) {
    let allenamenti = JSON.parse(localStorage.getItem('allenamenti')) || [];
    allenamenti.push(allenamento);
    localStorage.setItem('allenamenti', JSON.stringify(allenamenti));
}

function startTimer() {
    let time = 60; // 60 secondi
    timerDisplay.innerText = time;
    timerInterval = setInterval(() => {
        time--;
        timerDisplay.innerText = time;
        if (time <= 0) {
            clearInterval(timerInterval);
            alert('Tempo scaduto!');
        }
    }, 1000);
}

function loadAllenamenti() {
    const allenamenti = JSON.parse(localStorage.getItem('allenamenti')) || [];
    const listaEsercizi = document.getElementById('lista-esercizi');
    listaEsercizi.innerHTML = '';
    allenamenti.forEach((allenamento) => {
        const li = document.createElement('li');
        li.innerText = `${allenamento.esercizio}: ${allenamento.serie} serie, ${allenamento.ripetizioni} ripetizioni, ${allenamento.peso}kg`;
        listaEsercizi.appendChild(li);
    });
}

document.addEventListener('DOMContentLoaded', loadAllenamenti);

const darkModeToggle = document.createElement('button');
darkModeToggle.innerText = 'Attiva/Disattiva Modalità Scura';
document.body.insertBefore(darkModeToggle, document.body.firstChild);
darkModeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
});