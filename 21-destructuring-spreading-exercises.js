// 1. Usa desestructuración para extraer los dos primeros elementos de un array

let myArray = [1, 2, 3, 4]
let [myValue0, myValue1] = myArray
console.log(myValue0)
console.log(myValue1)

// 2. Usa una destructuración en un array y asigna un valor predeterminado a una variable

let [myValue2, myValue3, myValue4 = 0] = myArray
console.log(myValue2)
console.log(myValue3)
console.log(myValue4)

// 3. Usa desestructuración para extraer dos propiedades de un objeto

let myObject = {
    name: "Kevin",
    age: 22,
    alias: "KevinDev"
}

let { name, age } = myObject
console.log(name)
console.log(age)

// 4. Usa destructuracion para extraer dos propiedades de un objeto y asignalas
// a nuevas variables con nombres diferentes

let { name: myName, age: myAge} = myObject
console.log(myName)
console.log(myAge)

// 5. Usa desetructuración para extraer una dos propiedades de un objeto anidado

let myObject2 = {
    name: "Kevin",
    age: 22,
    alias: "KevinDev",
    walk: function () {
        console.log("La persona camina.")
    },
    job: {
        name: "Programador",
        exp: 6,
        work: function () {
        console.log("La persona trabaja.")
        }
    }
}

let { walk, job } = myObject2
console.log(walk())
console.log(job.name)

// 6. Usa propagación para combinar dos arrays en uno nuevo

let myArray2 = [5, 6, 7, 8]
let myArray3 = [...myArray, ...myArray2]
console.log(myArray3)

// 7. Usa propagación para crear una copia de un array

let myArray4 = [...myArray]
console.log(myArray4)

// 8. Usa propagación para combinar dos objetos en uno nuevo

let myObject3 = {...myObject, ...myObject2}
console.log(myObject3)

// 9. Usa propagación para crear una copia de un objeto

let myObject4 = {...myObject}
console.log(myObject4)

// 10. Combina una desetructuración y propagación

let [myValue5, myValue6, ...myArray5] = myArray
console.log(myValue5)
console.log(myValue6)
console.log(myArray5)

let { name: myName2, job: { name: jobName2 }, ...myObject5 } = myObject2
console.log(myName2)
console.log(jobName2)
console.log(myObject5)