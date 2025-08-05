// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let nombresLista = [];

function agregarAmigo(){
    let inputNombre = document.getElementById('amigo');

    if(validarNombre(inputNombre)){
        nombresLista.push(inputNombre.value);
        inputNombre.value = '';
        mostrarLista();
    }
}

function validarNombre(inputNombre){

    if(inputNombre.value && inputNombre.value.trim() != ''){
        return true;
    }else{
        inputNombre.value = '';
        return false;
    }
}

function mostrarLista(){
    let listaHtml = document.getElementById('listaAmigos');
    listaHtml.innerHTML = '';
    for(let i=0; i<nombresLista.length;i++){
        const nuevoElemento = document.createElement("li");
        nuevoElemento.textContent = nombresLista[i];
        listaHtml.appendChild(nuevoElemento);
    }
}

function sortearAmigo(){
    if(validarLista()){
        let numeroAleatorio = parseInt(Math.floor(Math.random()*nombresLista.length));
        mostrarResultado(`El amigo elegido es: ${nombresLista[numeroAleatorio]}`);
        //console.log(numeroAleatorio);
    }
    
}

function validarLista(){
    if(nombresLista.length == 0){
        mostrarResultado('Lista de amigos vacia.');
        return false;
    }else{
        return true;
    }
}

function mostrarResultado(resultado){
    let resultadoHtml = document.getElementById('resultado');
    resultadoHtml.innerHTML = '';
    const nuevoElemento = document.createElement("li");
    nuevoElemento.textContent = resultado;
    resultadoHtml.appendChild(nuevoElemento);
}