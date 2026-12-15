
// conecta con las formulas de fotoelectrico.js
const sliderLambda = document.getElementById("lambda");
const textoLambda = document.getElementById("lambda-valor");
const textoEnergia = document.getElementById("energia");
const selectMaterial = document.getElementById("material");
const textoPhi = document.getElementById("phi");
const textoKmax = document.getElementById("kmax");
const textoFrenado = document.getElementById("frenado");
const textoCorte = document.getElementById("corte");
const textoMensaje = document.getElementById("mensaje");
const textoVmax = document.getElementById("eVmax");
const textoRegion = document.getElementById("region");
const sliderIntensidad = document.getElementById("intensidad")
const textoIntensidad = document.getElementById("intensidad-valor");

for (const simbolo in MATERIALES) {
    const opcion = document.createElement("option");
    opcion.value = simbolo;
    opcion.textContent =  MATERIALES[simbolo].nombre; 
    selectMaterial.appendChild(opcion);
}



const grafico = new Chart(document.getElementById("grafico"), {   //creo el grafico 
type: "scatter",
  data: {
    datasets: [   // cada data set es una recta + el punto que representa la luz incidente 
      {
        label: "Energia cinetica máxima = h·f − φ",
        data: [],
        showLine: true,
        borderColor: "#ff961d",
        borderWidth: 3,
        pointRadius: 0,
        pointStyle: "line",
      },
      {
        label: "Extrapolación (no hay emisión)",
        data: [],
        showLine: true,
        borderColor: "#ff961d",
        borderDash: [6, 6],
        pointRadius: 0,
        pointStyle: "line",
      },
      {
        label: "Luz incidente",
        data: [],
        backgroundColor: "#0c0b0b",
        pointRadius: 7,
        pointStyle: "circle",
      },
    ],
  },
  options: {
    plugins: {
      legend: {
        labels: { usePointStyle: true }, 
      },
    },

    scales: {
      x: { min: 0, max: 30, title: { display: true, text: "Frecuencia f (×10¹⁴ Hz)" } },  
      y: { min: -8, max: 12, title: { display: true, text: "Energia cinetica máx. (eV)" }, grid: {
          color:     (ctx) => ctx.tick.value === 0 ? "#0a0a0a" : "#e4e6ee",
          lineWidth: (ctx) => ctx.tick.value === 0 ? 2 : 1, 
        },
    },
  },
},
});

function actualizarGrafico(lambda, phi) {
  const fc     = frecuencia(lambdaCorte(phi))/ 1e14 ;  // frecuencia de corte.
  const fMax   = 30;                                   // borde derecho del gráfico
  const fLuz   = frecuencia(lambda) / 1e14 ;            // frecuencia de la luz elegida

  // Recta llena: desde fc (donde K = 0) hasta el borde (hay efecto fotoelectrico)
  grafico.data.datasets[0].data = [
    { x: fc,   y: 0 },  //con 2 puntos armas la recta.. 
    { x: fMax, y: hEv * fMax * 1e14 - phi },  // y(kmax) = h · f − φ: la ecuación de Einstein aplicada a la frecuencia de la luz elegida.
  ];

  // Recta punteada: La intersección con el eje horizontal representa la frecuencia de corte por debajo de la cual no se emiten electrones. La frecuencia de corte está relacionada con la 
  // función trabajo según la correspondencia ƒc = phi / h  --> lambda C = hc/phi
  grafico.data.datasets[1].data = [
    { x: 0,  y: -phi },  //es el punto donde la recta corta el eje vertical  osea cuando la frecuencia es 0 --> K máx = h · 0 − φ = −φ
    { x: fc, y: 0 },  // donde arranca la recta llena. 
  ];

  // El punto de la luz incidente
  grafico.data.datasets[2].data = [
    { x: fLuz, y: energiaCineticaMax(lambda, phi) },
  ];

  grafico.update();

} 




function actualizar() {

    //Asigno las variables 

    const lambda= Number(sliderLambda.value);
    const phi = MATERIALES[selectMaterial.value].phi;
    const intensidad= Number(sliderIntensidad.value);
    

    //calculo
    const energia = energiaFoton(lambda);
    const kmax  = energiaCineticaMax(lambda,phi);
    const frenado = potencialFrenado(lambda, phi);
    const corte = lambdaCorte(phi);
    const vMax = velocidadMax(lambda, phi);
    const region = regionEspectro(lambda);
    
    //muestro en pantalla 
    textoLambda.textContent = lambda;
    textoEnergia.textContent = energia.toFixed(2);
    textoPhi.textContent = phi;
    textoKmax.textContent = kmax.toFixed(2);
    textoFrenado.textContent = frenado.toFixed(2);
    textoCorte.textContent = corte.toFixed(2);
    textoVmax.textContent = (vMax / 1000).toFixed(0);
    textoRegion.textContent = region.nombre;
    textoRegion.style.background = region.color;
    textoIntensidad.textContent = intensidad;

    //indico si hay emision o no

    if (hayEmision(lambda,phi)){

        textoMensaje.textContent = "Se emiten fotoelectrones";
         textoMensaje.className = "mensaje si";
    } else {
            textoMensaje.textContent = "No se emiten fotoelectrones: el fotón incidente no tiene energía suficiente";   
             textoMensaje.className = "mensaje no";
    }

    actualizarGrafico(lambda, phi);
    configurarAnimacion(kmax, hayEmision(lambda, phi),intensidad);


}

//puedo mover la barra varias veces.. recalculo. 
sliderLambda.addEventListener("input", actualizar);
sliderIntensidad.addEventListener("input", actualizar);
selectMaterial.addEventListener("change", actualizar);


//invoco al abrir la pantalla inicial 
actualizar();



