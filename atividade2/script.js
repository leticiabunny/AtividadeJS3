// Atividade 2 - if/else com duas opções

// a- "Pergunta" a idade (guardada numa variável)
let idade = 20;

console.log("Qual é a sua idade?", idade);

// b- SE idade >= 16 → "Pode votar"
if (idade >= 16) {
    // Cada bloco pode ter várias linhas!
    console.log("Pode votar ✅");
    console.log("Não esqueça de levar o título de eleitor.");
}
// c- SENÃO → "Não pode votar"
else {
    console.log("Não pode votar ❌");
    console.log("Faltam", 16 - idade, "ano(s) para poder votar.");
}
