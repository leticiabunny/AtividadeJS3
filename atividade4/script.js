// Atividade 4 - Desconto
// Regra usada (a mesma da Atividade 5):
//   até R$ 50       → 0%
//   até R$ 100      → 5%
//   até R$ 200      → 10%
//   acima de R$ 200 → 15%

// A função guarda o if/else para não precisar repetir o mesmo código 4 vezes
function calcularDesconto(valorCompra) {
    let percentual;

    if (valorCompra <= 50) {
        percentual = 0;
    } else if (valorCompra <= 100) {
        percentual = 5;
    } else if (valorCompra <= 200) {
        percentual = 10;
    } else {
        percentual = 15;
    }

    let desconto = valorCompra * percentual / 100;
    console.log("Compra de R$", valorCompra, "→ desconto de", percentual + "%", "= R$", desconto.toFixed(2));
}

calcularDesconto(30);   // 0%  → R$ 0.00
calcularDesconto(75);   // 5%  → R$ 3.75
calcularDesconto(120);  // 10% → R$ 12.00
calcularDesconto(45);   // 0%  → R$ 0.00
