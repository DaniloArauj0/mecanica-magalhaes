const frase = "Seu carro em boas mãos. Qualidade que você pode confiar!";
let contador = 0;

function escrever() {
    const el = document.getElementById("maquina-escrever");
    if (contador < frase.length) {
        el.textContent += frase[contador];
        contador++;
        setTimeout(escrever, 80);
    } else {
        setTimeout(() => {
            el.textContent = "";
            contador = 0;
            escrever();
        }, 3000); // espera 3s e recomeça
    }
}

window.onload = escrever;