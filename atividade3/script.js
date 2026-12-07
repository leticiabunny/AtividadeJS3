// Atividade 3 - else if (classificar a nota)

let nota = 8.5;

console.log("Nota:", nota);

if (nota >= 9) {
    console.log("Excelente");
} else if (nota >= 7) {
    console.log("Bom");
} else if (nota >= 5) {
    console.log("Regular");
} else {
    console.log("Insuficiente");
}

// O JavaScript testa de cima para baixo e para no PRIMEIRO que for verdadeiro.
// Nota 8.5: não é >= 9, mas é >= 7 → "Bom"
