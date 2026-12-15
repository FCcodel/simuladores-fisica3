//Efecto Fotoelectrico. Uso eV para la energia y nanometros para longitudes de onda. 


// Tabla 40.1 del Serway: función trabajo φ de algunos metales 
const MATERIALES = {
  Na: { nombre: "Sodio - Na",    phi: 2.46 },
  Al: { nombre: "Aluminio - Al", phi: 4.08 },
  Pb: { nombre: "Plomo - Pb",    phi: 4.14 },
  Zn: { nombre: "Zinc - Zn",     phi: 4.31 },
  Fe: { nombre: "Hierro - Fe",   phi: 4.50 },
  Cu: { nombre: "Cobre - Cu",    phi: 4.70 },
  Ag: { nombre: "Plata - Ag",    phi: 4.73 },
  Pt: { nombre: "Platino - Pt",  phi: 6.35 },
};


// Energía del fotón: E = h·f -->  h·c / λ
function energiaFoton(lamda){

    return hc/lamda;

}

//energía cinética máxima posible del electron al abandonar la superficie metálica
// Si da negativa, el fotón no alcanza para efecto fotoelectrico. 

function energiaCineticaMax(lambda, phi) {
  return Math.max(0, energiaFoton(lambda) - phi);
}

function velocidadMax(lambda, phi) {
  const Kmax = energiaCineticaMax(lambda, phi) * e;   // multiplico por e asi queda en eV
  return Math.sqrt(2 * Kmax / me);                     // en m/s
}



// ¿Hay emisión? Solo si la energía del fotón supera la función trabajo.. 
function hayEmision(lambda, phi) {
  return energiaFoton(lambda) > phi;
}

// Longitud de onda de corte: λc = h·c / φ
// Es la λ más larga que todavía arranca electrones
function lambdaCorte(phi) {
  return hc / phi;
}

// Frecuencia: f = c / λ   (λ en nm → se pasa a metros con 10^-9)
function frecuencia(lambda) {
  return c / (lambda * 1e-9);
}

// Potencial de frenado: e·ΔVs = K_máx
// En voltios vale lo mismo que K_máx en eV.. el potencial de frenado da el mismo número que K máx porque e·ΔVs = K máx.
function potencialFrenado(lambda, phi) {
  return energiaCineticaMax(lambda, phi);
}


// Región del espectro x la longitud de onda
function regionEspectro(lambda) {
  if (lambda < 380)  return { nombre: "Ultravioleta",      color: "#8a6bd1" };
  if (lambda < 450)  return { nombre: "Visible · violeta", color: "#7a00e6" };
  if (lambda < 495)  return { nombre: "Visible · azul",    color: "#2b4bff" };
  if (lambda < 570)  return { nombre: "Visible · verde",   color: "#1a9e4a" };
  if (lambda < 590)  return { nombre: "Visible · amarillo",color: "#c9a800" };
  if (lambda < 620)  return { nombre: "Visible · naranja", color: "#e07000" };
  if (lambda <= 750) return { nombre: "Visible · rojo",    color: "#d42a00" };
  return { nombre: "Infrarrojo", color: "#6b2a2a" };
}




/* pruebas
energiaCineticaMax(600, 2.46)	- 0 -	la luz roja no arranca electrones del sodio
hayEmision(300, 2.46)	-true-	la luz UV sí
hayEmision(600, 2.46)	-false-	la roja no
lambdaCorte(2.46)	-504.06…  - el Ejemplo 40.3 
frecuencia(300)	-1e15-	10¹⁵ Hz, luz ultravioleta
*/
