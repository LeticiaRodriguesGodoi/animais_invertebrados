document.addEventListener('DOMContentLoaded', () => {
    const startButton = document.getElementById('startButton');
    const gameArea = document.getElementById('gameArea');
    const animalImage = document.getElementById('animalImage');
    const animalInput = document.getElementById('animalInput');
    const submitButton = document.getElementById('submitButton');
    const feedbackMessage = document.getElementById('feedbackMessage');
    const resultsArea = document.getElementById('resultsArea');
    const correctCountSpan = document.getElementById('correctCount');
    const errorCountSpan = document.getElementById('errorCount');
    const timeTakenSpan = document.getElementById('timeTaken');
    const restartButton = document.getElementById('restartButton');

    let animals = [
        { name: "CACHORRO", image: "https://via.placeholder.com/300x200?text=CACHORRO" },
        { name: "GATO", image: "https://via.placeholder.com/300x200?text=GATO" },
        { name: "LEAO", image: "https://via.placeholder.com/300x200?text=LEAO" },
        { name: "ELEFANTE", image: "https://via.placeholder.com/300x200?text=ELEFANTE" },
        { name: "MACACO", image: "https://via.placeholder.com/300x200?text=MACACO" },
        { name: "VACA", image: "https://via.placeholder.com/300x200?text=VACA" },
        { name: "PATO", image: "https://via.placeholder.com/300x200?text=PATO" },
        { name: "COBRA", image: "https://via.placeholder.com/300x200?text=COBRA" },
        { name: "PEIXE", image: "https://via.placeholder.com/300x200?text=PEIXE" },
        { name: "GALINHA", image: "https://via.placeholder.com/300x200?text=GALINHA" }
    ];

    let currentAnimalIndex = 0;
    let correctAnswers = 0;
    let errorAnswers = 0;
    let startTime;
    let shuffledAnimals = [];

    // Função para embaralhar os animais
    function shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    }

    function startGame() {
        startButton.style.display = 'none';
        resultsArea.style.display = 'none';
        gameArea.style.display = 'block';

        correctAnswers = 0;
        errorAnswers = 0;
        currentAnimalIndex = 0;
        feedbackMessage.textContent = '';
        animalInput.value = '';
        animalInput.focus();

        shuffleArray(animals);
        shuffledAnimals = [...animals]; // Copia o array embaralhado

        startTime = new Date().getTime();
        loadNextAnimal();
    }

    function loadNextAnimal() {
        if (currentAnimalIndex < shuffledAnimals.length) {
            animalImage.src = shuffledAnimals[currentAnimalIndex].image;
            animalInput.value = '';
            animalInput.focus();
        } else {
            endGame();
        }
    }

    function checkAnswer() {
        const userAnswer = animalInput.value.trim().toUpperCase();
        const correctAnswer = shuffledAnimals[currentAnimalIndex].name.toUpperCase();

        if (userAnswer === correctAnswer) {
            feedbackMessage.textContent = 'CORRETO!';
            feedbackMessage.style.color = '#4CAF50'; // VERDE
            correctAnswers++;
        } else {
            feedbackMessage.textContent = 'TENTE NOVAMENTE! O CERTO É: ' + correctAnswer;
            feedbackMessage.style.color = '#ff6347'; // LARANJA AVERMELHADO
            errorAnswers++;
        }

        currentAnimalIndex++;
        setTimeout(() => {
            feedbackMessage.textContent = '';
            loadNextAnimal();
        }, 1500); // Mostra o feedback por 1.5 segundos
    }

    function endGame() {
        const endTime = new Date().getTime();
        const timeTaken = Math.floor((endTime - startTime) / 1000); // Tempo em segundos

        gameArea.style.display = 'none';
        resultsArea.style.display = 'block';

        correctCountSpan.textContent = correctAnswers;
        errorCountSpan.textContent = errorAnswers;
        timeTakenSpan.textContent = timeTaken;
    }

    startButton.addEventListener('click', startGame);
    submitButton.addEventListener('click', checkAnswer);
    animalInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            checkAnswer();
        }
    });
    restartButton.addEventListener('click', startGame);
});