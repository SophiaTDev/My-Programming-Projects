class Person {

    constructor(name, age, alias) {
        this.name = name
        this.age = age
        this.alias = alias
    }

}

// sintaxis

let person = new Person("Kevin", 22, "KevinDev")
let person2 = new Person("Juan", 20, "JuanDev")

console.log(person)
console.log(person2)

console.log(typeof person)

// valores por defecto

class DefaultPerson {

    constructor(name = "sin nombre", age = 0, alias = "sin alias") {
        this.name = name
        this.age = age
        this.alias = alias
    }
}

let person3 = new DefaultPerson("Kevin", 22)

console.log(person3)

// acceso a propiedades

console.log(person3.alias)
console.log(person3["alias"]) // no funciona

// modificación de valores

person3.alias = "KevinDev"
console.log(person3.alias)

// funciones en clases

class PersonWithMethod {

    constructor(name, age, alias) {
        this.name = name
        this.age = age
        this.alias = alias
    }

    walk() {
        console.log("La persona camina")
    }

}

let person4 = new PersonWithMethod("Kevin", 22, "KevinDev")
person4.walk()

// propiedades privadas

class PrivatePerson {

    #bank

    constructor(name, age, alias, bank) {
        this.name = name
        this.age = age
        this.alias = alias
        this.#bank = bank
    }

    pay() {
        this.#bank
    }
}

let person5 = new PrivatePerson("Kevin", 22, "KevinDev", "IBAN123456789")

// no podemos acceder
// console.log(person5.bank)
// person5.bank = "new IBAN123456789"
// bank no es #bank

person5.bank = "asdas"

console.log(person5)

// getters & setters

class GetSetPerson {

    #name
    #age
    #alias
    #bank

    constructor(name, age, alias, bank) {
        this.#name = name
        this.#age = age
        this.#alias = alias
        this.#bank = bank
    }

    get name() {
        return this.#name
    }

    set bank(bank) {
        this.#bank = bank
    }

}

let person6 = new GetSetPerson("Kevin", 22, "KevinDev", "IBAN123456789")

console.log(person6)
console.log(person6.name)

person6.bank = "new IBAN123456789"
console.log(person6.bank)

// herencia

class Animal {

    constructor(name) {
        this.name = name
    }

    sound() {
        console.log("El animal emite un sonido genérico")
    }

}

class Dog extends Animal{

    sound() {
        console.log("¡Guau!")
    }

    run() {
        console.log("El perro corre")
    }
}

class Fish extends Animal() {

    constructor(name, size) {
        super(name)
        this.size = size
    }

    swim() {
        console.log("El pez nada")
    }

}

let myDog = new Dog("Doggy")
myDog.run()
myDog.sound()

let myFish = new Fish("Mateo", "pequeño")
myFish.swim()
myFish.sound()

// métodos estáticos

class MathOperations {

    static sum(a, b) {
        return a + b
    }
}

console.log(MathOperations.sum(5 ,10))