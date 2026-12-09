// Estructuras avanzadas

// Arrays avanzados

// - Métodos funcionales

// forEach

let numbers = [1, 2, 3, 4, 5, 6]

numbers.forEach(element => console.log(element))

// map

let doubled = numbers.map(element => element * 2)
console.log(doubled)

// filter

let evens = numbers.filter(element => element % 2 === 0)
console.log(evens)

// reduce

let sum = numbers.reduce((result, current) => result + current, 5)
console.log(sum)

// - Manipulación

// flat

let nestedArray = [1, [2, [3, [4]]]]
console.log(nestedArray)

let flatArray = nestedArray.flat(1)
console.log(flatArray)

flatArray = nestedArray.flat(2)
console.log(flatArray)

flatArray = nestedArray.flat(3)
console.log(flatArray)

// flatMap

let phrases = ["Hola mundo", "Adiós Mundo"]
let words = phrases.flatMap(phrase => phrase.split(" "))
console.log(words)

// - Ordenación

// sort

let unsorted = ["b", "a", "d", "c"]
let sorted = unsorted.sort()
console.log(sorted)

unsorted = [6, 2, 5, 4, 7, 3]
sorted = unsorted.sort((a, b) => a - b)
console.log(sorted)

// reverse

sorted.reverse()
console.log(sorted)

// - Búsqueda

// includes

console.log(sorted.includes(4))
console.log(sorted.includes(5))

// find

// sorted = [3, 7, 9] // undefined

let firstEven = sorted.find(element => element % 2 === 0)
console.log(firstEven)

// findIndex

// sorted = [3, 7, 9] // -1

let firstEvenIndex = sorted.findIndex(element => element % 2 === 0)
console.log(firstEvenIndex)

// Sets avanzados

// - Operaciones

// Eliminación de duplicados

let numbersArray = [1, 2, 2, 3, 4, 5, 6, 6]

// En Set

let numbersSet = new Set(numbersArray)
console.log(numbersSet)

// En Array

numbersArray = [...new Set(numbersArray)]
console.log(numbersArray)

// Unión

const setA = new Set([1, 2, 3])
const setB = new Set([2, 3, 4, 5])
const union = new Set([...setA, ...setB])
console.log(union)

// Intersección

const intersection = new Set([...setA].filter(element => setB.has(element)))
console.log(intersection)

// Diferencia

const difference = new Set([...setA].filter(element => !setB.has(element)))
console.log(difference)

// Conversión

console.log([...setA])

// - Iteración

// forEach

setA.forEach(element => console.log(element))

// Maps avanzados

let myMap = new Map([
    ["name", "Sophia"],
    ["alias", "SophiaDev"],
    ["age", 22]
])

myMap.forEach((value, key) => console.log(key + ": " + value))

// - Conversión

// Mapa a Array

const arrayFromMap = Array.from(myMap)
console.log(arrayFromMap)

// Mapa a Objeto

const objectFromMap = Object.fromEntries(myMap)
console.log(objectFromMap)

// Objecto a Mapa

const mapFromObject = new Map(Object.entries(objectFromMap))
console.log(mapFromObject)