let myArray = []
let myArray2 = new Array()

console.log(myArray)
console.log(myArray2)

myArray = [3]
myArray2 = new Array(3)

console.log(myArray)
console.log(myArray2)

myArray = [1, 2, 3, 4]
myArray2 = new Array(1, 2, 3, 4)

console.log(myArray)
console.log(myArray2)

myArray = ["Sophia", "Sosa", "SophiaDev", 65, true]
myArray2 = new Array("Sophia", "Sosa", "SophiaDev", 65, true)

console.log(myArray)
console.log(myArray2)

myArray2 = new Array(3)
myArray2[0] = "Sophia"
myArray2[1] = "Sosa"
myArray2[2] = "SophiaDev"

console.log(myArray2)

myArray = []
myArray[0] = "Sophia"
myArray[1] = "Sosa"
myArray[2] = "SophiaDev"

console.log(myArray)

// Common Methods

myArray = []

// push y pop

myArray.push("Sophia") // para introducir elementos en el array
myArray.push("Sosa")
myArray.push("SophiaDev")
myArray.push(65)

console.log(myArray)

myArray.pop() // elimina el último elemento del array
console.log(myArray.pop()) // elimina el último y lo devuelve

console.log(myArray)

// shift y unshift

myArray.shift() // elimina el primer elemento del array
console.log(myArray.shift()) // elimina el primero y lo devuelve

console.log(myArray)

myArray.unshift("Sophia", "SophiaDev")
console.log(myArray)

// length

console.log(myArray.length)

// clear

myArray = []
myArray.length = 0 // alternativa
console.log(myArray)

// slice

myArray = ["Sophia", "Sosa", "SophiaDev", 65, true]

let myNewArray = myArray.slice(1, 2) // solo tiene en cuenta el elemento 1 de la lista

console.log(myArray)
console.log(myNewArray)

myNewArray = myArray.slice(1, 3) // tiene en cuenta los elementos 1 y 2 de la lista

console.log(myArray)
console.log(myNewArray)

// splice

myArray.splice(1, 3) // elimina desde el elemento 1, 3 elementos por delante
console.log(myArray)

myArray = ["Sophia", "Sosa", "SophiaDev", 65, true]

myArray.splice(1, 2, 3) // elimina desde el elemento 1, 2 elementos y desde esa posición de la lista (1) se agrega el 3
console.log(myArray)