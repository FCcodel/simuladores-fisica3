// ÁTOMO DE HIDRÓGENO
// Distancias en unidades de a₀ = 0,0529 nm
// Energías en eV


const a0 = 1;

function energia(n) {
  return -13.606 / (n * n);
}


const SUBCAPAS = ["s", "p", "d","f","g","h"];

function lPermitidos(n) {
  const lista = [];
  for (let l = 0; l < n; l++) {
    lista.push(l);
  }
  return lista;
}

function nombreOrbital(n, l) {
  return n + SUBCAPAS[l];
}

// Z = número atómico (equivale a 1 para el hidrógeno, le pasamos el valor fijo )
// Devuelve R que es la funcion radial para un estado determinado R(r).

function funcionRadial(n, l, r, Z = 1) {
  const x = Z * r / a0;   // Zr/a₀ es factor común en todas las funciones de onda.

  // estado 1s
  if (n === 1 && l === 0) return 2 * Math.pow(Z / a0, 1.5)* Math.exp(-x);

  
  //estado 2s y 2p 
  if (n === 2 && l === 0) return 2 * Math.pow(Z / (2 * a0), 1.5) * (1 - x / 2) * Math.exp(-x / 2);
  if (n === 2 && l === 1) return (1 / Math.sqrt(3)) * Math.pow(Z / (2 * a0), 1.5) * x * Math.exp(-x / 2);

  // 3s,3p y 3d
  if (n === 3 && l === 0) return 2 * Math.pow(Z / (3 * a0), 1.5) * (1 - (2/3) * x + (2 / 27) * (x * x)) * Math.exp(-x / 3);
  if (n === 3 && l === 1) return (4 * Math.sqrt(2) / 9) * Math.pow(Z / (3 * a0), 1.5) * x * (1 - x / 6) * Math.exp(-x / 3);
  if (n === 3 && l === 2) return (2 * Math.sqrt(2) / (27 * Math.sqrt(5))) * Math.pow(Z / (3 * a0), 1.5) * x * x * Math.exp(-x / 3);

  //  4s, 4p, 4d y 4f
  if (n === 4 && l === 0) return 2 * Math.pow(Z / (4 * a0), 1.5) * (1 - 3 * x / 4 + x * x / 8 - x * x * x / 192) * Math.exp(-x / 4);
  if (n === 4 && l === 1) return (Math.sqrt(5) / (2 * Math.sqrt(3))) * Math.pow(Z / (4 * a0), 1.5) * x * (1 - x / 4 + x * x / 80) * Math.exp(-x / 4);
  if (n === 4 && l === 2) return (1 / (8 * Math.sqrt(5))) * Math.pow(Z / (4 * a0), 1.5) * x * x * (1 - x / 12) * Math.exp(-x / 4);
  if (n === 4 && l === 3) return (1 / (96 * Math.sqrt(35))) * Math.pow(Z / (4 * a0), 1.5) * x * x * x * Math.exp(-x / 4);

}

// la probabilidad radial en un punto es  P(r) = r² · R(r)²
function probabilidadRadial(n, l, r, Z = 1) {
  const R = funcionRadial(n, l, r, Z);
  return r * r * R * R;
}

//radio mas probable
//calculo P(r), incrementando r y me quedo con el de mayor P(r) llamando a la funcion P(r)
//devuelvo el radio mas probable donde puedo encontrar al electron. 

function radioMasProbable(n, l, Z = 1) {

  const incremento = 0.001;  //achico el valor del incremento para obtener aun mas precisión en el resultado 
  let radioMasProbable = 0;
  let probabilidadMaxima = 0;

  for (let r = 0; r <= 60 ; r += incremento) {

    const p = probabilidadRadial(n, l, r, Z);

    if (p > probabilidadMaxima) {
      probabilidadMaxima = p;
      radioMasProbable = r;
    }
  }

  return radioMasProbable;
}


// Probabilidad de encontrar al electrón entre dos radios
// área bajo la curva P(r) = ∫ P(r) dr a la antigua: suma de rectangulitos
function probabilidadEntre(n, l, r1, r2, Z = 1) {
  const dr = 0.001;                    // ancho de cada rectangulito
  let suma = 0;

  for (let r = r1; r < r2; r += dr) {
    suma += probabilidadRadial(n, l, r, Z) * dr;    // altura × ancho  y sumo los rectangulos. eso me da el area bajo la curva. 
  }
  return suma.toFixed(3);
}








/*
FUENTES:
https://courses.physics.oregonstate.edu/problem/23741.pdf

*/