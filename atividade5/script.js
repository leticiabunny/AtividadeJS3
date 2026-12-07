// Atividade 5 - Desconto Completo
//   até R$ 50,00               → 0%
//   de R$ 50,00 a R$ 100,00    → 5%
//   de R$ 100,00 a R$ 200,00   → 10%
//   acima de R$ 200,00         → 15%

function descontoCompleto(valorCompra) {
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

    let valorDesconto = valorCompra * percentual / 100;
    let valorFinal = valorCompra - valorDesconto;

    console.log("1. Valor da compra: R$", valorCompra.toFixed(2));
    console.log("2. Percentual de desconto:", percentual + "%");
    console.log("3. Valor do desconto: R$", valorDesconto.toFixed(2));
    console.log("4. Valor final a pagar: R$", valorFinal.toFixed(2));
    console.log("-----------------------------");
}

// Testando os mesmos valores da Atividade 4 e mais um acima de R$ 200
descontoCompleto(30);
descontoCompleto(75);
descontoCompleto(120);
descontoCompleto(45);
descontoCompleto(250);
