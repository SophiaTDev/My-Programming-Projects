// 1. Crea una variable para cada operación aritmética

let suma = 5 + 10
let resta = 5 - 10
let multiplicacion = 5 * 10
let division = 5 / 10
let modulo = 5 % 10
let exponente = 5**10

// 2. Crea una variable para cada tipo de operación de asignación, que haga uso
// de las variables utilizadas para las operaciones aritméticas

let myVariable = 2
myVariable += suma
myVariable -= resta
myVariable *= multiplicacion
myVariable /= resta
myVariable %= modulo
myVariable **= exponente

// 3. Imprime 5 comparaciones verdaderas con diferentes operadores de comparación

console.log(10 > 5)
console.log(5 < 10)
console.log(5 != 10)
console.log(5 == "5")
console.log(5 === 5)

// 4. Imprime 5 comparaciones falsas con diferentes operadores de comparación

console.log(10 < 5)
console.log(5 > 10)
console.log(5 == 10)
console.log(10 != "10")
console.log(10 === "10")

// 5. Utiliza al operador lógico and

console.log(5 < 10 && 10 > 7)
console.log(7 < 19 && 17 < 6)

// 6. Utiliza el operador lógico or

console.log(5 < 10 || 17 < 6)
console.log(7 < 19 || 10 > 7)

// 7. Combina ambos operadores lógicos

console.log(7 > 19 && 17 < 6 || 8 < 9)
console.log(7 < 19 || 10 < 7 && 5 > 10)

// 8. Añade alguna negación

console.log(!(7 < 19 || 10 > 7))

// 9. Utiliza el operador ternario

const skincare = true

skincare ? console.log("I did my skincare routine") : console.log("I didn't do my skincare routine")

// 10. Combina operadores aritméticos, de comparación y lógicos

console.log(5 + 10 == 15 && 7 > 4 || 8 != 4 + 4)