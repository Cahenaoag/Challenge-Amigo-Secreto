// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let amigos = [];

function agregarAmigo() {

   
    let nombre = document.getElementById('amigo').value;
    

    if (nombre == ''){
        alert('Por favor, ingrese un nombre válido');

    };

    amigos.push(nombre);

    let lista = document.getElementById("listaAmigos");
    let li = document.createElement("li");
    li.textContent = nombre;
    lista.appendChild(li);

    limpiarCaja();

};

function sortearAmigo(){
    let lista = document.getElementById("listaAmigos");
    lista.innerHTML = "";

    let indice = Math.floor(Math.random() * amigos.length);
    let sorteado = amigos[indice];

    let resultado = document.getElementById('resultado');
    
    resultado.innerText = `El amigo secreto sorteado es: ${sorteado}`;

}


function limpiarCaja() {
    document.querySelector('#amigo').value = '';
};


