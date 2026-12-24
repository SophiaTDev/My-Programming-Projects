// Manejo de APIs (Application Programming Interfaces)

/* Esta nos permite interactuar con la aplicación que estemos creando con sistemas externos. 
Un sistema externo vendria ser, por ejemplo, desde el frontend de una web o aplicación que
estemos desarrollando, o al que accedemos para consultar a nuestro servidor que puede ser
remoto. Es decir, nosotros debemos poder comunicarnos de alguna forma u otra, y lo podemos
hacer siguiendo dos principios: primero, que sea un acceso seguro y segundo que sea de
manera estandarizada, o sea, que nosotros sepamos cómo comunicarnos al sistema externo.
Por ejemplo, si queremos pasarle unos datos a una aplicación nuestra, debe ser a través de 
una API. */


// - APIs REST (HTTP + URLs + JSON)
/* Son las más comunes en desarrollo web, están basadas en el protocolo HTTP y URLs
(direcciones que nos permiten el ingreso de información de la web) y en conjunto nos permite
obtener acceso de nuestra web.
Otro tipo de APIs son las SOAP, que hace 20 años eran estándares, pero la aparición de las
APIs REST generó su descenso en el mercado, ya que estas últimas eran mucho más potentes,
flexibles y rápidas para implementarlas.
También es común trabajar con objetos tipo JSON (Java Script Object Notation) al hablar de
APIs REST, que sirve para poder intercambiar datos y nos ayuda para acabar hablando con
sistemas externos.
Las 3 bases conforman un estándar que nos permite comunicarnos con nuestra web.
  */


// Métodos HTTP (más utilizados):
/* Cuando hablamos de las APIs REST utilizan métodos HTTP para podernos comunicar. En el
momento en el que vamos a un explorador web y escribis una URL y le das a enter, en realidad
estamos utilizando uno de los protocolos HTTP (que son varios, pero se hablarán de los más
comunes). */

// - GET
/* Nos sirve para solicitar datos. Por ejemplo, cuando escribimos una URL y le enviamos un 
HTTP, le estamos pidiendo los datos de la URL que se van a acabar transformando posiblemente
en un HTML, en un CSS, en un JavaScript y eso acaba "pintando" la web. Pero esto nos va 
a servir también para que desde un aplicación nosotros podamos pedirle datos asociados a una
URL, por ejemplo, a un servidor y que nos dé esa información en formato JSON en este objeto
de JavaScript. */

// - POST
/* Este nos sirve para enviar datos que van a acabar creando un nuevo recurso. Por ejemplo,
al realizar una petición POST, para enviar datos para acabar creando un usuario, y con esa
petición se le envia los datos al usuario, el nombre, los apellidos, cualquier cosa para
acabar creando el usuario. */

// - PUT
/* Este nos servirá habitualmente ya que fue concebido cómo el estándar. Si no lo sabemos
utilizar, podríamos acabar haciendo uso de HTTP, pero mal resumidamente. Así que por eso
tenemos que entender muy bien por lo menos cómo funcionan los métodos HTTP más comunes.
El PUT nos sirve para enviar datos al servidor, pero en este caso para actualizar un recurso. */

// - DELETE
/* Nos sirve para solicitar al servidor (en este caso) eliminar un recurso. */


// Códigos de respuesta HTTP (más comunes):
/* Es el código que al momento de hacer cualquier petición mediante HTTP utilizando uno de
estos métodos o algún otro no nombrado a una URL, ese servidor tiene que acabar respondiendo
algo. Si realizamos una petición, el servidor debe contestar cómo ha ido la petición. */

// 200 OK
/* Es el código de respuesta que indica éxito. Es decir, si solicitamos algo y es correcto,
es posible que, por ejemplo, si pedimos actualizar un usuario, lo hayamos actualizado, si
pedimos que nos dieran datos, nos los devuelvan. */

/* Hay especializaciones de los códigos, además de los códigos de respuesta HTTP hay más,
también comunes. */

// - 201
/* También es habitual, y es creado, es decir, cómo que especializamos el OK. Por ejemplo,
si nuestra petición es un OK, pero devuelve 201 nos dice que ha ido bien y además nos indica
que recursos hemos creado, por ejemplo, si enviamos un POST con un usuario, el 201 nos da el
OK y nos indica que hemos creado el recurso que enviamos por ejemplo, en el POST. */

// - 400
/* En este significa que hay un error por parte del cliente (frontend), algo mal, que algo
pasó, no es que el servidor está mal sino que el cliente (por ejemplo: nosotros) le hemos 
enviado algo que no se correspondia. */

// - 404
/* Es el código "no encontrado", es decir, que se ha solicitado algo que no existe. O sea el
servidor fala al pedirle un recurso que el servidor no sabe ni dónde está. */

// - 500
/* Este es de error pero de parte del servidor (backend), es decir, que nuestra petición
quizás fue correcta, pero el servidor pudo fallar. En este código nos devuelve error 500. */


// Consumir una API
/* Para consumir una API, JavaScript nos ofrece una función de manera nativa que nos permite
realizar solicitudes de red, es decir, para poder pedir recursos, para poder utilizar el
protocolo HTTP de una manera sencilla. Y para esto consumimos una API utilizando la función
nativa de JavaScript llamada "fetch". */

/*
fetch('https://jsonplaceholder.typicode.com/posts/1')
    .then(response => response.json())
    .then(json => console.log(json)) // URL sacada de la página "jsonplaceholder.com
    // En esa página nos permite saber como utilizar su API, como comunicarnos con ella.
    */

fetch('https://jsonplaceholder.typicode.com/posts')
    .then(response => {
        // Transforma la respuesta a JSON
        console.log(response.json)
    })
    .then(data => {
        // Procesa los datos
        console.log(data)
    })
    .catch(error => {
        // Captura errores
        console.log("Error", error)
    }) 

// De esta manera podemos consumir una API de manera nativa, más simple.

// Uso de Async/Await

async function createPost() {
    try {

        const newPost = {
            userId: 1,
            title: "Este es el titulo de mi post",
            body: "Este es el cuerpo de mi post"
        }

        const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newPost)
        })

        const data = await response.json()
        console.log(data)
    } catch (error) {
        console.log("Error", error)
    }
}

// createPost() 

// La petición con una API fake, funcionó sin nungún problema.

// Solicitud POST

/* Descargamos la extensión "Thunder Client" en Visual Studio Code, agregamos un New 
Request y la URL "https://jsonplaceholder.typicode.com/posts" que nos permite realizar,
en este caso, POST. */

// Manejo de errores

/*
fetch("https://jsonplaceholder.typicode.com/sophiadev")
    .then(response => {
        if (!response.ok) {
            throw Error("Status HTTP: " + response.status)
        }
        return response.json()
    })
    .catch(error => {
        console.log("Error", error)
})
*/

// Métodos HTTP adicionales
// - PATCH
// - OPTIONS

async function partialPostUpdate() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts/10", {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ title: "Este es el nuevo titulo de mi post" })
        })

        const data = await response.json()
        console.log(data)
    } catch (error) {
        console.log("Error", error)
    }
}

partialPostUpdate()

// Autenticación mediante API key

/* Es una clave personal que nos sirve para que al llamar un API le pasemos una clave que esté asociada a nosotros para que si el servidor y la gente que ha programado eso sepa quien es la persona que está interactuando con el servidor, dejando de manera segura la API */

async function getWeather(city) {
    const apiKey = "c88acf434a9b3f5b138eb2910fc27a0d"
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`

    try {
        const response = await fetch(url)
        const data = await response.json()
        console.log(data)
    } catch (error) {
        console.log("Error", error)
    }
}

getWeather("Madrid")

// Otros métodos de Autenticación y Autorización

/* Muchas API requieren que el suuario se autentique para poder acceder a los recursos. Entonces con la API key es simplemente una cadena de texto para realizar una identificación por parte del cliente, pero en realidad también tenemos los token. Estos son estándares que permiten pasarle datos más asociados al usuario, es decir, con el token simplemente le estamos pasando un token en la cabecera de manera segura. Tenemos:
- Bearer Tokens
- JWT (Json Web Tokens); que nos permite modelar un objeto más seguro, encriptado con mucha más información para pasarle al servidor datos que también pueden ser muy potentes */

// Versionado de APIs:

// - https://api.example.com/v1/resources
// - https://api.example.com/v2/resources


// Una de las API más famosas que existe es la PokéAPI, y en esta hay versionado como lo hemos estado viendo.

async function getPokemon(pokemon) {
    const url = `https://pokeapi.co/api/v2/pokemon/${pokemon}`

    try {
        const response = await fetch(url)
        const data = await response.json()
        console.log(`Habilidades de ${data.name}`)
        data.abilities.forEach(ability => {
            console.log(ability.ability.name)
        })
    } catch (error) {
        console.log("Error", error)
    }
}

getPokemon("pikachu")

// Esta es la manera más básica de interactuar con una API, obviamnete hay muchisimo mo mas pero esta forma es bastante simple e intuitiva