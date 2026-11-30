// 1. Crea una función que reciba dos números y devuelva su suma

function suma(a, b) {
    console.log(a + b)
}

suma(3, 5)

// 2. Crea una función que reciba un array de números y devuelva el mayor de ellos

let myArray = [1, 2, 3, 4, 5]

function obtenerMayor (array) {
    let mayor = array[0]
    for (let num of array) {
        if (num > mayor) mayor = num
    }
    return mayor
}

console.log(obtenerMayor (myArray))

// 3. Crea una función que reciba un string y devuelva el número de vocales que contiene

let myString = "¡Hola, JavaScript!"

function obtenerVocales (string) {
    for (i = 0; i < string.length; i++) {
    } return i
}

console.log(obtenerVocales (myString))

// 4. Crea una función que reciba un array de strings y devuelva un nuevo array con las strings en mayúsculas

myArray = ["stronger", "goodbye", "knees", "alone"]

function mayusArray(arrayofstrings) {
    toUpperCaseArray(arrayofstrings)
    return arrayofstrings
}

console.log(mayusArray(myArray))

// 5. Crea una función que reciba un número y devuelva true si es primo, y false en caso contrario

function booleanPrime (a) {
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

// 7. Crea una función que reciba un array de números y devuelva la suma de todos los números pares

// 8. Crea una función que reciba un array de números y devuelva un nuevo array con cada número elevado al cuadrado

// 9. Crea una función que reciba una cadena de texto y devuelva la misma cadena con las palabras en orden inverso

// 10. Crea una función que calcule el factorial de un número dado