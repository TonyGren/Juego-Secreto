//alert('Hola Mundo');

console.log('BIENVENDIOS AL SISTEMA');
/*let nombre = 'Pedro';
console.log(`Hola, ${nombre}`);
alert(`Hola, ${nombre}`);
let respuesta = prompt('¿Cuál es tu lenguaje de programación favorito?');
console.log(respuesta);
let valor1 = 9;
let valor2 = 99;
let resultado = valor1 + valor2;
console.log(`La suma es de ${valor1} + ${valor2} = ${respuesta}`);
let resta = valor1 - valor2;
console.log(`La resta es de ${valor1} - ${valor2} = ${respuesta}`);
let edad = prompt('Ingresa tu edad');
if(edad >= 18){
    console.log('Debe pagar todo');
}
else{
    console.log('Hay que pagarle todo');
}
let numero = prompt('Ingresa un número');
if(numero == 0){
    alert('El número ingresado es CERO');
}if(numero > 0){ 
    alert('El número ingresado es POSITIVO');
}else{
    alert('El número ingresado es NEGATIVO');
}
let num = 1;
while(num <= 10){
    console.log(num);
    num++;
    }
let nota = 99;
if (nota >= 70){
    console.log('Aprobaste');
    }else{
    console.log('Reprobado');
    }
*/

//let palabra = 'vez';
/*let numUsuario = 0;
//let opcion = parseInt(prompt('SELECCIONES LA OPCIÓN DEL TIPO DE JUEGO A JUGAR: \n1. 1-10 \n2. 1-100 \n3. 1-1000 '));
console.log(opcion)
let maxIntentos;
let rangoMax;
let textoRango;


/*  Configurar según la opción elegida
if(opcion === 1){
    maxIntentos = 3;
    rangoMax = 10;
    textoRango = "1 y 10";
} else {
    if(opcion === 2){
        maxIntentos = 7;
        rangoMax = 100;
        textoRango = "1 y 100";
    } else {
        maxIntentos = 10;
        rangoMax = 1000;
        textoRango = "1 y 1000";
    }
}
console.log(maxIntentos);
console.log(rangoMax);
console.log(textoRango);
// Generar número secreto según el rango
let numSecreto = Math.floor(Math.random() * rangoMax) + 1;
let intentos = 1;
console.log(numSecreto);



while(numUsuario != numSecreto){
    numUsuario = parseInt(prompt(`Inserte un Número entre ${textoRango}: `));
    console.log(numUsuario);
    
    if(numUsuario == numSecreto){+
        alert(`Número ingresado es correcto, ${numUsuario}, 
            ${intentos == 1 ? 'vez' : 'veces'} `)
    }else{
        if(numUsuario > numSecreto){
            alert(`El número secreto es MENOR, Ingresaste ${numUsuario}`)
        }else{
            alert(`El número secreto es MAYOR, Ingresaste ${numUsuario}`)
        }
    }
    //palabra = 'veces'
    if(intentos > 2){
        alert(`Lo siento, alcanzaste el número máximo ${intentos} de intentos`);
        break;
    }
    intentos++;
}*/

listaGenerica = [];

lenguajeProgramacion = ['Javascript', ' C ', ' C++', ' Kotlin', ' Python'];

lenguajeProgramacion.push(' Java', ' Ruby', ' GoLang');

function mostrarLista() {
    
    return console.log(`Los lenguajes de programación: ${lenguajeProgramacion}`);
}

function ordenInverso() {
     return console.log(`Los lenguajes de programación Inverso: ${lenguajeProgramacion.reverse()}`);
    
}
mostrarLista();
ordenInverso();

let lista = [1, 2, 3, 4, 5, 6, 7, 8];

function promedioElemntosLista() {
    let suma = 0;
    lista.forEach(num => {
        suma += num;
    });
    let promedio = suma / lista.length;
   return console.log(`El promedio de elementos es: ${promedio}`);
}

promedioElemntosLista();

function numGrandePequeño() {
  let mayor = lista[0];
  let menor = lista[0];
   for (let i= 0; i < lista.length; i++) {
    if(lista[i]> mayor){
           mayor = lista[i];
        }
    if(lista[i]<menor)
        {
           menor = lista[i];
        }
   }
   return console.log(`El número mayor de la lista es: ${mayor}\nEl número menor de la lista es: ${menor} `);
}

numGrandePequeño();


function sumaElemntosLista(lista) {
    let suma = 0;
    lista.forEach(num => {
        suma += num;
    });
   return console.log(`La suma de elementos es: ${suma}`);
}

sumaElemntosLista(lista);



function sumaDosListas(lista1, lista2) {
    return console.log(`${lista1.map((num, index) => num + lista2[index])}`);
}
const lista1 = [19, 28, 37, 46, 55, 64, 73, 82];
const lista2 = [10, 21, 32, 45, 50, 60, 75, 80];
sumaDosListas(lista1, lista2);