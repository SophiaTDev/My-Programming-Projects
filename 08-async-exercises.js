// 1. Crea una función para saludar que reciba un nombre y un callback
//      El callback debe ejecutarse después de 2 segundos y mostrar en consola "Hola, [nombre]"

function greet(nombre, callback) {
    setTimeout(() => {
        callback(nombre)
    }, 2000)
}

greet("Sophia", (nombre) => {
    console.log("Hola, " + nombre)
})

// 2. Crea tres funciones task1(callback), task2(callback), task3(callback)
//      Cada función debe tardar 1 segundo en ejecutarse y luego llamar al callback

function task1(callback) {
    setTimeout(() => {
        console.log("Tarea completada")
        callback()
    }, 1000)
}

function task2(callback) {
    setTimeout(() => {
        console.log("Tarea completada")
        callback()
    }, 1000)
}

function task3(callback) {
    setTimeout(() => {
        console.log("Tarea completada")
        callback()
    }, 1000)
}

task1(() => {
    task2(() => {
        task3(() => {
            console.log("Todas las tareas han sido completadas")
        })
    })
})

// 3. Crea una función para verificar un número que retorne una Promesa
//      Si el número es par, la promesa se resuelve con el mensaje "Número par"
//      Si el número es impar, la promesa se rechaza con el mensaje "Número impar"

const oddOrEven = (num) => {
    return new Promise((resolve, reject) => {
    setTimeout(() => {
        const isEven = num % 2 === 0
        if (isEven) {
            resolve("El número es par")
        } else {
            reject("El número es impar")
        }
    }, 3000)
})
}

oddOrEven(4)
    .then(result => console.log(result))
    .catch(error => console.log(error))

// 4. Crea tres funciones que devuelvan promesas:
//      firstTask(): tarda 1s y muestra "Primera tarea completada"
//      secondTask(): tarda 2s y muestra "Segunda tarea completada"
//      thirdTask(): tarda 1.5s y muestra "Tercera tarea completada"

function firstTask() {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log("Primera tarea completada")
            resolve()
        }, 1000)
    })
}

function secondTask() {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log("Segunda tarea completada")
            resolve()
        }, 2000)
    })
}

function thirdTask() {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log("Tercera tarea completada")
            resolve()
        }, 1500)
    })
}

firstTask()
    .then(secondTask)
    .then(thirdTask)
    .then(() => {
        console.log("Todas las tareas con promesa han sido completadas")
    })

// 5. Transforma el ejercicio anterior de Promesas en una función async/await llamada executeTasks()

function wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms))
}

async function executeTasks() {
    await firstTask()
    await secondTask()
    await thirdTask()
    console.log("Todas las tareas con promesa han sido completadas")
}

executeTasks()

// 6. Crea una función getUser(id) que devuelva una promesa y simule una llamada a una API (que se demore 2s)
//      Si el id es menor a 5, la promesa se resuelve con { id, nombre: "Usuario " + id }
//      Si el id es 5 o mayor, la promesa se rechaza con el mensaje "Usuario no encontrado"
//      Usa async/await para llamar a getUser(id) y maneja los errores con try/catch

function getUser(id) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (id < 5) {
                resolve({ id, nombre: "Usuario " + id })
            } else {
                reject("Usuario no encontrado")
            }
        }, 2000)
    })
}

getUser(4)
    .then(result => console.log(result))
    .catch(error => console.log(error))

getUser(6)
    .then(result => console.log(result))
    .catch(error => console.log(error))

async function showUser(id) {
    try {
        console.log("Buscando usuario...")
        const user = await getUser(id)
        console.log("Éxito:", user)
    } catch (error) {
        console.log("Error: ", error)
    }
}

showUser(3)
showUser(7)

// 7. Intenta predecir el resultado de este código antes de ejecutarlo en la consola:
//      console.log("Inicio")
//      setTimeout(() => console.log("setTimeout ejecutado"), 0)
//      Promise.resolve().then(() => console.log("Promesa resuelta"))
//      console.log("Fin")

console.log("Inicio")
setTimeout(() => console.log("setTimeout ejecutado"), 0)
Promise.resolve().then(() => console.log("Promesa resuelta"))
console.log("Fin")

/*
1. Inicio
2. Fin
LOS CODIGOS SINCRONOS (CALL STACK) SE EJECUTAN INMEDIATAMENTE

3. Promesa resuelta
LAS MICROTAREAS (PROMESAS) TIENEN ALTA PRIORIDAD Y SE EJECUTAN LUEGO DE LOS CODIGOS SINCRONOS

4. setTimeout ejecutado
LAS MACROTAREAS (SETTIMEOUT) AUNQUE TENGA 0 MILISEGUNDOS, ESTE ESPERA QUE LOS CODIGOS SINCRONOS 
Y LAS MICROTAREAS SE EJECUTEN PRIMERO */

// 8. Crea tres funciones que devuelvan promesas con tiempos de espera distintos
//      A continuación, usa Promise.all() para ejecutarlas todas al mismo tiempo y mostrar "Todas las promesas resueltas" cuando terminen

function getUser(id) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (id < 5) {
                resolve({ id, nombre: "Usuario " + id })
            } else {
                reject("Usuario no encontrado")
            }
        }, 2000)
    })
}

function functionOne() {
    return new Promise(() => {
        setTimeout(() => {
            console.log("Funcion 1")
        }, 1300)
    })
}

function functionTwo() {
    return new Promise(() => {
        setTimeout(() => {
            console.log("Funcion 2")
        }, 2000)
    })
}

function functionThree() {
    return new Promise(() => {
        setTimeout(() => {
            console.log("Funcion 3")
        }, 600)
    })
}

Promise.all([functionOne, functionTwo, functionThree])
    .then((result) => {
        console.log(result);
    })
    .catch((error) => {
        console.error(error);
    })

// 9. Crea una función waitSeconds(segundos) que use setTimeout dentro de una Promesa para esperar la cantidad de segundos indicada
//      A continuación, usa async/await para que se espere 3 segundos antes de mostrar "Tiempo finalizado" en consola

function waitSeconds(sec) {
    return new Promise((resolve) => {
        setTimeout(resolve, sec * 1000)
    })
}

async function ejecute() {
    await waitSeconds(3) 
    console.log("Tiempo finalizado")
}

ejecute()

// 10. Crea una simulación de un cajero automático usando asincronía
//      - La función checkBalance() tarda 1s y devuelve un saldo 500$
//      - La función withdrawMoney(amount) tarda 2s y retira dinero si hay suficiente saldo, o devuelve un error si no hay fondos
//      - Usa async/await para hacer que el usuario intente retirar 300$ y luego 300$ más

//      Posible salida esperada:
//      Saldo disponible: 500$
//      Retirando 300$...
//      Operación exitosa, saldo restante: 200$
//      Retirando 300$...
//      Error: Fondos insuficientes

let balance = 500

function checkBalance() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Saldo disponible: " + balance + "$")
        }, 1000)
    })
}

function withdrawMoney(amount) {
    console.log("Retirando " + amount + "$...")

    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (amount <= balance) {
                balance -= amount
                resolve("Operación exitosa, saldo restante:" + balance + "$")
            } else {
                reject(new Error("Fondos insuficientes"))
            }
        }, 2000)
    })
}

async function useATM() {
    try {
        const openingBalance = await checkBalance()
        console.log("Saldo disponible: " + openingBalance + "$")

        const firstWithdrawal = await withdrawMoney(300)
        resolve("Operación exitosa, saldo restante:" + firstWithdrawal + "$")

        const secondWithdrawal = await withdrawMoney(300)
        "Operación exitosa, saldo restante:" + secondWithdrawal + "$"
    } catch (error) {
        console.error("Error: " + error.message)
    }
}