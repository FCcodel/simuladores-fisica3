//Efecto Fotoelectrico. Uso eV para la energia y nanometros para longitudes de onda. 


// Energía del fotón: E = h·f -->  h·c / λ
function energiaFoton(lamda){

    return hc/lamda;

}

//energía cinética máxima posible del electron al abandonar la superficie metálica
function energiaCineticaMax(lambda, phi) {
  return energiaFoton(lambda) - phi;
}