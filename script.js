// 1. Alternância de Tema (Claro / Escuro)
const botaoTema = document.getElementById('botao-tema');

botaoTema.addEventListener('click', function () {
    // Adiciona ou remove a classe 'tema-claro' no <body>
    document.body.classList.toggle('tema-claro');

    // Atualiza o texto do botão conforme o tema ativo
    if (document.body.classList.contains('tema-claro')) {
        botaoTema.textContent = '🌙 Modo Escuro';
    } else {
        botaoTema.textContent = '☀️ Modo Claro';
    }
});

// 2. Saudação dinâmica baseada na hora do computador do visitante
const elementoSaudacao = document.getElementById('saudacao');
const horaAtual = new Date().getHours();

if (horaAtual < 12) {
    elementoSaudacao.textContent = '☀️ Bom dia! Seja bem-vindo(a) ao meu portfólio.';
} else if (horaAtual < 18) {
    elementoSaudacao.textContent = '🌤️ Boa tarde! Seja bem-vindo(a) ao meu portfólio.';
} else {
    elementoSaudacao.textContent = '🌙 Boa noite! Seja bem-vindo(a) ao meu portfólio.';
}

// 3. Atualiza o ano automaticamente no rodapé
const elementoAno = document.getElementById('ano-atual');
elementoAno.textContent = new Date().getFullYear();

