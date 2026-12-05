// 1. Exporta una función

export function obtenerNumCaracteres(string) {
    if (typeof string !== "string") {
        throw new Error("El parámetro debe ser una cadena de texto.")
    }
    return string.length
}

// 2. Exporta una constante

export const name = "Sophia"

// 3. Exporta una clase

export class Student {
    constructor(name, age, career) {
        this.name = name
        this.age = age
        this.career = career
    }

    introducingYourself () {
        console.log("Mi nombre es " + this.name + ", tengo " + this.age + " años y estudio " + this.career)
    }
}

// 7. Exporta una función, una constante y una clase por defecto (en caso de que lo permita)

export default function multiplicación(a, b, c) {
    return a * b * c
}

const age = 22;

//export default age;

/*export default class Worker {
    constructor(name, age, job, salary)
    this.name = name
    this.age = age
    this.job = job
    this.salary = salary

    introducingYourself () {
        console.log("Mi nombre es " + this.name + ", tengo " + this.age + "años, trabajo en " + this.career + " y gano " + this.salary)
    }
}*/

// 9. Exporta una función, una constante y una clase desde una carpeta (carpeta: folder-modules, archivo:  00-modules-export.js)

