// conecta con las formulas de orbitales.js


const selectN = document.getElementById("n");
const selectL = document.getElementById("l");

const textoOrbital  = document.getElementById("orbital");
const textoEnergia = document.getElementById("energia");
const textoRadio = document.getElementById("radioMasProbable");
const estadosCuanticosN = document.getElementById("estadosCuanticosN");
const estadosCuanticosNL = document.getElementById("estadosCuanticosNL");   
const cantidadMovAng = document.getElementById("cantMovAng");

function seleccionarL() {
  const n = Number(selectN.value);
  selectL.innerHTML = "";                 // borra las opciones viejas
  for (const l of lPermitidos(n)) {
    const opcion = document.createElement("option");
    opcion.value = l;
    opcion.textContent = l + " (" + SUBCAPAS[l] + ")";   //subcapas me devuelve la letra.. s,p,d,f..
    selectL.appendChild(opcion);
  }
}


//reutilizo el codigo de fotoelectrico para hacer el grafico de probabilidad radial.

const grafico = new Chart(document.getElementById("grafico"), {   //creo el grafico 

    type: "scatter",
  data: {
    datasets: [  
      {
        label: "P(r) = r² · R(r)²",
        data: [],
        showLine: true,
        borderColor: "#0e0c0a",
        borderWidth: 3,
        pointRadius: 0,
        pointStyle: "line",
      },
      {
        label: "Radio más probable",
        data: [],
        backgroundColor: "#f59c53",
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
      x: { min: 0, max: 30, title: { display: true, text: "Distancia al núcleo- r (a₀)" } },  
      y: { min: 0, title: { display: true, text: "P(r) (1/a₀)" },  //le saque el maximo para que sea dinamico, sino en algunos estados quedaba mal la curva. 
    },
  },
},
});

//Recibe los numeros cuanticos y el radio pico que le pasa el metodo actualizar.
function actualizarGrafico(n, l,rMax) {
    const radioMax = 2* (n * n) ; // es hasta donde dibujo el eje porque si bien los radios de los estados del H son N2.a0, multiplico por 2 para que la escala permita visualizar bien el pico. sino queda una exponencial chata. 

     const puntos = [];

  for (let r = 0; r <= radioMax; r += 0.05) {  // armo la curva de 0 hasta radio max incrementando 0,05 
    puntos.push({ x: r, y: probabilidadRadial(n, l, r) });  // se calcula la probabilidad radial en cada r.  
  }

  grafico.data.datasets[0].data = puntos;
  grafico.options.scales.x.max = radioMax;   // topeo el eje x 
  grafico.data.datasets[1].data = [{ x: rMax, y: probabilidadRadial(n, l, rMax) }];  //El circulo va en x = radio más probable, y = Probabilidad en en ese punto..
  grafico.update();
}

function actualizar() {
  const n = Number(selectN.value);
  const l = Number(selectL.value);
  const radioMasPr = radioMasProbable(n, l);

  textoOrbital.textContent  = nombreOrbital(n, l);
  textoEnergia.textContent = energia(n).toFixed(2);
  textoRadio.textContent   = radioMasPr.toFixed(3);
  estadosCuanticosN.textContent = 2*(n*n);
  estadosCuanticosNL.textContent = 2*(2*l + 1);
  cantidadMovAng.textContent =  Math.sqrt(l*(l+1));

  actualizarGrafico(n, l,radioMasPr);
}


selectN.addEventListener("change", () => {
  seleccionarL();       // primero rearmo las opciones de ℓ
  actualizar();    // después recalculo
});
selectL.addEventListener("change", actualizar);

// ----- Al abrir la página -----
seleccionarL();
actualizar();
