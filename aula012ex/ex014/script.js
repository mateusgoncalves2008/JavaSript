function carregar() {
    const data = new Date();
    const hora = data.getHours();
    msg.innerText = `Agora são ${hora} horas`;

    if (hora >= 0 && hora < 12) {
        img.src = "manha.png";
        document.body.style.background = "#fb7d03";
    } else if (hora >= 12 && hora <= 18) {
        img.src = "tarde.png";
        document.body.style.background = "#bed0e2";
    } else {
        img.src = "noite.png";
        document.body.style.background = "#1e150d";
    }
}
