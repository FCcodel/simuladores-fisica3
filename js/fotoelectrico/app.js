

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

    //Asigno las variables 

    const lambda= Number(sliderLambda.value);
    const phi = MATERIALES[selectMaterial.value].phi;

    //calculo
    const energia = energiaFoton(lambda);
    const kmax  = energiaCineticaMax(lambda,phi);
    const frenado = potencialFrenado(lambda, phi);
    const corte = lambdaCorte(phi);


    //muestro en pantalla 
    textoLambda.textContent = lambda;
    textoEnergia.textContent = energia.toFixed(2);
    textoPhi.textContent = phi;
    textoKmax.textContent = kmax.toFixed(2);
    textoFrenado.textContent = frenado.toFixed(2);
    textoCorte.textContent = corte.toFixed(2);

    //indico si hay emision o no

    if (hayEmision(lambda,phi)){

        textoMensaje.textContent = "Se emiten fotoelectrones";
         textoMensaje.className = "mensaje si";
    } else {
            textoMensaje.textContent = "No se emiten fotoelectrones: el fotón incidente no tiene energía suficiente";   
             textoMensaje.className = "mensaje no";
    }

}

//puedo mover la barra varias veces.. recalculo. 
sliderLambda.addEventListener("input", actualizar);
selectMaterial.addEventListener("change", actualizar);


//invoco al abrir la pantalla inicial 
actualizar();




