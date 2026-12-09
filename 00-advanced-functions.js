// funciones avanzadas

// Ciudadanos de primera clase

const greet = function (name) {
    console.log("Hola " + name)
}

greet("Sophia")

function processGreeting(greetFunction, name) {
    greetFunction(name)
}

function returnGreeting(name) {
    return greet
}

processGreeting(greet, "SophiaDev")
const greet2 = returnGreeting()
greet2("Sophia Sosa")

// Arrow functions avanzadas

// - Retorno implícito
const multiply = (a, b) => a * b
console.log(multiply(2, 5))

// - this léxico
const handler = {
    name: "Sophia",
    greeting: function() {
        console.log("Hola, " + this.name)
    },
    arrowGreeting: function() {
        const arrow = () => {
            console.log("Hola, " + this.name)
        }
        arrow()
    }
}

handler.greeting()
handler.arrowGreeting();

// IIFE (Expresión de Función Invocada Inmediatamente)

// - IIFE clásico
(function () {
    console.log("IIFE clásico")
})();

(() => {
    console.log("IIFE con arrow function")
})();

// Parámetros Rest (...)

function sum(...numbers) {
    let result = 0
    for (let number of numbers) {
        result += number
    }
    return result
}

console.log(sum(1, 2, 3, 4, 5))
console.log(sum(10, 15))

// Operadores spread (...)

const numbers = [1, 2, 3]
// si el array tiene más valores no hay problema, si tiene menos, el console.log es nulo
function sumWithSpread(a, b, c) {
    return a + b + c
}

console.log(sumWithSpread(1, 2, 3)) // sin spread
console.log(sumWithSpread(...numbers)) // con spread

// Closures (Clausuras)

function createCounter() {
    let counter = 0
    return function() {
        counter++
        console.log("Contador: " + counter)
    }
}

const counter = createCounter()

counter()
counter()
counter()
counter()

const counter2 = createCounter()

counter2()
counter2()
counter2()
counter2()

// Recursividad

function factorial(n) {
    if (n <= 1) {
        return 1
    }
    return n * factorial(n - 1)
}

console.log(factorial(5))

// Funciones parciales

function partialSum(a) {
    return function(b, c) {
        return sum([a, b, c])
    }
}

const sumWith = partialSum(4)
console.log(sumWith(2, 3)) // 9
console.log(sumWith(1, 2)) // 7

// Currying

function currySum(a) {
    return function (b) {
        return function (c) {
            return function (d) {
                return sum(a, b, c, d)
            }
        }
    }
}

const sumAB = currySum(1)(2) // AB, 3
const sumC = sumAB(3) // C, 6
console.log(sumC(3)) // D, 9
console.log(sumC(4)) // D, 10
console.log(sumAB(5)(7)) // C, D, 15

// Callbacks

function processData(data, callback) {
    const result = sum(...data)
    callback(result)
}

function processResult(result) {
    console.log(result)
}

function processResult2(result) {
    console.log("Mi resultado es: ", result)
}

processData([1, 2, 3], processResult)
processData([1, 2, 3], processResult2)
processData([1, 2, 3], (result) => {
    console.log("Mi resultado en la arrow function es: ", result)
})