// 1. Crea una clase que reciba dos propiedades

class Teclado {

    constructor(color, size) {
    this.color = color
    this.size = size
    }
}

// 2. Añade un método a la clase que utilice las propiedades

class Teclado2 extends Teclado {

    use() {
        console.log("El teclado " + this.color + " de " + this.size + " se está usando")
    }
}

let teclado = new Teclado2("negro", "50cm")

// 3. Muestra los valores de las propiedades e invoca la función

console.log(teclado)
teclado.use()

// 4. Añade un método estático a la primera clase

class Teclado3 extends Teclado2 {

    static teclas(tecla) {
        let teclasPermitidas = ["A", "B", "C", "Enter", "Escape", "Space"]
        return teclasPermitidas.includes(tecla)
    }
}

// 5. Haz uso del método estático

console.log(Teclado3.teclas("A")) // true
console.log(Teclado3.teclas("Shift")) // false

// 6. Crea una clase que haga uso de herencia

class Person {

    constructor(name, age) {
        this.name = name
        this.age = age
    }

    introduceOneSelf () {
        console.log("Hola, soy " + this.name + " y tengo " + this.age + " años.")
    }
}

class Student extends Person {

    constructor(name, age, career) {
        super(name, age)
        this.career = career
    }

    study() {
        console.log(this.name + " está estudiando " + this.career + ".")
    }
}

let myStudent = new Student("Sophia", 22, "Medicina")
myStudent.study()
myStudent.introduceOneSelf()

// 7. Crea una clase que haga uso de getters y setters

class GetSetWorker {

    name
    age
    salary

    constructor(name, age, salary) {
        this._name = name
        this._age = age
        this._salary = salary
    }

    get publicInfo() {
        return {
            name: this._name,
            age: this._age,
            salary: this._salary
        }
    }

    get name() {
        return this._name
    }

    set name(newName) {
        this._name = newName
    }

    get age() {
        return this._age
    }

    set age(newAge) {
        this._age = newAge
    }

    get salary() {
        return this._salary
    }

    set salary(newSalary) {
        this._salary = newSalary
    }
}

let worker = new GetSetWorker("Juan", 42, "$1.380.000")

console.log(worker.name)
worker.name = "Pedro"
console.log(worker.name)

// 8. Modifica la clase con getters y setters para que use propiedades privadas

class GetSetWorker2 {

    #name
    #age
    #salary

    constructor(name, age, salary) {
        this.#name = name
        this.#age = age
        this.#salary = salary
    }

    get publicInfo() {
        return {
            name: this.#name,
            age: this.#age,
            salary: this.#salary
        }
    }

    get name() {
        return this.#name
    }

    set name(newName) {
        this.#name = newName
    }

    get age() {
        return this.#age
    }

    set age(newAge) {
        this.#age = newAge
    }

    get salary() {
            return this.#salary
        }

    set salary(newSalary) {
        this.#salary = newSalary
    }
}

let worker2 = new GetSetWorker2("Juan", 42, "$1.380.000")


// 9. Utiliza los get y set y muestra sus valores

console.log(worker2.publicInfo)

console.log(worker2.name)
worker2.name = "Pedro"
console.log(worker2.name)

console.log(worker2.age)
worker2.age = 25
console.log(worker2.age)

console.log(worker2.salary)
worker2.salary = "$860.000"
console.log(worker2.salary)

// 10. Sobreescribe un método de una clase que utilice herencia

class Student2 extends Person {

    constructor(name, age, career) {
        super(name, age)
        this.career = career
    }

    study() {
        console.log("La estudiante está estudiando " + this.career + ".")
    }

    introduceOneSelf () {
        console.log("Hola, soy " + this.name + ", tengo " + this.age + " años y estoy estudiando " + this.career + ".")
    }
}

let myStudent2 = new Student2("Sophia", 22, "Medicina")
myStudent2.study()
myStudent2.introduceOneSelf()
