// Atividade 6 - Sistema de Desconto em Viagens
// Os percentuais não vieram no enunciado, então usei:
//   R$ 3.000 ou mais    → 20%
//   R$ 1.500 ou mais    → 10%  (igual ao exemplo de R$ 2.000)
//   abaixo de R$ 1.500  → 5%
// Para mudar, é só trocar os números dentro do if/else.

function calcularViagem(valorPacote) {
    let percentual;

    if (valorPacote >= 3000) {
        percentual = 20;
    } else if (valorPacote >= 1500) {
        percentual = 10;
    } else {
        percentual = 5;
    }

    let valorDesconto = valorPacote * percentual / 100;
    let totalPagar = valorPacote - valorDesconto;

    console.log("Valor da viagem: R$", valorPacote);
    console.log("Desconto:", percentual + "%");
    console.log("Valor do desconto: R$", valorDesconto);
    console.log("Total a pagar: R$", totalPagar);
    console.log("-----------------------------");
}

// Exemplo do enunciado
calcularViagem(2000);   // 10% → desconto R$ 200 → total R$ 1800

// Desafio
calcularViagem(1000);   // 5%  → desconto R$ 50  → total R$ 950
calcularViagem(2500);   // 10% → desconto R$ 250 → total R$ 2250
calcularViagem(4000);   // 20% → desconto R$ 800 → total R$ 3200
