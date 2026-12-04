// 1. Captura una excepción utilizando try-catch

let myArray

try {
    console.log(myArray[0])
    console.log("Finaliza la ejecución sin errores")
} catch (error) {
    console.log("Se ha producido un error:", error.message)
}

// 2. Captura una excepción utilizando try-catch y finally

try {
    console.log(myArray[0])
    console.log("Finaliza la ejecución sin errores")
} catch (error) {
    console.log("Se ha producido un error: ", error.message)
} finally {
    console.log("Este código se ejecuta siempre haya habido error o no")
}

// 3. Lanza una excepción genérica

try {
    throw new Error("Se ha producido un error génerico")
} catch (error) {
    console.log(error.message)
}

// 4. Crea una excepción personalizada

class AllNameIntegerError extends Error {
    constructor(message, name, surname) {
        super(message)
        this.name = name
        this.surname = surname
    }

    printAllName() {
        console.log(this.name + this.surname)
    }
}

// 5. Lanza una excepción personalizada

try {
    throw new AllNameIntegerError("Este es mi error personalizado")
} catch (error) {
    console.log(error.name + ": " + error.message)
    error.printAllName()
}

// 6. Lanza varias excepciones según una lógica definida

let number = -5

try {
    if (number < 0) {
        throw new RangeError("Es negativo")
    } else if (number === 0) {
        throw new Error("Es cero")
    }
    console.log("Es válido")
} catch (error) {
    console.log(error.message)
}

// 7. Captura varias excepciones en un mismo try-catch

try {
    console.log(validateAge("5"))
} catch (error) {
    if (error instanceof TypeError) {
        console.log("Se ha producido un error de tipo: ", error.message)
    } else if (error instanceof Error) {
        console.log("Se ha producido un error: ", error.message)
    }
    
}

// 8. Crea un bucle que intente transformar un float cada valor y capture y muestre los errores

let myArrayValues = ["10.5", "3.14", "hola", "42", "abc"]

for (let value of myArrayValues) {
    try {
        let number = parsefloat(value)

        if (isNaN(number)) {
            throw new Error (value + " no es un float válido")
        }

        console.log("Convertido: ", number)
    } catch (error) {
        console.log("Error:", error.message)
    }
}

// 9. Crea una función que verifique si un objeto tiene una propiedad específica y lance una excepción personalizada


function validateAge(edad) {
    if (typeof edad !== "Number") {
        throw new TypeError("La edad debe ser un número")
    }
    if (edad < 0) {
        throw new RangeError("La edad no puede ser negativa")
    }
    if (edad < 18) {
        throw new Error("Debes ser mayor de edad")
    }
    return "Acceso permitido"
}

try {
    validateAge(-7)
} catch (error) {
    console.log(error.name + ": " + error.message)
}

// 10. Crea una función que realice reintentos en caso de error hasta un máximo de 10

function startTheCar() {
    for (let try1 = 1; try1 <= 10; try1++) {
        try {
            if (intento < 6) throw new Error("No arranca")
                console.log("Arrancó en el intento: " + try1)
            return
        } catch (error) {
            console.log("Intento " + try1 + ": " + error.message)
        }
    }
    console.log("Se quedó sin batería")
}

startTheCar()

