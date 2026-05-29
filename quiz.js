function calculateQuiz(){

    let score = 0;

    // PERGUNTA 1

    const q1 =
    document.querySelector('input[name="q1"]:checked');

    // PERGUNTA 2

    const q2 =
    document.querySelector('input[name="q2"]:checked');

    // PERGUNTA 3

    const q3 =
    document.querySelector('input[name="q3"]:checked');

    // VERIFICAÇÃO

    if(!q1 || !q2 || !q3){

        alert("Responda todas as perguntas!");

        return;

    }

    // SOMA

    score += parseInt(q1.value);
    score += parseInt(q2.value);
    score += parseInt(q3.value);

    // RESULTADO

    const result =
    document.getElementById("quizResult");

    let message = "";

    if(score >= 25){

        message = `
        <h2>Excelente!</h2>
        <p>
        Sua rotina demonstra um ótimo equilíbrio entre estudos,
        descanso e saúde mental.
        </p>
        `;

    }

    else if(score >= 15){

        message = `
        <h2>Bom Resultado!</h2>
        <p>
        Você está no caminho certo, mas ainda pode melhorar
        sua organização e bem-estar.
        </p>
        `;

    }

    else{

        message = `
        <h2>Atenção!</h2>
        <p>
        Sua rotina pode estar afetando sua saúde mental.
        Tente organizar melhor seus estudos e descanso.
        </p>
        `;

    }

    // EXIBE

    // LOADING

    result.innerHTML = `

    <div class="loading-box">

        <div class="loader"></div>

        <h2>
            Analisando suas respostas...
        </h2>

    </div>

`;

// ESPERA 5 SEGUNDOS

    setTimeout(() => {

        result.innerHTML = `
        
        <div class="result-box">

            <h1>${score}/30</h1>

            ${message}

        </div>

        `;

    }, 5000);
}