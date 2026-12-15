

const canvasTubo = document.getElementById("tubo");
const animacion = canvasTubo.getContext("2d");


const emisor_x   = 200;    // ubicacion en eje x  del emisor  
const colector_x = 600;    // ubicacion en eje x  del colector 
const placa_arriba = 90;   // ubicacion en eje y  donde arrancan de las placas 
const placa_alto   = 100;  // largo de las placas (colector y emisor)


function dibujarExperimento() {

    //armo el recuadro base 
  animacion.fillStyle = "#1b264b";  //relleno
  animacion.fillRect(0, 0, 800, 300); //x,y,ancho y alto 

  
  // tubo de vidrio 
  animacion.strokeStyle = "rgba(255, 255, 255, 0.35)";  //borde 
  animacion.lineWidth = 1;  // ancho de la linea
  animacion.beginPath(); 
  animacion.roundRect(160, 60, 500, 180, 20);  // redondeado porque queda recto sino
  animacion.stroke();

  // Haz de luz 
  animacion.fillStyle = "rgba(215, 208, 224, 0.35)"; 
  animacion.beginPath();
  animacion.moveTo(70, 30); // x e y lo ponemos en el borde sup izquierdo 
  animacion.lineTo(emisor_x, placa_arriba);                    // arriba del emisor
  animacion.lineTo(emisor_x, placa_alto + placa_arriba);       // abajo del emisor
  animacion.closePath(); 
  animacion.fill();

  // Fuente de luz (circulo blanco)
  animacion.fillStyle = "white";
  animacion.beginPath();
  animacion.arc(70, 30, 10, 0, 2 * Math.PI); // x,y,r, startAngle,endAngle
  animacion.fill();

  // Placas emisor y colector
  animacion.fillStyle = "#c9c3b0";
  animacion.fillRect(emisor_x, placa_arriba, 10, placa_alto);

  animacion.fillStyle = "#dfe3ea";
  animacion.fillRect(colector_x, placa_arriba, 10, placa_alto);

  // Circuito - cables que bajan de las placas y se unen abajo 
  animacion.beginPath();
  animacion.moveTo(emisor_x + 5, placa_arriba + placa_alto);
  animacion.lineTo(emisor_x + 5, 285);
  animacion.moveTo(colector_x + 5, placa_arriba + placa_alto);
  animacion.lineTo(colector_x + 5, 285);
  animacion.stroke();

  // cable donde va el amperimetro y bateria en serie
  animacion.beginPath();
  animacion.moveTo(emisor_x + 5, 285);
  animacion.lineTo(colector_x + 5, 285);
  animacion.stroke();

  //cable para el V en paralelo
  animacion.beginPath();
  animacion.moveTo(emisor_x + 5, 255);
  animacion.lineTo(colector_x + 5, 255);
  animacion.stroke();

  animacion.fillStyle = "#1b264b";                 
  animacion.fillRect(296, 275, 14, 20);
  animacion.fillStyle = "white";
  animacion.fillRect(296, 279, 4, 12);             // una linea corta y gruesa
  animacion.fillRect(307, 272, 2, 26);            // una linea mas fina

  // Voltímetro 
  animacion.fillStyle = "#0b1020";
  animacion.beginPath();
  animacion.arc(405, 255, 12, 0, 2 * Math.PI);
  animacion.fill();
  animacion.stroke();

  // Amperímetro 
  animacion.beginPath();
  animacion.arc(505, 285, 12, 0, 2 * Math.PI);
  animacion.fill();
  animacion.stroke();

  
  animacion.fillStyle = "white";
  animacion.font = "14px system-ui";
  animacion.textAlign = "center";
  animacion.fillText("V", 405, 260);
  animacion.fillText("A", 505, 290);
  animacion.fillText("−", 288, 278);               // polo negativo de la batería
  animacion.fillText("+", 318, 278);               // polo positivo de la batería
  animacion.fillText("Emisor (E)", emisor_x + 5, 80);
  animacion.fillText("Colector (C)", colector_x + 5, 80);

}


let electrones = [];        // lista de electrones que salen del emisor si hay efecto fotoelectrico.
let kmaxActual = 0;         // la K máx se pisa con la que pasamos desde app.js
let emiteActual = false;    // ¿hay emisión? 
let intensidadActual = 50;
//la llamo desde app.js
function configurarAnimacion(kmax, emite,intensidad) {
  kmaxActual = kmax;
  emiteActual = emite;
  intensidadActual = intensidad;

}

// Crea un electrón nuevo pegado al emisor
function crearElectron() {
  const K = Math.random() * kmaxActual;          // energía al azar entre 0 y K máx
  electrones.push({
    x: emisor_x + 10,                             // sale de la cara externa del emisor
    y: placa_arriba + Math.random() * placa_alto, // a una altura al azar de la placa
    v: Math.sqrt(2*K),                    // si parto de EC, la velocidad es =  √(2K / m). 
  });
}

// Dibuja todos los electrones como puntitos 
function dibujarElectrones() {
  animacion.fillStyle = "#bfe3ff";
  animacion.shadowColor = "#7fc4ff";
  animacion.shadowBlur = 8;   //agregamos brillo                        
  for (const e of electrones) {
    animacion.beginPath();
    animacion.arc(e.x, e.y, 4, 0, 2 * Math.PI);
    animacion.fill();
  }
  animacion.shadowBlur = 0;
}

 //Se llama sola X veces por segundo.
function animar() {
  //Si hay emisión lanza un electron
  if (emiteActual && Math.random() < intensidadActual / 100) {   // : es true solo si hf > φ. // el math random en funcion de la intensidad lo que hace basicamente es cuanto más intensa la luz, mas chances hay que salgan electrones. 

    crearElectron(); 
  }

// muevo cada electrón hacia la derecha con velocidad v 
  for (const e of electrones) {
    e.x = e.x + e.v;
  }
    electrones = electrones.filter((e) => e.x < colector_x);  // me quedo solo con los electrones que todavia no llegaron al colector 

  
  dibujarExperimento();
  dibujarElectrones();
  requestAnimationFrame(animar);
}

animar();

