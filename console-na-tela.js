// Este arquivo faz o console.log() aparecer também na página,
// dentro da caixa preta. Assim dá para ver o resultado sem abrir o F12.
// (O console do navegador continua funcionando normalmente.)

(function () {
    const logOriginal = console.log;

    console.log = function () {
        // 1) Continua mostrando no console do navegador
        logOriginal.apply(console, arguments);

        // 2) Mostra também na caixa da página
        const caixa = document.getElementById("console-tela");
        if (!caixa) return;

        const partes = [];
        for (let i = 0; i < arguments.length; i++) {
            const valor = arguments[i];
            if (typeof valor === "string") {
                partes.push(valor);
            } else {
                partes.push(String(valor));
            }
        }

        const linha = document.createElement("p");
        linha.textContent = "> " + partes.join(" ");
        caixa.appendChild(linha);
    };
})();
