function verificar() {
    const data = new Date();
    const ano = data.getFullYear();
    const res = document.getElementById("res");

    if (anoNascimento.value.length == 0 || Number(anoNascimento.value) > ano) {
        alert("[ERRO] Verfique os dados e tente novamente");
    } else {
        const fsex = document.getElementsByName("radsex");
        const idade = ano - Number(anoNascimento.value);
        let genero = "";
        const img = document.createElement("img");
        img.setAttribute("id", "foto");

        if (fsex[0].checked) {
            genero = "Homem";
            if (idade >= 0 && idade < 10) {
                //crianca
                img.setAttribute("src", "homemcrianca.png");
            } else if (idade < 21) {
                //Jovem
                img.setAttribute("src", "homemjovem.png");
            } else if (idade < 50) {
                //Adulto
                img.setAttribute("src", "homemadulto.png");
            } else {
                //Idoso
                img.setAttribute("src", "homemidoso.png");
            }
        } else {
            genero = "Mulher";
            if (idade >= 0 && idade < 10) {
                //crianca
                img.setAttribute("src", "mulhercrianca.png");
            } else if (idade < 21) {
                //Jovem
                img.setAttribute("src", "mulherjovem.png");
            } else if (idade < 50) {
                //Adulta
                img.setAttribute("src", "mulheradulta.png");
            } else {
                //Idoso
                img.setAttribute("src", "mulheridosa.png");
            }
        }
        res.style.textAlign = "center";
        res.innerHTML = `Detectamos ${genero} com ${idade} anos.`;
        res.appendChild(img);
    }
}
