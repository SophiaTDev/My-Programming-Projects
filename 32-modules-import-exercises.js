import { obtenerNumCaracteres, name, Student } from "./31-modules-export-exercises.js"

// 4. Importa una función

let myString = "¡Hola, JavaScript!"

console.log(obtenerNumCaracteres(myString))

// 5. Importa una constante

console.log("Nombre: " + name)

// 6. Importa una clase

let student = new Student("Sophia", 22, "Programación")

console.log(student)
student.introducingYourself()

// 8. Importa una función, una constante y una clase por defecto (en caso de que lo permita)

import defaultImport from "./31-modules-export-exercises.js"

console.log(defaultImport(2, 2, 2))
/*console.log("Edad: " + age)
let worker = new Worker("Juan", 30, "Obrero", "$1.700.000")
console.log(worker)*/

// 10. Importa una función, una constante y una clase desde un directorio diferente al anterior

import { sum, job, Animal } from "./folder-modules/00-module-export.js"

console.log(sum(5, 10))
console.log("Trabajo de Juan: " + job)

let animal = new Animal("Mateo", "1 año", "Gato")

console.log(animal)
animal.sound()

