// Atividade 8 - Validação de Cadastro da Loja Virtual
// Regras:
//   Nome: não pode estar vazio
//   E-mail: deve conter @ e .com
//   Idade: maior ou igual a 18
//   Senha: no mínimo 6 caracteres

function validarCadastro(nome, email, idade, senha) {

    // Nome
    if (nome === "") {
        console.log("❌ Nome: não pode estar vazio");
    } else {
        console.log("✅ Nome: OK");
    }

    // E-mail (precisa ter os dois: @ e .com; o ! significa "NÃO tem")
    if (!email.includes("@")) {
        console.log("❌ E-mail: falta o @");
    } else if (!email.includes(".com")) {
        console.log("❌ E-mail: falta o .com");
    } else {
        console.log("✅ E-mail: OK");
    }

    // Idade
    if (idade >= 18) {
        console.log("✅ Idade: OK");
    } else {
        console.log("❌ Idade: precisa ter 18 anos ou mais");
    }

    // Senha
    if (senha.length >= 6) {
        console.log("✅ Senha: OK");
    } else {
        console.log("❌ Senha: precisa ter no mínimo 6 caracteres");
    }

    // Resultado final: só aprova se TUDO estiver certo (&&)
    if (nome !== "" && email.includes("@") && email.includes(".com") && idade >= 18 && senha.length >= 6) {
        console.log("🎉 Cadastro aprovado!");
    } else {
        console.log("⚠️ Corrija os dados acima para finalizar o cadastro.");
    }

    console.log("-----------------------------");
}

// Exemplo de dados (resultado esperado: tudo OK)
let nome = "Maria";
let email = "maria@gmail.com";
let idade = 22;
let senha = "123456";

console.log("TESTE PRINCIPAL");
validarCadastro(nome, email, idade, senha);

// Desafio extra
console.log("DESAFIO 1 - Nome vazio");
validarCadastro("", email, idade, senha);

console.log("DESAFIO 2 - E-mail sem @");
validarCadastro(nome, "mariagmail.com", idade, senha);

console.log("DESAFIO 3 - Idade de 15 anos");
validarCadastro(nome, email, 15, senha);

console.log("DESAFIO 4 - Senha com 4 caracteres");
validarCadastro(nome, email, idade, "1234");
