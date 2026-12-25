const tempo = new Date();
const hora = tempo.getHours();
const min = tempo.getMinutes();
const seg = tempo.getSeconds();

const Dia = tempo.getDate();
const Mes = tempo.getMonth();
const Ano = tempo.getFullYear();

console.log(`Tempo: ${hora}:${min}:${seg}`);
console.log(`Data: ${Dia}/${Mes}/${Ano}`);

if (hora < 12) {
    console.log("Bom Dia!");
} else if (hora <= 18) {
    console.log("Boa Tarde!");
} else {
    console.log("Boa Noite!");
}
