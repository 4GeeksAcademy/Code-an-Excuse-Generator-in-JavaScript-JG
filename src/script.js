///////////////////  Método 1: //////////////////

// 1. Generar función para índice aleatorio

function getRandomElement(anyArray) {
  let randomIndex = Math.floor(Math.random() * anyArray.length);
  return anyArray[randomIndex];
}

// 2. Devolver elemento aleatorio de cualquier array

function generateExcuse (){
  // 1. Obtener parte aleatoria de cada array
  let whoRandom = getRandomElement(who);
  let actionRandom = getRandomElement(action);
  let whatRandom = getRandomElement(what);
  let whenRandom = getRandomElement(when);

  

  // 2. Crear excusa completa

  let excuse = `${whoRandom} ${actionRandom} ${whatRandom} ${whenRandom}.`
  return excuse; 

  // 3. Mostrar en HTML

  // let excuseElement = document.getElementById("excuse");
  // excuseElement.textContent = excuse;
  // let button = document.getElementById("btnExcuse");
  // button.addEventListener("click", generateExcuse);


}

///////////////////  Método 2: //////////////////


// 1. Generar función para índice aleatorio

function getRandomIndex(a,b) {
  return Math.floor(Math.random() * (b - a + 1) + a);
}

// 2. Función para generar excusa

function getRandomArray(anyArray) {
  let max = anyArray.length -1;                  //ultimo índice
  let min = 0;                                   //primer índice
  let ramdomIndex = getRandomIndex(min, max); //índice aleatorio válido
  return anyArray[ramdomIndex]; //Devuelve elemento en esa posición

}

function generateExcuse () {
    let whoElement = getRandomArray(who); 
    let actionElement = getRandomArray(action);
    let whatElement = getRandomArray(what);
    let whenElement = getRandomArray(when);
    
    let excuse = `${whoElement} ${actionElement} ${whatElement} ${whenElement}.`;
    
    return excuse;
}


window.onload = function() {
  //write your code here
  // document.querySelector('#excuse').innerHTML = who[4] + ' ' + action [1] + ' ' + what [2] + ' ' +  when[3]
  let excuseElement = document.getElementById("excuse");
  excuseElement.textContent = generateExcuse();

  document.getElementById('excuse_btn').addEventListener('click', () => {
  excuseElement.textContent = generateExcuse();

});

};

///////////////////  Método 3: //////////////////

function getRandomNumber(a,b){
  return Math.floor(Math.random()* (b - a) + a )

}
function getRandom(anyArray){
  let max = anyArray.length - 1
  let min = 0
  let random = getRandomNumber(min, max)
  return anyArray[random]

}

window.onload = function() {
  //write your code here
  //console.log("Hello Rigo from the console!");
  document.querySelector("#excuse").innerHTML= getRandom(who) + " " + getRandom(action) + " " + getRandom(what)+ " " + getRandom(when)
};