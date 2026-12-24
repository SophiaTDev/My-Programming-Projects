// 1. Realiza una petición GET con fetch() a JSONPlaceholder y muestra en la consola la lista de publicaciones

fetch('https://jsonplaceholder.typicode.com/posts')
    .then(response => response.json())
    .then(data => console.log("1. Publicaciones:", data))
    .catch(error => console.log("Error:", error)) 

// 2. Modifica el ejercicio anterior para que verifique si la respuesta es correcta usando response.ok. Si no lo es, lanza y muestra un error

fetch("https://jsonplaceholder.typicode.com/posts")
    .then(response => {
        if (!response.ok) {
            throw Error(`Error HTTP: ${response.status}`)
        }
        return response.json()
    })
    .then(data => console.log("2. Publicaciones verificadas:", data))
    .catch(error => console.error("Error capturado:", error.message))

// 3. Reescribe el ejercicio 1 usando la sintaxis async/await en lugar de promesas

async function getPosts() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts")
        const data = await response.json()
        console.log("3. Publicaciones (async/await):", data)
    } catch (error) {
        console.error("Error:", error)
    }
}

getPosts()

// 4. Realiza una petición POST a JSONPlaceholder para crear una nueva publicación. Envía un objeto con propiedades como title o body

async function createNewPost() {
    try {
        const newPost = {
            userId: 1,
            title: "Titulo de la nueva publiación",
            body: "CUerpo de la nueva publicación"
        }

        const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({newPost})
        })
        const data = await response.json()
        console.log("4. Publicación creada:", data)
    } catch (error) {
        console.error("Error al crear:", error)
    }
}

createPost()

// 5. Utiliza el método PUT para actualizar completamente un recurso (por ejemplo, modificar una publicación) en JSONPlaceholder

async function updatePost() {
    try {
        const postUpdated = {
            id: 1,
            userId: 1,
            title: "Este es el nuevo titulo de la publicación",
            body: "Este es el nuevo cuerpo de la publicación"
        }

        const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({postUpdated})
        })
        const data = await response.json()
        console.log("5. Publicación actualizada (PUT):", data)
    } catch (error) {
        console.error("Error al actualizar:", error)
    }
}

updatePost()

// 6. Realiza una petición PATCH para modificar únicamnete uno o dos campos de un recurso existente

async function patchPost() {
    try {
        const postPatched = {
            title: "Este titulo fue modificado"
        }

        const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({postPatched})
        })
        const data = await response.json()
        console.log("6. Publicación modificada (PATCH):", data)
    } catch (error) {
        console.error("Error al modificar:", error)
    }
}

patchPost()

// 7. Envía una solicitud DELETE a la API para borrar un recurso (por ejemplo, una publicación) y verifica la respuesta

async function deletePost() {
    try{
        const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
            method: "DELETE",
        })

        if (response.ok) {
            console.log("7. Publicación eliminada correctamente. Estado:", response.status)
        } else {
            throw new Error(`No se pudo eliminar. Estado: ${response.status}`)
        }
    } catch (error) {
        console.error("Error al eliminar:", error.message)
    }
}

deletePost()

// 8. Crea una función que realice una solicitud GET (la que quieras) a OpenWeatherMap

async function getWeather(city) {
    const apiKey = "c88acf434a9b3f5b138eb2910fc27a0d"
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`

    try {
        const response = await fetch(url)
        if (!response.ok) throw new Error(`Error: ${response.status}`)

            const data = await response.json()
            console.log("8. Datos del clima:", data)
    } catch (error) {
        console.error("Error consultando el clima:", error.message)
    }
}

getWeather("Buenos Aires")

// 9. Utiliza la PokéAPI para obtener los datos de un Pokémon concreto, a continuación los detalles de la especie y, finalmente, la cadena evolutiva a partir de la especie

async function getPokemon(pokemon) {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon}`)
    const data = await response.json()
    console.log("Pokemón elegido:", data.name)

    const speciesResponse = await fetch(data.species.url)
    const speciesData = await speciesResponse.json()
    console.log("Color del pokemón:", speciesData.color.name)
    console.log("Hábitat del pokemón:", speciesData.habitat.name)

    const evolutionResponse = await fetch(speciesData.evolution_chain.url)
    const evolutionData = await evolutionResponse.json()

    console.log("Evolución 1:", evolutionData.chain.species.name)
    console.log("Evolución 2:", evolutionData.chain.evolves_to[0].species.name)
}

getPokemon("squirtle")

// 10. Utiliza una herramienta como Postman o Thunder Client para probar diferentes endpoint de una API