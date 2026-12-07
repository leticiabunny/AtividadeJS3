// Atividade 7 - Validação Completa
// 1- Nome: mínimo 3 caracteres
// 2- Email: precisa ter .com
// 3- Idade: maior que 0

function validar(nome, email, idade) {
    console.log("Validando:", nome, "|", email, "|", idade);

    // 1- Nome
    if (nome.length >= 3) {
        console.log("✅ Nome válido");
    } else {
        console.log("❌ Nome inválido: precisa ter no mínimo 3 caracteres");
    }

    // 2- Email
    if (email.includes(".com")) {
        console.log("✅ Email válido");
    } else {
        console.log("❌ Email inválido: precisa ter .com");
    }

    // 3- Idade
    if (idade > 0) {
        console.log("✅ Idade válida");
    } else {
        console.log("❌ Idade inválida: precisa ser maior que 0");
    }

    console.log("-----------------------------");
}

// Teste com dados corretos
validar("Leticia", "leticia@gmail.com", 20);

// Teste com dados errados
validar("Lu", "lu@gmail", 0);
