// concatenation

let myName = "Sophia"
let greeting = "Hello, " + myName + " ¡Welcome to JavaScript!"
console.log(greeting)
console.log(typeof greeting)

// length

console.log(greeting.length)

// access of characters

console.log(greeting[0])
console.log(greeting[11])

// common methods

console.log(greeting.toUpperCase())
console.log(greeting.toLowerCase())
console.log(greeting.indexOf("Hello"))
console.log(greeting.indexOf("Sophia"))
console.log(greeting.indexOf("SophiaDev"))
console.log(greeting.includes("Hello"))
console.log(greeting.includes("Sophia"))
console.log(greeting.includes("SophiaDev"))
console.log(greeting.slice(0, 10))
console.log(greeting.replace("Sophia", "SophiaDev"))