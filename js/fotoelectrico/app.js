

const sliderLambda = document.getElementById("lambda");
const textoLambda = document.getElementById("lambda-valor");
const textoEnergia = document.getElementById("energia");
const selectMaterial = document.getElementById("material");
const textoPhi = document.getElementById("phi");
const textoKmax = document.getElementById("kmax");
const textoFrenado = document.getElementById("frenado");
const textoCorte = document.getElementById("corte");
const textoMensaje = document.getElementById("mensaje");

for (const simbolo in MATERIALES) {
    const opcion = document.createElement("option");
    opcion.value = simbolo;
    opcion.textContent =  MATERIALES[simbolo].nombre; 
    selectMaterial.appendChild(opcion);
}


function actualizar() {

    const lambda= Number(sliderLambda.value);
    const energia = energiaFoton(lambda);
    const phi = MATERIALES[selectMaterial.value].phi;
    const kmax  = energiaCineticaMax(lambda,phi);
    const frenado = potencialFrenado(lambda, phi);
    const corte = lambdaCorte(phi);



    textoLambda.textContent = lambda;
    textoEnergia.textContent = energia.toFixed(2);
    textoPhi.textContent = phi;
    textoKmax.textContent = kmax.toFixed(2);
    textoFrenado.textContent = frenado.toFixed(2);
    textoCorte.textContent = corte.toFixed(2);



}

//puedo mover la barra varias veces.. recalculo. 
sliderLambda.addEventListener("input", actualizar);


//invoco al abrir la pantalla inicial 
actualizar();




