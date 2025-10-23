import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";


let who = ['The dog', 'My grandma', 'The mailman', 'My bird', 'My boss'];
let action = ['ate', 'peed', 'crushed', 'broke', 'threw'];
let what = ['my homework', 'my phone', 'the car', 'my report', 'my wallet'];
let when = ['before the class', 'when I was sleeping', 'while I was exercising', 'during my lunch', 'while I was praying'];


///////////////////  Solución: //////////////////

// 1. Generar función para índice aleatorio

function getRandomElement(anyArray) {
  let randomIndex = Math.floor(Math.random() * anyArray.length);
  return anyArray[randomIndex];
}

// 2. Devolver elemento aleatorio de cualquier array

function generateExcuse (){
  // a. Obtener parte aleatoria de cada array
  let whoRandom = getRandomElement(who);
  let actionRandom = getRandomElement(action);
  let whatRandom = getRandomElement(what);
  let whenRandom = getRandomElement(when);

  // b. Crear excusa completa

  let excuse = `${whoRandom} ${actionRandom} ${whatRandom} ${whenRandom}.`
  return excuse; 

}
  

window.onload = function() {
  
  let excuseElement = document.getElementById("excuse");
  excuseElement.textContent = generateExcuse();

  document.getElementById('excuse_btn').addEventListener('click', () => {
  excuseElement.textContent = generateExcuse();

});

};

