// conecta con las formulas de orbitales.js


const selectN = document.getElementById("n");
const selectL = document.getElementById("l");

const textoOrbital  = document.getElementById("orbital");
const textoEnergia = document.getElementById("energia");
const textoRadio = document.getElementById("radioMasProbable");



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
      y: { min: -2, max: 5, title: { display: true, text: "P(r) (1/a₀)" }, grid: {
          color:     (ctx) => ctx.tick.value === 0 ? "#0a0a0a" : "#e4e6ee",
          lineWidth: (ctx) => ctx.tick.value === 0 ? 2 : 1,
        },
    },
  },
},
});

function actualizarGrafico(n, l) {
    const radioMax = n * n ; // porque los radios de los estados del H son N2.a0

     const puntos = [];

  for (let r = 0; r <= radioMax; r += 0.05) {  // armo la curva de 0 hasta radio max incrementando 0,05 
    puntos.push({ x: r, y: probabilidadRadial(n, l, r) });  // se calcula la probabilidad radial en cada r.  
  }

  grafico.data.datasets[0].data = puntos;
  grafico.options.scales.x.max = radioMax;
  grafico.update();
}

function actualizar() {
  const n = Number(selectN.value);
  const l = Number(selectL.value);
  const radioMasPr = radioMasProbable(n, l);

  textoOrbital.textContent  = nombreOrbital(n, l);
  textoEnergia.textContent = energia(n).toFixed(2);
  textoRadio.textContent   = radioMasPr.toFixed(3);

  actualizarGrafico(n, l);
}


selectN.addEventListener("change", () => {
  seleccionarL();       // primero rearmo las opciones de ℓ
  actualizar();    // después recalculo
});
selectL.addEventListener("change", actualizar);

// ----- Al abrir la página -----
seleccionarL();
actualizar();
