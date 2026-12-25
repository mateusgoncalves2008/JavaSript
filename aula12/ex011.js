//Pratica do Gustavo Guanabara:
const idade = 70;

console.log(`Você tem ${idade} Anos `)
if (idade < 16) {
    console.log("Não vota");
} else if (idade < 18 || idade > 65) {
    console.log("Voto opcional");
} else {
    console.log("Obrigado há votar!");
}

//=============================================

// DESAFIO DO CLAUDE:


const valorCompra = 100;
const ehCliente = false;

if (valorCompra >= 100) {
    if (ehCliente) {
        const des1 = valorCompra * 0.2;
        const valor = valorCompra - des1;
        console.log(`O cliente recebeu 20% de desconto, total: ${valor}`);
    } else {
        const des2 = valorCompra * 0.1;
        const val = valorCompra - des2;
        console.log(`O cliente recebeu 10% de desconto, total: ${val}`);
    }
} else {
    console.log(`Não há desconto, sua compra foi: ${valorCompra}`);
}
