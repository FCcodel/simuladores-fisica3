

const sliderLambda = document.getElementById("lambda");
const textoLambda = document.getElementById("lambda-valor");
const textoEnergia = document.getElementById("energia");


function actualizar() {

    const lambda= Number(sliderLambda.value);

    const energia = energiaFoton(lambda);

    textoLambda.textContent = lambda;
    textoEnergia.textContent = energia.toFixed(2);

}

//puedo mover la barra varias veces.. recalculo. 
sliderLambda.addEventListener("input", actualizar);


//invoco al abrir la pantalla inicial 
actualizar();




