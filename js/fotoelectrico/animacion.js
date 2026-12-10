

const canvasTubo = document.getElementById("tubo");
const ctx = canvasTubo.getContext("2d");


const emisor_x   = 200;
const colector_x = 620;
const placa_arriba = 90;
const placa_alto   = 120;


function dibujarExperimento() {
  ctx.fillStyle = "#0b1020";
  ctx.fillRect(0, 0, 800, 300);

  // Tubo de vidrio (rectángulo redondeado, solo el borde)
  ctx.strokeStyle = "rgba(255, 255, 255, 0.35)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(160, 60, 500, 180, 20);
  ctx.stroke();

  // Haz de luz
  ctx.fillStyle = "rgba(170, 130, 255, 0.35)";
  ctx.beginPath();
  ctx.moveTo(70, 30);                                    // la fuente
  ctx.lineTo(emisor_x, placa_arriba);                    // arriba del emisor
  ctx.lineTo(emisor_x, placa_arriba + placa_alto);       // abajo del emisor
  ctx.closePath();
  ctx.fill();

  // Fuente de luz
  ctx.fillStyle = "white";
  ctx.beginPath();
  ctx.arc(70, 30, 12, 0, 2 * Math.PI);
  ctx.fill();

  // Placas emisor y colector
  ctx.fillStyle = "#c9c3b0";
  ctx.fillRect(emisor_x, placa_arriba, 10, placa_alto);
  ctx.fillStyle = "#dfe3ea";
  ctx.fillRect(colector_x, placa_arriba, 10, placa_alto);

  // Circuito - cables que bajan de las placas y se unen abajo
  ctx.strokeStyle = "rgba(255, 255, 255, 0.6)";
  ctx.beginPath();
  ctx.moveTo(emisor_x + 5, placa_arriba + placa_alto);
  ctx.lineTo(emisor_x + 5, 275);
  ctx.lineTo(colector_x + 5, 275);
  ctx.lineTo(colector_x + 5, placa_arriba + placa_alto);
  ctx.stroke();

  // Amperimetro circulo con una A en el medio del cable
  ctx.fillStyle = "#0b1020";
  ctx.beginPath();
  ctx.arc(410, 275, 14, 0, 2 * Math.PI);
  ctx.fill();
  ctx.stroke();

  // Textos
  ctx.fillStyle = "white";
  ctx.font = "14px system-ui";
  ctx.textAlign = "center";
  ctx.fillText("A", 410, 280);
  ctx.fillText("Emisor (E)", emisor_x + 5, 80);
  ctx.fillText("Colector (C)", colector_x + 5, 80);
}

dibujarExperimento();