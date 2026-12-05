// 1. Crea una función que utilice error correctamente

function ErrorMessage() {
    console.error("¡ERROR!: este comando no existe.")
}

ErrorMessage()

// 2. Crea una función que utilice warn correctamente

function WarnMessage() {
    console.warn("¡ADVERTENCIA!: has escrito mal este comando.")
}

WarnMessage()

// 3. Crea una función que utilice info correctamente

function InfoMessage() {
    console.info("Información Adicional: ...")
}

InfoMessage()

// 4. Utiliza table

let empleado1 = [
    { name: "Mateo" },
    { age: "30" },
    { job: "Cobrador de impuestos" },
    { salary: "$2.500.000" }
]

console.table(empleado1)

// 5. Utiliza group

console.group("Empleado 1:")
console.log("Nombre: Mateo")
console.log("Edad: 30")
console.log("Empleo: Cobrador de impuestos")
console.log("Salario: $2.500.000")
console.groupEnd()

// 6. Utiliza time

console.time("Tiempo de ejecución")

for (let i = 1; i < 10; i++) {
    console.log(i)
}

console.time("Tiempo de ejecución")

// 7. Valida con assert si un número es positivo

let num = -14

console.assert(num < 0, "El número debe ser positivo.")

// 8. Utiliza count

for (let i = 1; i < 10; i++) {
    console.count("Vuelta")
}

console.countReset()

for (let i = 1; i < 10; i++) {
    console.count("Vuelta")
}

// 9. Utiliza trace

function myFunction() {
    myFunction2()
}

function myFunction2() {
    console.trace()
    console.log("¡Hello, World!")
}

myFunction()

// 10. Utiliza clear

console.clear()