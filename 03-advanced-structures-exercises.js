// 1. Utiliza map, filter y reduce para crear un ejemplo diferente a la lección

let numbers = [56, 20, 60, 44]

console.log("Números por default:" + numbers)

let divided = numbers.map(element => element / 4)
console.log("Números divididos por 4: " + divided)

let evens = divided.filter(element => !(element % 2 === 0))
console.log("Números impares: " + evens)

let sum = divided.reduce((result, current) => result + current)
console.log("Resultado de la suma de números divididos: " + sum)

// 2. Dado un array de números, crea uno nuevo con dichos números elevados 
// al cubo y filtra sólo los números pares

numbers = [2, 3, 4, 5]
console.log("Números al default: " + numbers)

let exponent = numbers.map(element => element ** 3)
console.log("Números elevados al cubo: " + exponent)

evens = exponent.filter(element => element % 2 === 0)
console.log("Números pares de los números elevados al cubo: " + evens)

// 3. Utiliza flat y flatMap para crear un ejemplo diferente al de la lección

let myArray = ["Natalia", ["Sofia", ["Sosa", [1, 2, 3, 4]]]]
console.log("Array por default: " + myArray.flat(0))

myArray = myArray.flat(2)
console.log(myArray)

let names = ["Natalia Kevin Nahuel", "Kiara Alejo"]
console.log("Nombres juntos: " + names)

let words = names.flatMap (name => name.split(" "))
console.log("Nombres por separado: " + words)

// 4. Ordena un array de números de mayor a menor

let unsorted = [3, 5, 2, 9, 8, 1, 6]
let sorted = unsorted.sort((a, b) => a - b)
console.log(sorted)

// 5. Dados dos sets, encuentra la unión, intersección y diferencia de ellos

const set1 = new Set(["Mateo", "Juan", "Santiago", "Tomás", "Judas", "Simón"])
const set2 = new Set(["Santiago", "Andrés", "Ramah", "Judas", "Maria", "Tadeo"])
const union = new Set([...set1, ...set2])
console.log(union)

const intersection = new Set([...set1].filter(element => set2.has(element)))
console.log(intersection)

const difference = new Set([...set1].filter(element => !set2.has(element)))
console.log(difference)

// 6. Itera los resultados del ejercicio anterior

union.forEach(element => console.log(element))
intersection.forEach(element => console.log(element))
difference.forEach(element => console.log(element))

// 7. Crea un mapa que almacene información de usuarios (nombre, edad y 
// email) e itera los datos

let myMap = new Map([
    ["name", ["Sophia", "Juan", "Kevin"]],
    ["age", [22, 31, 26]],
    ["email", ["sophia@gmail.com", "juan@gmail.com", "kevin@gmail.com"]]
])

myMap.forEach((value, key) => { console.log(key + ": ", value) })

// 8. Dado el mapa anterior, crea un array sólo con los nombres

names = myMap.get("name")
console.log(names)

// 9. Dado el mapa anterior, obtén un array con los email de los usuarios 
// mayores de edad y transfórmalo en un set

let ages = myMap.get("age")
let emails = myMap.get("email")

let myArray2 = emails.filter((emails, index) => { return ages[index] >= 18 })

let mySet = new Set(myArray2)
console.log(mySet)

// 10. Transforma el mapa de un objeto, a continuación, tranforma el objeto 
// en un mapa con clave el email de cada usuario y como valor todos los 
// datos del usuario

const myObject = Object.fromEntries(myMap)
console.log(myObject)

const newMap = new Map()

myObject.email.forEach((email, index) => { newMap.set(email, { name: myObject.name[index], age: myObject.age[index], email: email })})
console.log(newMap)