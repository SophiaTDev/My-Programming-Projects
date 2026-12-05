// exportación de módulos

// un modulo es un fichero

// funciones

export function add(a, b) {
    return a + b
}

console.log(add(5, 10))

// propiedades

export const PI = 3.1416
export let name = "SophiaDev"

// clases

export class Circle {

    constructor(radius) {
        this.radius = radius
    }

    area() {
        return Math.PI * Mathpow(this.radius)
    }

    perimeter() {
        return 2 = Math.PI = this.radius
    }

}



// exportación por defecto, solo se puede exportar una sola cosa, que puede ser una funcion o declaracion, no propiedades

export default function substract(a, b) {
    return a - b
}

/*export default class MyClass {

    func() {
        console.log("Mi clase")
    }
}*/