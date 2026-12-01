// sintaxis

let person = {
    name: "Kevin",
    age: 22,
    alias: "KevinDev"
}

// acceso a propiedades

// notacion por punto

console.log(person.name)

// notacion de corchetes

console.log(person["name"])

// modificación de propiedades

person.name = "Kevin Lopez"
console.log(person.name)

person.age = "22"
console.log(person.age)

// eliminación de propiedades

delete person.age
console.log(person)

// nueva propiedad

person.email = "kevin.lopez@gmail.com"
person["age"] = 22
console.log(person)

// metodos (funciones)

let person2 = {
    name: "Kevin",
    age: 22,
    alias: "KevinDev",
    walk: function () {
        console.log("La persona camina.")
    } 
}
person2.walk()

// anidacion de objets

let person3 = {
    name: "Kevin",
    age: 22,
    alias: "KevinDev",
    walk: function () {
        console.log("La persona camina.")
    },
    job: {
        name: "Programador",
        exp: 6,
        work: function () {
        console.log("La persona trabaja.")
        }
    }
}

console.log(person3)

console.log(person3.name)
console.log(person3.job.name)
person3.job.work()

// igualdad de objects

let person4 = {
    name: "Kevin",
    age: 22,
    alias: "KevinDev"
}

console.log(person)
console.log(person4)

console.log(person == person4)
console.log(person === person4)

console.log(person.name == person4.name)

// iteracion

for (let key in person4) {
    console.log(key + ": " + person4[key])
}

// this

let person5 = {
    name: "Kevin",
    age: 22,
    alias: "KevinDev",
    walk: function () {
        console.log("La persona camina.")
    },
    job: {
        name: "Programador",
        exp: 6,
        work: function () {
        console.log(`${this.name} trabaja.`)
        console.log(`La persona de ${this.exp} años de experiencia trabaja.`)
        }
    }
}

// funciones como objetos

function Person(name, age) {
    this.name = name
    this.age = age
}

let person6 = new Person("Kevin", 22) // deberia ser una clase
console.log(person6)
console.log(person6.name)

console.log(typeof person6)
console.log(typeof person4)