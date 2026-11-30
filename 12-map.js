// statement

let myMap = new Map()

console.log(myMap)

// initialization

myMap = new Map([
    ["name", "Sophia"],
    ["alias", "SophiaDev"],
    ["email", "sofiasosa.studios@gmail.com"]
])

// methods & properties

// set

myMap.set("age", 22)
myMap.set("name", "Sophia Sosa") // si clave no existe agrega un nuevo valor, si existe lo actualiza/modifica

console.log(myMap)

// get

console.log(myMap.get("name")) // recupera el valor de la clave
console.log(myMap.get("surname")) // no existe la clave

// has

console.log(myMap.has("surname")) // se obtiene el booleano false porque la clave no existe
console.log(myMap.has("age")) // obtiene el booleano true porque la clave existe

// delete

myMap.delete("email") // para borrar una clave en concreto
console.log(myMap)

// keys, values & entries

console.log(myMap.keys()) // obtenemos solo las claves del mapa
console.log(myMap.values()) // obtenemos solo los valores, no las claves
console.log(myMap.entries()) // obtenemos las claves y los valores

// size

console.log(myMap.size)

//  clear

myMap.clear() // para borrar todos las claves del map
console.log(myMap)