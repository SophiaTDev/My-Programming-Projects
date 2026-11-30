// statement

let mySet = new Set()
console.log(mySet)

//initialization

mySet = new Set(["Sophia", "Sosa", "SophiaDev", 24, true, "sofiasosa.studios@gmail.com"])
console.log(mySet)

// common methods

// add & delete

mySet.add("Female")
console.log(mySet)

mySet.delete("Female")
console.log(mySet)

console.log(mySet.delete("Sophia")) // devuelve el booleano true porque el elemento existe y fue removido
console.log(mySet.delete(4)) // devuelve un false porque el elemento no existe y no puede ser removido
console.log(mySet)

// has

mySet.has("Sosa") // true porque el set tiene el elemento
mySet.has("Sophia") // false porque el set no tiene el elemento, ya que lo borramos

// size

console.log(mySet.size) // devuelve la cantidad de elementos que tiene el set

// convert a set into an array

let myArray = Array.from(mySet)
console.log(myArray)

// convert an array into a set

mySet = new Set(myArray)
console.log(mySet)

// los sets no admiten duplicados, los arrays si / sets don't allow duplicates, arrays do

mySet.add("Sosa")
console.log(mySet)

// pero si son distintos si se puede / but if they are different, then it’s possible

mySet.add("sosa")
console.log(mySet)