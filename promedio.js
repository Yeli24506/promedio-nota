let numero1 = prompt("Ingrese primer nota");
let numero2 = prompt("Ingrese segunda nota");
let numero3 = prompt("Ingrese tercer nota");

let numberOneDecimal = parseFloat(numero1);
let numberTwoDecimal = parseFloat(numero2);
let numberThreeDecimal = parseFloat(numero3);
function calcularPromedio(n1, n2, n3){
    let promedio = (n1 +n2 +n3) / 3
    alert("El promedio de las 3 notas es: " + promedio)
}
calcularPromedio(numberOneDecimal, numberTwoDecimal, numberThreeDecimal);