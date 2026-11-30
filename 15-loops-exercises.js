// 1. Crea un bucle que imprima los numeros del 1 al 20

for (let i = 1; i <= 20; i++) {
    console.log(i)
}

// 2. Crea un bucle que sume todos los numeros del 1 al 100

let suma = 0

for (i = 1; i <= 100; i++) {
    suma += i
    console.log("La suma de todos los numeros del 1 al 100: " + suma)
}

// 3. Crea un bucle que imprima todos los numeros pares entre 1 y 50

for (i = 0; i <= 50; i+= 2) {
    console.log(i)
}

// 4. Dado un array de nombres, usa un bucle para imprimir cada nombre en la consola

let myArray = ["Lautaro", "Ezequiel", "Cocaro", "Gallardo"]

for (let valor of myArray) {
    console.log(valor)
}

// 5. Escribe un bucle que cuente el número de vocales en una cadena de texto

let myString = "¡Hola, Lautaro!"

for (let valor of myString) {
    console.log(valor)
}

// 6. Dado un array de números, usa un bucle para multiplicar todos los números y mostrar el producto

let myNewArray = [1, 2, 3, 4, 5]
let producto = 1

for (i = 0; i < myNewArray.length; i++)  {
    producto *= myNewArray[i]
    console.log("El producto es: " + producto)
}

// 7. Escribe un bucle que imprima la tabla de multiplicar del 5

for (let i = 1; i <= 10; i++) {
    resultado = 5 * i
    console.log(`5 x ${i} = ` + resultado);
}

// 8. Usa un bucle para invertir una cadena de texto

let resultado = '';

for (let i = cadena.length - 1; i >= 0; i--) {
resultado += cadena[i];
console.log(resultado)
}

// 9. Usa un bucle para generar los primeros 10 numeros de la secuencia de Fibonacci

let a = 0
let b = 1

console.log(a)
console.log(b)

for (i = 2; i < 10; i++) {
    let siguiente = a + b
    console.log(siguiente)
    a = b
    b = siguiente
}

// 10. Dado un array de números, usa un bucle para crear un nuevo array que contenga solo los numeros mayores a 10

let myArray3 = [3, 15, 6, 18, 43, 2, 56]
let myArray4 = []

for (i = 0; i < myArray3.length; i++) {
    if (myArray3[i] > 10) {
        myArray4.push(myArray3[i])
    }
}

console.log(myArray4)