//Operadores aritmeticos

let a = 5
let b = 10
console.log(a + b) // suma
console.log(a - b) // resta
console.log(a * b) // multiplicacion
console.log(a / b) // division

console.log(a % b) // modulo
console.log(a ** b) // exponente

//Operadores de incremento y decremento

a++ // incremento
console.log(a)

b-- // decremento
console.log(b)

//Operadores de asignacion

let myVariable = 2
console.log(myVariable)
myVariable += 2
console.log(myVariable)

myVariable -= 2
myVariable *= 2
myVariable /= 2
myVariable %= 2
myVariable **= 2

//Operadores de comparacion

console.log(a > b)
console.log(a < b)
console.log(a >= b)
console.log(a <= b)
console.log(a == b)
console.log(a == 6) // igualdad por valor
console.log(a == "6") // igualdad por valor
console.log(a == a)
console.log(a === a) // igualdd por identidad (por tipo y valor)
console.log(a === 6)
console.log(a === "6")
console.log(a != 6)
console.log(a !== "6")
console.log(0 == false)
console.log(1 == false)
console.log(2 == false)
console.log(0 == "")
console.log(0 == " ")
console.log(0 == "hola")
console.log(0 === "")
console.log(undefined == null)
console.log(undefined === null)

// Truthy values

// all positive and negative numbers except the zero
// all strings (except empty string)
// the true boolean

// Falsy values

// 0
// 0n
// null
// undefined
// NaN
// the false boolean
// the empty string ("")

// Operadores lógicos

// and (&&)
console.log(5 > 10 && 15 > 20)
console.log(5 < 10 && 15 < 20)
console.log(5 < 10 && 15 > 20)
console.log(5 > 10 && 15 > 20 && 30 > 40)

// or (||)

console.log(5 > 10 || 15 > 20)
console.log(5 < 10 || 15 < 20)
console.log(5 < 10 || 15 > 20)
console.log(5 > 10 || 15 > 20 || 30 > 40)

console.log(5 > 10 && 15 > 20 || 30 < 40)

// not (!)

console.log(!(5 > 10 && 15 > 20))
console.log(!(5 > 10 || 15 > 20))

// Operadores ternarios

const isRaining = true

isRaining ? console.log("It's raining") : console.log("It's not raining")