// Seleciona o formulário
const form = document.getElementById("cadastroForm");

// Evento de envio
form.addEventListener("submit", function (e) {
    e.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const telefone = document.getElementById("telefone").value.trim();

    // Validação simples
    if (!nome || !email || !telefone) {
        alert("Por favor, preencha todos os campos antes de enviar.");
        return;
    }

    // E-mail válido
    if (!email.includes("@") || !email.includes(".")) {
        alert("Por favor, insira um e-mail válido.");
        return;
    }

    // Feedback profissional
    alert("Cadastro enviado com sucesso!");

    form.reset();
});
