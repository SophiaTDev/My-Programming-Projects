function myFunc() {
    console.log("¡Hola, función!")
}

for (let i = 0; i < 5; i++) {
    myFunc()
}

// con parámetros

function myFuncWithParams(name) {
    console.log("¡Hola, " + name + "!")
}

myFuncWithParams("Sophia")
myFuncWithParams("SophiaDev")

// funciones anónimas

const myFunc2 = function(name) {
    console.log("¡Hola" + name + "!")
}

myFunc2("Sophia Sosa")

// arrow functions

const myFunc3 = (name) => {
    console.log("¡Hola " + name + "!")
}

const myFunc4 = (name) => console.log("¡Hola " + name + "!")

myFunc3("Sophia Sosa")
myFunc4("Sophia Sosa")

// parámetros

function sum(a, b) {
    console.log(a + b)
}

sum(5, 10)
sum(5) // NaN
sum() // NaN

function defaultSum(a = 0, b = 0) {
    console.log(a + b)
}

// por defecto

defaultSum()
defaultSum(5)
defaultSum(5, 10)
defaultSum(b = 5)

// retorno de valores

function mult(a, b) {
    return a * b
}

console.log(mult(5, 10))

let result = mult(5,10)
console.log(result)

// funciones anidadas

function extern() {
    console.log("Función externa")
    function intern() {
        console.log("Función interna")
    }
    intern()
}

extern()
// intern() Error: fuera del scope (alcance)

// funciones de orden superior

function applyFunc(func, param) {
    func(param)
}

applyFunc(myFunc4, "Función de orden superior")

// forEach

myArray = [1, 2, 3, 4]

mySet = newSet(["Sophia",  "Sosa", "SophiaDev", 22, true, "sofiasosa.studios@gmail.com"])

myMap = new Map([
    ["name", "Sophia"],
    ["email", "sofiasosa.studios@gmail.com"],
    ["age", 22]
])

myArray.forEach(function (value) {
    console.log(value)
})

myArray.forEach((value) => console.log(value))

mySet.forEach((value) => console.log(value))

myMap.forEach((value) => console.log(value))