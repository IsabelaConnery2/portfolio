// Seleciona o formulário de contato pelo seu ID
const formulario = document.getElementById("form-contato");

// Executa uma função quando o usuário tenta enviar o formulário
formulario.addEventListener("submit", function(event) {

    // Impede que a página seja recarregada ao enviar
    event.preventDefault();

    // Obtém os valores digitados pelo usuário
    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();
    const resultado = document.getElementById("resultado");

    // Verifica se algum campo está vazio
    if (nome === "" || email === "" || mensagem === "") {
        resultado.textContent = "Por favor, preencha todos os campos.";
        return;
    }

    // Expressão usada para verificar o formato básico do e-mail
    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Verifica se o e-mail informado possui um formato válido
    if (!emailValido.test(email)) {
        resultado.textContent = "Por favor, informe um e-mail válido.";
        return;
    }

    // Exibe a confirmação do envio
    resultado.textContent = "Mensagem enviada com sucesso!";

    // Limpa os campos após o envio
    formulario.reset();
});