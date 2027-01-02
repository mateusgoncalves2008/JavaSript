function contar() {
    let ini = document.getElementById("txtinicio");
    let fim = document.getElementById("txtfim");
    let passo = document.getElementById("txtpasso");
    let res = document.getElementById("res");

    if (
        ini.value.length == 0 ||
        fim.value.length == 0 ||
        passo.value.length == 0
    ) {
        res.innerHTML = "Impossivel contar!";
        // alert("[ERRO] Faltam dados!!");
    } else {
        let i = Number(ini.value);
        let f = Number(fim.value);
        let p = Number(passo.value);

        res.innerHTML = "Contando: <br>";
        if (p <= 0) {
            alert("Passo inválido! Considerando PASSO 1");
            p = 1;
        }
        if (i < f) {
            // Contagem crescente
            for (let c = i; c <= f; c += p) {
                res.innerHTML += `${i} 👉`;
            }
        } else {
            // Contagem regressiva
            for (let c = i; c >= f; c -= p) {
                res.innerHTML += `${c} 👉`;
            }
        }
        res.innerHTML += "🏁";
    }
}
