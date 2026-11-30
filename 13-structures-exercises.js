// 1. Crea un array que almacene cinco animales

myArray = ["tigre", "foca", "gato", "perro", "delfin"]
console.log(myArray)

// 2. Añade dos más. Uno al principio y otro al final

myArray = ["tigre", "foca", "gato", "perro", "delfin"]

myArray.splice(0, 0, "loro")
myArray.splice(6, 0, "hamster")
console.log(myArray)

// 3. Elimina el que se encuentra en tercera posición

myArray.splice(3, 1)
console.log(myArray)

// 4. Crea un set que almacene cinco libros

mySet = new Set(["libro 1", "libro 2", "libro 3", "libro 4", "libro 5"])
console.log(mySet)

// 5. Añade dos más. Uno de ellos repetido

mySet.add("libro 6", "libro 4")
console.log(mySet)

// 6. Elimina uno concreto a tu elección

mySet.delete("libro 6")

// 7. Crea un mapa que asocie el número del mes a su nombre

myMap = new Map([
    [1, "Enero"],
    [2, "Febrero"],
    [3, "Marzo"],
    [4, "Abril"],
    [5, "Mayo"],
    [6, "Junio"],
    [7, "Julio"],
    [8, "Agosto"],
    [9, "Septiembre"],
    [10, "Octubre"],
    [11, "Noviembre"],
    [12, "Diciembre"]
])

// 8. Comprueba si el mes número 5 existe en el map e imprime su valor

console.log(myMap.has(5))

// 9. Añade al mapa una clave con un array que almacene los meses de verano

myMap.set("meses de verano", "diciembre-enero-febrero-marzo")
console.log(myMap)

// 10. Crea un Array, transformalo en un Set y almacénalo en un Map

let myNewArray = [1, 2, 3, 4]
console.log(myNewArray)

myNewSet = new Set(myNewArray)
console.log(myNewSet)

myNewMap = new Map ()
myNewMap.set("numeros", myNewSet)
console.log(myNewMap)