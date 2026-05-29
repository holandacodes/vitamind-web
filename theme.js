const body = document.body;

const themeButton = document.getElementById("toggleTheme");

themeButton.addEventListener("click", () => {

    body.classList.toggle("dark");

    if(body.classList.contains("dark")){

        themeButton.innerHTML = "☀️";

    } else {

        themeButton.innerHTML = "🌙";

    }

});
// HUMOR DO DIA

    function showMood(mood){

        const result =
        document.getElementById("moodResult");

        let message = "";

        if(mood === "feliz"){

            message = `
            <h2>😊 Isso é incrível!</h2>

            <p>
            Continue mantendo esse equilíbrio e aproveite
            sua energia positiva nos estudos.
            </p>
            `;

        }

        else if(mood === "neutro"){

            message = `
            <h2>😐 Tudo bem ter dias comuns.</h2>

            <p>
            Pequenos passos ainda são progresso.
            Continue seguindo sua rotina.
            </p>
            `;

        }

        else if(mood === "cansado"){

            message = `
            <h2>😴 Seu corpo precisa descansar.</h2>

            <p>
            Tente dormir melhor e faça pausas durante os estudos.
            </p>
            `;

        }

        else if(mood === "ansioso"){

            message = `
            <h2>😰 Respire fundo.</h2>

            <p>
            Você não precisa resolver tudo hoje.
            Faça uma coisa de cada vez.
            </p>
            `;

        }

        result.innerHTML = message;

}
// FRASES MOTIVACIONAIS

const quotes = [

    "Todo progresso começa quando você decide tentar.",

    "Pequenos passos ainda são progresso.",

    "Sua saúde mental importa.",

    "Descansar também faz parte da produtividade.",

    "Você não precisa ser perfeito para evoluir.",

    "A disciplina vence a motivação.",

    "Respire. Um passo de cada vez.",

    "Seu futuro agradece pelo esforço de hoje."

];

let currentQuote = 0;

function changeQuote(){

    const quoteBox =
    document.getElementById("quoteBox");

    if(!quoteBox) return;

    quoteBox.style.opacity = 0;

    setTimeout(() => {

        currentQuote++;

        if(currentQuote >= quotes.length){

            currentQuote = 0;

        }

        quoteBox.innerHTML =
        `"${quotes[currentQuote]}"`;

        quoteBox.style.opacity = 1;

    },500);

}

// TROCA A CADA 5 SEGUNDOS

setInterval(changeQuote,5000);
// DESAFIO DO DIA

const challenges =
document.querySelectorAll(".challenge");

const challengeFill =
document.getElementById("challengeFill");

// CARREGAR DADOS

window.addEventListener("load", () => {

    challenges.forEach((challenge,index) => {

        const saved =
        localStorage.getItem(`challenge-${index}`);

        if(saved === "true"){

            challenge.checked = true;

        }

    });

    updateChallenges();

});

// EVENTOS

challenges.forEach((challenge,index) => {

    challenge.addEventListener("change", () => {

        localStorage.setItem(
            `challenge-${index}`,
            challenge.checked
        );

        updateChallenges();

    });

});

// UPDATE

function updateChallenges(){

    let completed = 0;

    challenges.forEach(challenge => {

        if(challenge.checked){

            completed++;

        }

    });

    const percent =
    (completed / challenges.length) * 100;

    challengeFill.style.width =
    percent + "%";

    challengeFill.innerHTML =
    Math.floor(percent) + "%";

}
// STREAK

const streakCount =
document.getElementById("streakCount");

const streakBtn =
document.getElementById("streakBtn");

// VALOR INICIAL

let streak =
localStorage.getItem("streak") || 0;

// MOSTRAR NA TELA

if(streakCount){

    streakCount.innerHTML =
    `${streak} dias`;

}

// BOTÃO

if(streakBtn){

    streakBtn.addEventListener("click", () => {

        streak++;

        // SALVAR

        localStorage.setItem(
            "streak",
            streak
        );

        // MOSTRAR

        streakCount.innerHTML =
        `${streak} dias`;

    });

}
