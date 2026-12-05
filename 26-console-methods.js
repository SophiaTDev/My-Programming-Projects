// log

console.log("¡Hola, JavScript!")

// error

console.error("Este es un mensaje de error.")
console.error("Error al conectarse a la base de datos: ", new Error("Conexión fallida."))

// warn

console.warn("Este es un mensaje de advertencia.")

// info

console.info("Este es un mensaje de información adicional.")

// table

let data = [
    ["Sophia", 22],
    ["Sara", 32]
]

console.table(data)

data = [
    { name: "Sophia", age: 22 },
    { name: "Sara", age: 32 }
]

console.table(data)

// group

console.group("Usuario:")
console.log("Nombre: Sophia")
console.log("Edad: 22")
console.groupEnd()

// time

console.time("Tiempo de ejecución 2")

for (let i = 0; i < 10000; i++) {

}

console.timeEnd("TIempo de ejecución 1")

for (let i = 0; i < 10000; i++) {

}

console.time("Tiempo de ejecución 2")

for (let i = 0; i < 10000; i++) {

}

console.timeEnd("TIempo de ejecución 1")

// assert

let age = 17 // si se cumple no muestra nada, si no se cumple muestra una advertencia
console.assert(age >= 18, "El usuario debe ser mayor de edad.")

// count

console.count("Click")
console.count("Click")
console.count("Click")
console.countReset("Click")
console.count("Click")

// trace

function funcA() {
    funcB()
}

function funcB() {
    console.trace("Seguimiento de la ejecución.")
}

funcA()

// clear

//console.clear() // limpia la consola

// lo pongo como comentario para que cuando ejecuten el código muestre los anteriores comandos