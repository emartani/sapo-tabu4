// Define a flag no escopo global para garantir inicialização única
let isGameInitialized = false;

function initGame() {
    // Verifica se o jogo já foi inicializado. Se sim, sai.
    if (isGameInitialized) {
        console.warn("Tentativa de inicialização duplicada ignorada.");
        return;
    }
    isGameInitialized = true;
    
    // --- Início do Código Principal ---

    const sapo = document.getElementById('sapo');
    const numberLine = document.getElementById('number-line');
    const perguntaEl = document.getElementById('pergunta');
    const pularBtn = document.getElementById('pular-btn');
    const proximaBtn = document.getElementById('proxima-btn');
    const feedbackEl = document.getElementById('feedback');

    // Se qualquer um dos elementos não existir, algo está errado no HTML, então paramos.
    if (!sapo || !numberLine || !pularBtn) {
        console.error("Elementos HTML essenciais não encontrados. Verifique IDs.");
        return;
    }

    const tabuada = [4, 8, 12, 16, 20, 24, 28, 32, 36, 40];
    let pulosTotais;
    let pulosRestantes;
    let posicaoAtual = 0;

    const MARK_WIDTH = 39; 
    
    // 1. Gera a reta numérica de 0 a 40
    function createNumberLine() {
        numberLine.innerHTML = '';
        
        for (let i = 0; i <= 40; i++) {
            const mark = document.createElement('div');
            mark.classList.add('mark');
            
            const isMultipleOf4 = (i % 4 === 0);
            if (isMultipleOf4) {
                mark.setAttribute('data-multiple', 'true');
            }

            mark.innerHTML = `<div class="mark-line"></div><div class="mark-number">${i}</div>`;
            numberLine.appendChild(mark);
        }
    }

    // 2. Inicia um novo desafio
    function startNewRound() {
        const fatorIndex = Math.floor(Math.random() * tabuada.length); 
        pulosTotais = fatorIndex + 1;
        
        pulosRestantes = pulosTotais;
        posicaoAtual = 0;
        feedbackEl.textContent = '';
        proximaBtn.style.display = 'none';
        
        pularBtn.disabled = false;
        pularBtn.textContent = `PULAR! (${pulosRestantes} Restantes)`;

        perguntaEl.innerHTML = `Ajude o sapo a dar **${pulosTotais}** pulos de 4! Onde ele vai parar? (${4} x ${pulosTotais} = ?)`;

        moveSapo(0);
    }

    // 3. Move o sapo para a posição na reta (em unidades da tabuada)
    function moveSapo(novaPosicao) {
        const leftPosition = 10 + ((novaPosicao * MARK_WIDTH) / 2); 
        sapo.style.left = `${leftPosition}px`;
        posicaoAtual = novaPosicao;
    }

    // 5. Verifica se o sapo terminou no lugar certo
    function checkFinalAnswer() {
        const resultadoCorreto = 4 * pulosTotais;

        if (posicaoAtual === resultadoCorreto) {
            feedbackEl.textContent = `🥳 Parabéns! ${4} x ${pulosTotais} = ${resultadoCorreto}. O sapo chegou ao destino!`;
            feedbackEl.style.color = 'green';
        } else {
            feedbackEl.textContent = `Ops! Houve um erro. O resultado correto é ${resultadoCorreto}.`;
            feedbackEl.style.color = 'red';
        }

        proximaBtn.style.display = 'block';
    }

    // 4. Lógica de Pulo
    function handlePularClick() {
        if (pulosRestantes > 0) {
            
            sapo.classList.add('jumping');

            setTimeout(() => {
                posicaoAtual += 4; // O SALTO CORRETO: +4
                moveSapo(posicaoAtual);
                pulosRestantes--;
                pularBtn.textContent = `PULAR! (${pulosRestantes} Restantes)`;

                sapo.classList.remove('jumping');

                if (pulosRestantes === 0) {
                    pularBtn.disabled = true;
                    checkFinalAnswer();
                }

            }, 250); 
        }
    }


    // --- Configuração dos Listeners e Início do Jogo ---
    
    // Anexa o listener do botão PULAR!
    pularBtn.addEventListener('click', handlePularClick);

    // Próximo desafio
    proximaBtn.addEventListener('click', startNewRound);

    // Inicia o jogo
    createNumberLine();
    startNewRound();
}

// Executa a função de inicialização quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', initGame);