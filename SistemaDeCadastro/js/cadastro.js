function adicionarMensagemValidacao(campo, mensagem) {
    campo.addEventListener("invalid", function() {
        this.setCustomValidity(mensagem);
    });

    campo.addEventListener("input", function() {
        this.setCustomValidity("");
    });
}

const nome = document.getElementById("nome");
const sobrenome = document.getElementById("sobrenome");
const email = document.getElementById("email");
const senha = document.getElementById("senha");
const senhaConfirma = document.getElementById("senhaConfirma");

adicionarMensagemValidacao(nome, "Digite seu nome");
adicionarMensagemValidacao(sobrenome, "Digite seu sobrenome");
adicionarMensagemValidacao(email, "Digite seu email");
adicionarMensagemValidacao(senha, "Digite sua senha");
adicionarMensagemValidacao(senhaConfirma, "Confirme sua senha");

const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(e) {
    e.preventDefault();

      let mensagemErro = "";

  if (!senha.value || !confirmaSenha.value) {
    mensagemErro = "Preencha os dois campos de senha";
  }

  else if (senha.value !== confirmaSenha.value) {
    mensagemErro = "As senhas não coincidem";
  }

  if (mensagemErro) {
    erroSenha.textContent = mensagemErro;
  } else {
    erroSenha.textContent = "";
    // ✅ Aqui pode enviar ou continuar
    console.log("Formulário válido!");
    // formulario.submit(); // Descomente se quiser realmente enviar
  }
});

// Limpa erro ao digitar
senha.addEventListener("input", () => erroSenha.textContent = "");
confirmaSenha.addEventListener("input", () => erroSenha.textContent = "");