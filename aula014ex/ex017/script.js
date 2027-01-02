function multi() {
    let num1 = Number(document.getElementById("txtnum").value);
    let lista = document.getElementById("lista");
    lista.innerHTML = ""; //Para que quando você colocar o 2° não fica duas tabuada no mesmo lugar.
    
    if (num1 == "") {
        alert("Por favor digite um número");
    } else {
        for (let num2 = 0; num2 <= 10; num2++) {
            let option = document.createElement("option"); // Criou um option
            option.textContent = `${num1} x ${num2} = ${num1 * num2}`;
            lista.appendChild(option); //adicinar um elemento filho que vai ser o option
           option.value = num2;
        }
    }
}