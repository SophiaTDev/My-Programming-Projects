// 1. Crea una función que retorne a otra función

function inputNum(num) {
    return function multiply(num2) {
        return num * num2
    }
}

console.log("Resultado de la multiplicación: " + inputNum(2)(3)) // 6

// 2. Implementa una función currificada que multiplique 3 números

function currySum(a) {
    return function (b) {
        return function (c) {
            return a * b * c
        }
    }
}

console.log("Resultado de la multiplicación: " + currySum(1)(2)(3)) // 6

// 3. Desarrolla una función recursiva que calcule la potencia de un número 
// elevado a un exponente

function numExponent(n, n2) {
    if (n <= 1) {
        return 1
    }
    return n ** n2
}

console.log("Resulado de la potencia: " + numExponent(2, 3)) // 8

// 4. Crea una función createCounter() que reciba un valor inicial y 
// retorne un objeto con métodos de increment(), decrement() y getValue(), 
// utilizando un closure para mantener el estado

function createCounter(initialValue) {
    let value = initialValue
    return {
        increment() {
            value++
            return value
        }, decrement () {
            value--
            return value
        }, getValue () {
            return value
        }
    }
}

const counter = createCounter(3)

counter.increment() // 4
counter.increment() // 5
console.log("Resultado del contador: " + counter.getValue()) // 5

// 5. Crea una función sumManyTimes(multiplier, ...numbers) que primero 
// sume todos los números (usando parámetros Rest) y luego multiplique 
// el resultado por multiplier

function sum(...array) {
    let result = 0
    for (let number of array) {
        result += number
    }
    return result
}

const numbers = [1, 2, 3]

function sumManyTimes(multiplier, ...array) {
    let result = sum(...array)
    return multiplier * result
}

console.log("Resultado de la multiplicación: " + sumManyTimes(2, ...numbers)) // 12

// 6. Crea un Callback que se invoque con el resultado de la suma de 
// todos los números que se le pasan a una función

const numbers2 = [1, 2, 3, 4]

function sumNumbers(array, callback) {
    let result = sum(...array)
    callback(result)
}

sumNumbers(numbers2, (result) => {
    console.log("Resultado de la suma: " + result)
}) // 10


// 7. Desarrolla una función parcial

function partialRest(a) {
    return function(b, c) {
        return a - b - c
    }
}

const restWith = partialRest(54)
console.log("Resultado de la resta: " + restWith(12, 10)) // 32

// 8. Implementa un ejemplo que haga uso de Spread

const numbers3 = [15, 15, 12]

function calculeNumbers(division, ...array) {
    let result = sum(...array)
    return result / division
}

console.log("Resultado de la división: " + calculeNumbers(6, ...numbers3)) // 7

// 9. Implementa un retorno implícito

const division = (a, b) => a / b
console.log("Resultado de la división: " + division(64, 8)) // 8

// 10. Haz uso del this léxico

const animal = {
    name: "Mateo",
    sound: function() {
        console.log("Miau, hola soy " + this.name)
    },
    arrowSound: function() {
        const arrow = () => {
            console.log("Miau, hola soy " + this.name)
        }
        arrow()
    }
}

animal.sound()
animal.arrowSound()