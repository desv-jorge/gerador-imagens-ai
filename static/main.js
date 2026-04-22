document.addEventListener('DOMContentLoaded', () => {
    // 1. Variável local "COMPLETAR" (aqui chamada de termo)
    let completar = "";
    
    // 2. Variável local "exibir" (booleano)
    let exibir = false;

    // Elementos da UI (Widgets mapeados para o DOM)
    const inputPalavra = document.getElementById('input_palavra');
    const btnGerar = document.getElementById('btn_gerar_imagem');
    const caixaAguardando = document.getElementById('caixa_aguardando');
    const imagemGerada = document.getElementById('imagem_gerada');
    const spinner = document.getElementById('loading_spinner');

    // Função que aplica a Visibilidade Condicional (Regra 5 e 7)
    function atualizarVisibilidade() {
        if (exibir === true) {
            // Apaga a caixa vazia e exibe a imagem
            caixaAguardando.classList.remove('visible');
            caixaAguardando.classList.add('hidden');
            
            imagemGerada.classList.remove('hidden');
            imagemGerada.classList.add('visible');
        } else {
            // Volta ao estado inicial
            caixaAguardando.classList.remove('hidden');
            caixaAguardando.classList.add('visible');
            
            imagemGerada.classList.remove('visible');
            imagemGerada.classList.add('hidden');
        }
    }

    // Ação principal de Geração de Imagem
    btnGerar.addEventListener('click', () => {
        const palavraDigitada = inputPalavra.value.trim();

        if (!palavraDigitada) {
            alert('Por favor, digite uma palavra ou descritivo!');
            return;
        }

        // Armazena a palavra na variável e ativa o estado
        completar = palavraDigitada;
        exibir = true;

        // Atualiza a visibilidade da Caixa sobre a Imagem
        atualizarVisibilidade();
        spinner.classList.remove('hidden');

        // Cria a URL mesclando o endereço da IA com a palavra inserida (Etapa 4)
        // Adicionando um seed aleatório para burlar o cache do navegador sempre
        const randomSeed = Math.floor(Math.random() * 1000000);
        const urlGerada = `https://image.pollinations.ai/prompt/${encodeURIComponent(completar)}?width=800&height=800&nologo=true&seed=${randomSeed}`;

        // Ativação e requisição da imagem nativamente apenas setando o SRC
        imagemGerada.src = urlGerada;
    });

    // Evento para esconder o spinner apenas quando a imagem terminar de carregar fisicamente
    imagemGerada.addEventListener('load', () => {
        spinner.classList.add('hidden');
    });

    // Evento para tratar falha no carregamento (quando a imagem dá erro)
    imagemGerada.addEventListener('error', () => {
        spinner.classList.add('hidden');
        alert("Ops! Houve uma falha ao gerar/carregar a imagem. Tente novamente.");
    });

    // Permite "Enter" para enviar
    inputPalavra.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            btnGerar.click();
        }
    });
});
