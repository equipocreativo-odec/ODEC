const questions = [
    {
        question: "¿Cuál es el objetivo principal de la ODEC?",
        options: ["Promover economías populares y ecosistemas culturales", "Desarrollo económico industrial", "Enseñanza de matemáticas", "Venta de productos"],
        correct: 0
    },
    {
        question: "¿Dónde se constituyó la ODEC?",
        options: ["Bogotá", "Luruaco, Atlántico", "Medellín", "Barranquilla"],
        correct: 1
    },
    {
        question: "¿Cuándo se fundó la ODEC?",
        options: ["2020", "24 de mayo de 2021", "2015", "2023"],
        correct: 1
    },
    {
        question: "Nombra un proyecto de la ODEC",
        options: ["Pick-Fest", "Maratón de programación", "Feria de libros", "Concurso de matemáticas"],
        correct: 0
    },
    {
        question: "¿Qué ejes impulsa la ODEC?",
        options: ["Vida cultural, reducción de desigualdades, desarrollo territorial", "Solo deportes", "Comercio internacional", "Agricultura"],
        correct: 0
    }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

function loadQuestion() {
    const q = questions[currentQuestion];
    document.getElementById('question').textContent = q.question;
    const optionsDiv = document.getElementById('options');
    optionsDiv.innerHTML = '';
    q.options.forEach((opt, i) => {
        const div = document.createElement('div');
        div.className = 'option';
        div.textContent = opt;
        div.onclick = () => selectOption(i);
        optionsDiv.appendChild(div);
    });
    document.getElementById('next-btn').style.display = 'none';
    answered = false;
}

function selectOption(selected) {
    if (answered) return;
    const correct = questions[currentQuestion].correct;
    const options = document.querySelectorAll('.option');
    options.forEach((opt, i) => {
        if (i === correct) opt.classList.add('correct');
        else if (i === selected && selected !== correct) opt.classList.add('incorrect');
        opt.style.pointerEvents = 'none';
    });
    answered = true;
    if (selected === correct) score++;
    document.getElementById('score').textContent = `Puntuación: ${score}`;
    document.getElementById('next-btn').style.display = 'block';
}

function nextQuestion() {
    currentQuestion++;
    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        document.getElementById('question').textContent = '¡Juego terminado!';
        document.getElementById('options').innerHTML = '';
        document.getElementById('next-btn').style.display = 'none';
        document.getElementById('result').style.display = 'block';
        document.getElementById('result').textContent = `¡Felicidades! Tu puntuación final es ${score}/${questions.length}. ¡Conoce más sobre ODEC en su sitio web!`;
    }
}

loadQuestion();
