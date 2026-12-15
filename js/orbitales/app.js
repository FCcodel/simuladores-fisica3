// conecta con las formulas de orbitales.js


const selectN = document.getElementById("n");
const selectL = document.getElementById("l");

const textoOrbital  = document.getElementById("orbital");
const textoEnergia = document.getElementById("energia");
const textoRadio = document.getElementById("radioMasProbable");
const estadosCuanticosN = document.getElementById("estadosCuanticosN");
const estadosCuanticosNL = document.getElementById("estadosCuanticosNL");   
const cantidadMovAng = document.getElementById("cantMovAng");
const radio1 = document.getElementById("r1");
const radio2 = document.getElementById("r2");
const probabilidadR1R2 = document.getElementById("prob");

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
      {
        label: "Probabilidad entre r₁ y r₂",
        data: [],
        showLine: true,
        fill: "origin",                          // rellena desde la curva hasta el eje y= 0
        backgroundColor: "rgba(245, 156, 83, 0.3)", 
        borderWidth: 0,                           // solo el relleno
        pointRadius: 0,
        pointStyle: "rect",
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
function actualizarGrafico(n, l,rMax,r1,r2) {
    const radioMax = 2* (n * n) ; // es hasta donde dibujo el eje porque si bien los radios de los estados del H son N2.a0, multiplico por 2 para que la escala permita visualizar bien el pico. sino queda una exponencial chata. 

     const puntos = [];

  for (let r = 0; r <= radioMax; r += 0.05) {  // armo la curva de 0 hasta radio max incrementando 0,05 
    puntos.push({ x: r, y: probabilidadRadial(n, l, r) });  // se calcula la probabilidad radial en cada r.  
  }

          // area sobre la curva P(r), pero solo entre r1 y r2
  const area = [];
  if (r1 >= 0 && r2 > r1) {                           // mismos controles que el panel de ingreso
    const fin = Math.min(r2, radioMax);               // hasta dónde sombrea la curva. 
    for (let r = r1; r <= fin; r += 0.05) {
      area.push({ x: r, y: probabilidadRadial(n, l, r) });
    }
    area.push({ x: fin, y: probabilidadRadial(n, l, fin) });   // el último punto, justo en xf 
  }

  grafico.data.datasets[0].data = puntos;
  grafico.options.scales.x.max = radioMax;   // topeo el eje x 
  grafico.data.datasets[1].data = [{ x: rMax, y: probabilidadRadial(n, l, rMax) }];  //El circulo va en x = radio más probable, y = Probabilidad en en ese punto..
  grafico.data.datasets[2].data = area;
  
  
  grafico.update();
}

function actualizar() {
  const n = Number(selectN.value);
  const l = Number(selectL.value);
  const radioMasPr = radioMasProbable(n, l);

  const r1 = Number(radio1.value);
  const r2 = Number(radio2.value);

  textoOrbital.textContent  = nombreOrbital(n, l);
  textoEnergia.textContent = energia(n).toFixed(2);
  textoRadio.textContent   = radioMasPr.toFixed(3);
  estadosCuanticosN.textContent = 2*(n*n);
  estadosCuanticosNL.textContent = 2*(2*l + 1);
  cantidadMovAng.textContent =  Math.sqrt(l*(l+1));

    if (radio1.value === "" || radio2.value === "") {
    probabilidadR1R2.textContent = "Ingresá los dos radios";
    probabilidadR1R2.style.color = "#5b5f6b";       
  } else if (r1 < 0 || r2 < 0) {
    probabilidadR1R2.textContent = "Los radios no pueden ser negativos";
    probabilidadR1R2.style.color = "#b42318";      
  } else if (r2 <= r1) {
    probabilidadR1R2.textContent = "r₂ tiene que ser mayor que r₁";
    probabilidadR1R2.style.color = "#b42318";
  } else {
    probabilidadR1R2.textContent = (probabilidadEntre(n, l, r1, r2) * 100).toFixed(1) + " %";
    probabilidadR1R2.style.color = "";              
  }


  actualizarGrafico(n, l,radioMasPr,r1,r2);
}


radio1.addEventListener("input", actualizar);
radio2.addEventListener("input", actualizar);
selectN.addEventListener("change", () => {
  seleccionarL();       // primero rearmo las opciones de ℓ
  actualizar();    // después recalculo
});
selectL.addEventListener("change", actualizar);


// ----- Al abrir la página -----
seleccionarL();
actualizar();
