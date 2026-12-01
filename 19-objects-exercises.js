// 1. Crea un objeto con 3 propiedades

let myObject = {
    name: "Kevin",
    age: 22,
    alias: "KevinDev"
}

// 2. Accede y muestra su valor

console.log(myObject)

// 3. Agrega una nueva propiedad

myObject.job = "Programador"

// 4. Elimina una de las 3 primeras propiedades

delete myObject.age

// 5. Agrega una función e invócala

myObject.walk = function () {
    console.log("La persona camina.")
}

myObject.walk()

// 6. Itera las propiedades del objeto

for (let key in myObject) {
    console.log(key + ": " + myObject[key])
}

// 7. Crea un objeto anidado

let myObject2 = {
    name: "Ale",
    age: 26,
    alias: "AleDev",
    walk: function () {
        console.log("La persona camina.")
    },
    job: {
        name: "Programador",
        exp: 8,
        work: function () {
        console.log(`${this.name} trabaja.`)
        }
    }
}

// 8. Accede y muestra el valor de las propiedades anidadas

console.log(myObject2.job.name)
console.log(myObject2.job.exp)
console.log(myObject2.job.work())

// 9. Comprueba si los dos objetos creados son iguales

console.log(myObject.name == myObject2.name)
console.log(myObject.age == myObject2.age)
console.log(myObject.alias == myObject2.alias)

// 10. Comprueba si dos propiedades diferentes son iguales

console.log(myObject.name == myObject2.alias)