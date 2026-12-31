function contar() {
    const inicio = Number(document.getElementById("txtinicio").value);
    const fim = Number(document.getElementById("txtfim").value);
    const passo = Number(document.getElementById("txtpasso").value);
    let res = document.getElementById("res");
    let texto = "";

    if (inicio == null && 0) {
        alert("IMpossivel");
    } 

    for (let i = inicio; i <= fim; i += passo) {
        texto += i + " 👉 ";

        /*
    
             i + " "  é feito primeiro. Pega o número (ex.: 3) e cola um espaço nele, virando o pedaço "3 ".
            texto += ... pega esse pedaço e cola no final do que já está em texto, guardando o resultado de volta na caixinha.
    
            */
    }
    res.textContent = `Resultado: ${texto} 🏁 `;
}
