const cardapio = document.getElementById("cardapio");
cardapio.addEventListener("submit", function (event) {
    event.preventDefault();

    const pedido = document.getElementById("pedidos").value
})

const formulario = document.getElementById("formulario");

if (formulario) {
    formulario.addEventListener("submit", function (event) {

        event.preventDefault();
        const nome = document.getElementById("nome").value;
        const email = document.getElementById("email").value;
        const telefone = document.getElementById("tel").value;
        const cpf = document.getElementById("cfp").value;
        const senha = document.getElementById("senha").value;
        const nascimento = document.getElementById("nasc").value;
        const cidade = document.getElementById("city").value;
        const estadocivil = document.getElementById("state").value;
        const corpreferida = document.getElementById("color").value;
        const nomemae = document.getElementById("nome-mae").value;
        const nomepai = document.getElementById("nome-pai").value;
        const sexo = document.getElementById("sexo").value;
        const numeropreferido = document.getElementById("numero").value;
        const escolaridade = document.getElementById("escolaridade").value;
        const hamburguer = document.getElementById("hamburguer").value;
        const cep = document.getElementById("cep").value;
        const profissao = document.getElementById("profissao").value;
        const etnia = document.getElementById("etnia").value;
        const pais = document.getElementById("pais").value;

        if (nome === "" || email === "" || telefone === "" || cpf === "" || senha === "" || nascimento === "" || cidade === "" || estadocivil === "" || nomemae === "" || sexo === "" || escolaridade === "" || hamburguer === "" || cep === "" || profissao === "" || etnia === "" || pais === "") {
            alert("Faltou preencher campo!");
        }
        else if (!email.includes("@")) {
            alert("Digite um endereço e-mail válido")
        }
        else {
            alert("Cadastro realizado com sucesso!")
        }

    })
};