// if, else if, else

// if (si)

let age = 37

if (age == 37) {
    console.log("La edad es 37")
}

// else (si no)

if (age != 37) {
    console.log("La edad no es 37")
} else {
    console.log("La edad es 37")
}

// else if (si no, si)

if (age == 37) {
    console.log("La edad es 37")
} else if (age < 18) {
    console.log("Es menor de edad")
} else {
    console.log("La edad no es 37, ni es menor de edad")
}

// operador ternario

const message = age == 37 ? "La edad es 37" : "La edad no es 37"
console.log(message)

//en caso de if, else if, else

//let day = 0
//let dayName


if (day == 0) {
    dayName = "Lunes"
} else if (day == 1) {
    dayName = "Martes"
} else if (day == 2) {
    dayName = "Miércoles"
} else if (day == 3) {
    dayName = "Jueves"
} else if (day == 4) {
    dayName = "Viernes"
} else if (day == 5) {
    dayName = "Sábado"
} else {
    dayName = "Domingo"
}

// switch

let day = 3
let dayName

switch (day) {
    case 0:
        dayName = "Lunes"
        break
    case 1:
        dayName = "Martes"
        break
    case 2:
        dayName = "Miércoles"
        break
    case 3:
        dayName = "Jueves"
        break
    case 4:
        dayName = "Viernes"
        break
    case 5:
        dayName = "Sábado"
        break
    case 6:
        dayName = "Domingo"
        break
    default:
        dayName = "Número de dia incorrecto"
}

console.log(dayName)