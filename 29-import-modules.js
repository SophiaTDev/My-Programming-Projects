// importación de módulos

import { add, PI, name, Circle } from "./28-export-modules.js";

import defaultImport from "./28-export-modules.js"

// funciones

console.log(add(5, 10))

// propiedades

console.log(PI)
console.log(name)

// clases

let circle = new Circle(10)
console.log(circle.radius)
console.log(circle.area())
console.log(circle.area().toFixed())
console.log(circle.area().toFixed(2))



// importación por defecto

console.log(defaultImport(5, 10))

/*let myClass = new defaultImport()
myClass.func()*/

// proyecto modular

//import { MyImport } from "./directory/file.js"