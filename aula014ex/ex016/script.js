function contar() {
    const inicio = Number(document.getElementById("txtinicio").value);
    const fim = Number(document.getElementById("txtfim").value);
    const passo = Number(document.getElementById("txtpasso").value);
    let res = document.getElementById("res");

    if (inicio == 0 || fim == 0 || passo == 0) {
        alert("[ERRO] Faltam dados!!");
    } else {
        res.innerHTML = "Contando:";
        if (inicio < final) {
            //Contagem crescente
            for (let i = inicio; i <= fim; i += passo) {
                res.innerHTML += `${i} 👉`;
            }
            res.textContent = `Resultado: ${texto} 🏁 `;
        } else {
            //Contagem regressiva
            for (let i = inicio; i >= fim; i -= passo) {
                res.innerHTML += `${i} 👉`;
            }
        }
        res.textContent = `Resultado: ${texto} 🏁 `;
    }
}
