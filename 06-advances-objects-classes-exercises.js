// 1. Agrega una función al prototipo de un objeto

let person = {
    name: "Kevin",
    age: 22,
    walk() {
        console.log("La persona camina.")
    }
}

console.log(person.__proto__)
Object.getPrototypeOf(person).sayName = function() {
    console.log("Mi nombre es " + this.name)
}

console.log(person)
person.sayName()

// 2. Crea un objeto que herede de otro

let employee = Object.create(person)
employee.job = "Programador"
employee.alias = "KevinDev"

console.log(person.name)
console.log(person.job)

console.log(employee.name)
console.log(employee.alias)
console.log(employee.job)
employee.walk()
employee.sayName()

// 3. Define un método de instancia en un objeto

function Receptionist(name, age) {
    this.name = name
    this.age = age
}

Receptionist.prototype.toWelcome = function () {
    console.log("¿Qué tal? Soy " + this.name + ". ¿Cómo puedo ayudarlo?")
}

let new_receptionist = new Receptionist("Sophia", 22)
new_receptionist.toWelcome()

// 4. Haz uso de get y set en un objeto

function Receptionist2(name, age) {
    this.name = name
    this.age = age
}

Object.defineProperty(Receptionist2.prototype, "info", {
    get: function () {
        return this.name + " tiene " + this.age + " años"
    },
    set: function (newAge) {
        this.age = newAge
    }
})

const recepcionista1 = new Receptionist2("Ana", 24)
const recepcionista2 = new Receptionist2("Luis", 30)

console.log(recepcionista1.info)
recepcionista2.info = 32
console.log(recepcionista2.info)

// 5. Utiliza la operación assign en un objeto

let employeeName = { name: "Kevin" }
let employeeAge = { age: 22 }
let employeeAlias = { alias: "KevinDev" }

let fullEmployee = Object.assign(employeeName, employeeAge, employeeAlias)
console.log(fullEmployee)

// 6. Crea una clase abstracta

class Programmer{
    constructor(name) {
        if (new.target === Programmer) {
            throw new Error("No se puede instanciar la clase abstracta")
        }
        this.name = name
    }

    coding() {
        throw new Error("Este método tiene que ser implementado por la subclase")
    }
}

/*
const programmer = new Programmer("Kevin")
console.log(programmer.coding())
*/

// 7. Utiliza polimorfismo en dos clases diferentes

class WebDeveloper extends Programmer {
    coding() {
        console.log("El desarrollador realiza el código de una página web")
    }
}

class AppDeveloper extends Programmer {
    coding() {
        console.log("El desarrollador realiza el código de una aplicación")
    }
}

const webdeveloper = new WebDeveloper("Sophia")
console.log(webdeveloper)
webdeveloper.coding()

const appdeveloper = new AppDeveloper("Kevin")
console.log(appdeveloper)
appdeveloper.coding()

// 8. Implementa un Mixin

const DeveloperMixin = {
    uploadProject() {
        console.log(this.name + " está subiendo su projecto a GitHub")
    }
}

class Developer1 extends Programmer{}
class Developer2 extends Programmer{}

Object.assign(Developer1.prototype, DeveloperMixin)
Object.assign(Developer2.prototype, DeveloperMixin)

const developer1 = new Developer1("Sophia")

console.log(developer1.name)
developer1.uploadProject()

const developer2 = new Developer2("Kevin")

console.log(developer2.name)
developer2.uploadProject()

// 9. Crea un Singleton

class Account {
    constructor(usuario) {
        if (Account.instance) {
            return Account.instance
        }
        this.usuario = usuario
        Account.instance = this
    }
}

const Account1 = new Account()
const Account2 = new Account()
console.log(Account1 === Account2)

// 10. Desarrolla un Proxy

const wedding = {
    get(target, property) {
        if (property === "marry") {
            if (target.age < 18) {
                throw new Error("No puede casarse: es menor de edad")
            }
            if (!target.ring) {
                throw new Error("No puede casarse: no tiene anillo")
            }
            return "Puede casarse!"
        }
        return target[property]
    },
    set(target, property, value) {
        target[property] = value
        return true
    }
}

class Person {
    constructor(age, ring = false) {
        this.age = age
        this.ring = ring
    }
}

const boyfriend = new Proxy(new Person(26, false), wedding)


//console.log(boyfriend.marry) // Error: es mayor de edad pero no tiene anillo

boyfriend.ring = true
//boyfriend.age = 17
//console.log(boyfriend.marry) // Error: tiene anillo pero es menor de edad

boyfriend.age = 26
console.log(boyfriend.marry) // cumple ambas condiciones