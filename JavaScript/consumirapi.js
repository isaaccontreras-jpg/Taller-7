var todosLosPersonajes = []
var rutaPersonaje = 'HTML/personaje.html'

function consumirAPI() {

    var paginas = []
    var totalPaginas = 42

    for (var i = 1; i <= totalPaginas; i++) {
        paginas.push(fetch('https://rickandmortyapi.com/api/character?page=' + i).then(function(r) { return r.json() }))
    }

    Promise.all(paginas)
    .then(function(resultados) {

        for (var i = 0; i < resultados.length; i++) {
            var items = resultados[i].results
            if (items) {
                for (var j = 0; j < items.length; j++) {
                    todosLosPersonajes.push(items[j])
                }
            }
        }

        poblarPersonajes(todosLosPersonajes)

    })

}

function poblarPersonajes(personajes) {

    var divPadre = document.getElementById('divPadre')
    divPadre.innerHTML = ''

    for (var i = 0; i < personajes.length; i++) {

        var personaje = personajes[i]

        var divHijo = crearElemento('div')
        divHijo.classList.add('personaje')

        var imagen = crearElementoImagen(personaje.image, personaje.name)

        var infoDiv = crearElemento('div')
        infoDiv.classList.add('infoPersonaje')

        var nombre = crearElementoTexto('p', personaje.name)
        nombre.classList.add('nombre')

        var estado = crearElementoTexto('p', 'Estado: ' + personaje.status)
        var especie = crearElementoTexto('p', 'Especie: ' + personaje.species)
        var genero = crearElementoTexto('p', 'Género: ' + personaje.gender)
        var origen = crearElementoTexto('p', 'Origen: ' + personaje.origin.name)

        var link = crearElementoLink(rutaPersonaje + '?id=' + personaje.id, 'Ver detalle')

        adicionarElementoAContenedor(nombre, infoDiv)
        adicionarElementoAContenedor(estado, infoDiv)
        adicionarElementoAContenedor(especie, infoDiv)
        adicionarElementoAContenedor(genero, infoDiv)
        adicionarElementoAContenedor(origen, infoDiv)
        adicionarElementoAContenedor(link, infoDiv)

        adicionarElementoAContenedor(imagen, divHijo)
        adicionarElementoAContenedor(infoDiv, divHijo)
        adicionarElementoAContenedor(divHijo, divPadre)

    }

}

function filtrarPersonajes() {

    var textoBuscar = document.getElementById('inputBuscar').value.toLowerCase()
    var estadoSeleccionado = document.getElementById('selectEstado').value

    var filtrados = []

    for (var i = 0; i < todosLosPersonajes.length; i++) {
        var p = todosLosPersonajes[i]
        var coincideNombre = p.name.toLowerCase().indexOf(textoBuscar) !== -1
        var coincideEstado = estadoSeleccionado === '' || p.status === estadoSeleccionado
        if (coincideNombre && coincideEstado) {
            filtrados.push(p)
        }
    }

    poblarPersonajes(filtrados)

}

function consumirAPIPersonaje(id) {

    var url = 'https://rickandmortyapi.com/api/character/' + id

    fetch(url)
    .then(function(respuesta) { return respuesta.json() })
    .then(function(personaje) { mostrarDetallePersonaje(personaje) })

}

function mostrarDetallePersonaje(personaje) {

    var divDetalle = document.getElementById('divDetalle')

    var tarjeta = crearElemento('div')
    tarjeta.classList.add('tarjetaDetalle')

    var imagen = crearElementoImagen(personaje.image, personaje.name)

    var infoCol = crearElemento('div')
    infoCol.classList.add('infoDetalle')

    var nombre = crearElementoTexto('p', personaje.name)
    nombre.classList.add('nombreDetalle')

    var gridStats = crearElemento('div')
    gridStats.classList.add('gridStats')

    var cajaEstado = crearCajaStat('Estado', personaje.status)
    var cajaEspecie = crearCajaStat('Especie', personaje.species)
    var cajaGenero = crearCajaStat('Género', personaje.gender)
    var cajaOrigen = crearCajaStat('Origen', personaje.origin.name)
    var cajaUbicacion = crearCajaStat('Ubicación actual', personaje.location.name)
    var cajaEpisodios = crearCajaStat('Cantidad de episodios', String(personaje.episode.length))

    adicionarElementoAContenedor(cajaEstado, gridStats)
    adicionarElementoAContenedor(cajaEspecie, gridStats)
    adicionarElementoAContenedor(cajaGenero, gridStats)
    adicionarElementoAContenedor(cajaOrigen, gridStats)
    adicionarElementoAContenedor(cajaUbicacion, gridStats)
    adicionarElementoAContenedor(cajaEpisodios, gridStats)

    adicionarElementoAContenedor(nombre, infoCol)
    adicionarElementoAContenedor(gridStats, infoCol)

    adicionarElementoAContenedor(imagen, tarjeta)
    adicionarElementoAContenedor(infoCol, tarjeta)
    adicionarElementoAContenedor(tarjeta, divDetalle)

    if (personaje.episode && personaje.episode.length > 0) {
        cargarEpisodios(personaje.episode)
    }

}

function crearCajaStat(label, valor) {

    var caja = crearElemento('div')
    caja.classList.add('cajaStat')

    var labelEl = crearElementoTexto('p', label)
    labelEl.classList.add('labelStat')

    var valorEl = crearElementoTexto('p', valor)
    valorEl.classList.add('valorStat')

    adicionarElementoAContenedor(labelEl, caja)
    adicionarElementoAContenedor(valorEl, caja)

    return caja

}

function cargarEpisodios(urlsEpisodios) {

    var peticiones = []

    for (var i = 0; i < urlsEpisodios.length; i++) {
        peticiones.push(fetch(urlsEpisodios[i]).then(function(r) { return r.json() }))
    }

    Promise.all(peticiones)
    .then(function(episodios) { mostrarEpisodios(episodios) })

}

function mostrarEpisodios(episodios) {

    var divEpisodios = document.getElementById('divEpisodios')

    var titulo = crearElementoTexto('h2', 'Episodios donde aparece')
    titulo.classList.add('tituloSeccion')
    adicionarElementoAContenedor(titulo, divEpisodios)

    var grid = crearElemento('div')
    grid.classList.add('gridEpisodios')

    for (var i = 0; i < episodios.length; i++) {

        var ep = episodios[i]

        var divEp = crearElemento('div')
        divEp.classList.add('episodio')

        var nombreEp = crearElementoTexto('p', ep.name)
        nombreEp.classList.add('nombreEpisodio')

        var codigoP = crearElemento('p')
        var codigoLabel = crearElementoTexto('span', 'Código: ')
        var codigoVal = document.createTextNode(ep.episode)
        adicionarElementoAContenedor(codigoLabel, codigoP)
        codigoP.appendChild(codigoVal)

        var fechaP = crearElemento('p')
        var fechaLabel = crearElementoTexto('span', 'Fecha: ')
        var fechaVal = document.createTextNode(ep.air_date)
        adicionarElementoAContenedor(fechaLabel, fechaP)
        fechaP.appendChild(fechaVal)

        adicionarElementoAContenedor(nombreEp, divEp)
        adicionarElementoAContenedor(codigoP, divEp)
        adicionarElementoAContenedor(fechaP, divEp)
        adicionarElementoAContenedor(divEp, grid)

    }

    adicionarElementoAContenedor(grid, divEpisodios)

}
