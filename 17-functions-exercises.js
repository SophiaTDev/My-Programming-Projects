// 1. Crea una función que reciba dos números y devuelva su suma

function suma(a, b) {
    console.log(a + b)
}

suma(3, 5)

// 2. Crea una función que reciba un array de números y devuelva el mayor de ellos

let myArray = [1, 2, 3, 4, 5]

function obtenerMayor(array) {
    let mayor = array[0]
    for (let num of array) {
        if (num > mayor) mayor = num
    }
    return mayor
}

console.log(obtenerMayor(myArray))

// 3. Crea una función que reciba un string y devuelva el número de vocales que contiene

let myString = "¡Hola, JavaScript!"

function obtenerNumCaracteres(string) {
    if (typeof texto !== "string") {
        throw new Error("El parámetro debe ser una cadena de texto.");
    }
    return string.length;
}

console.log(obtenerNumCaracteres(myString))

// 4. Crea una función que reciba un array de strings y devuelva un nuevo array con las strings en mayúsculas

myArray = ["stronger", "goodbye", "knees", "alone"]

function mayusArray(arrayofstrings) {
    toUpperCaseArray(arrayofstrings)
    return arrayofstrings
}

console.log(mayusArray(myArray))

// 5. Crea una función que reciba un número y devuelva true si es primo, y false en caso contrario

function booleanPrime(a) {
    if (a <= 1) {
        console.log("no es primo: " + false)
        return
    } 
    for (let i = 2; i < a; i++) {
        if (a % i === 0) {
            console.log("no es primo: " + false)
            return
        }
    }
    console.log("es primo: " + true)
}

booleanPrime(2)
booleanPrime(4)

// 6. Crea una función que reciba dos arrays y devuelva un nuevo array que contenga los elementos comunes entre ambos

let myArray1 = ["avion", "auto", "tren", "moto", "bicicleta"]
let myArray2 = ["trabajo", "tren", "papeles", "auto", "viaje", "pais", "avion"]
let myArray3 = []

function arrayElementCommon(array1, array2, array3) {
    for (let element of array1) {
        if (array2.includes(element)) {
            array3.push(element)
        }
    }
    console.log("array uno: " + array1)
    console.log("array dos: " + array2)
    console.log("array con elementos repetidos: " + array3)
}

arrayElementCommon(myArray1, myArray2, myArray3)


// 7. Crea una función que reciba un array de números y devuelva la suma de todos los números pares

myArray = [1, 2, 3, 4, 5, 6, 7]

function suma(array) {
    let resultado = 0
    for (let numero of array) {
        if (numero % 2 === 0) {
            resultado += numero
        }
    }
    console.log("resultado de la suma de toods los elementos del array: " + resultado)
}

// 8. Crea una función que reciba un array de números y devuelva un nuevo array con cada número elevado al cuadrado

myArray = [2, 4, -3, 0, 5]

function cuadrados(array) {
    let resultado = []
    for (let i = 0; i < arr.length; i++) {
        resultado.push(arr[i] ** 2)
    }
    return resultado
}

console.log(cuadrados(myArray));

// 9. Crea una función que reciba una cadena de texto y devuelva la misma cadena con las palabras en orden inverso

myString = "¡Martes TRECE!"

function invertirPalabras(string) {
    return string.split(" ").reverse().join(" ")
}

console.log(invertirPalabras(myString))

// 10. Crea una función que calcule el factorial de un número dado

function factorial(n) {
    if (n < 0) return undefined
    let resultado = 1
    for (let i = 1; i <= n; i++) {
        resultado *= i
    }
    return resultado
}

console.log(factorial(5))