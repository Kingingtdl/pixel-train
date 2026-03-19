// ==========================================
// 1. CONFIGURACIÓN DE DATOS
// ==========================================

const AVATARES = {
    "Astronauta": "assets/personajes/astronauta.png",
    "Chewie": "assets/personajes/chewbacca.png",
    "Darth Maul": "assets/personajes/darthMaul.png",
    "Darth Vader": "assets/personajes/darthVader.jpg", // Ejemplo de personaje de película
    "Mcqueen": "assets/personajes/mcqueen.png",      // Agregá todos los que quieras aquí
    "R2-D2": "assets/personajes/r2d2.png" ,
    "Michael": "assets/personajes/scott.jpg", 
    "Stitch": "assets/personajes/stitch.jpg" ,
    "Sully": "assets/personajes/sully.png" ,
    "Woody": "assets/personajes/woody.png" 
    // Agregá aquí tus personajes de películas tal cual los nombraste
};

const ACTIVIDADES = {
    "bici": { nombre: "Ciclismo", puntos: 15, icono: "assets/actividades/bici.jpg" },
    "gym": { nombre: "Gimnasio", puntos: 25, icono: "assets/actividades/gimnasio.png" },
    "running": { nombre: "Running", puntos: 20, icono: "assets/actividades/run.png" },
    "zumba": { nombre: "Zumba", puntos: 20, icono: "assets/actividades/dance.jpg" }

};

// ==========================================
// 2. ESTADO GLOBAL
// ==========================================

let usuario = {
    nombre: localStorage.getItem("pixel_nombre") || null,
    personaje: localStorage.getItem("pixel_personaje") || null,
    puntos: parseInt(localStorage.getItem("pixel_puntos")) || 0
};

// ==========================================
// 3. LÓGICA DE INICIO Y NAVEGACIÓN
// ==========================================

function iniciarApp() {
    const contenedorFecha = document.getElementById("fecha-actual");
    const marcadorPuntos = document.getElementById("puntos-totales");

    // Validamos que los elementos existan antes de usarlos
    if (contenedorFecha) {
        contenedorFecha.innerText = obtenerFechaRetro();
    }
    
    if (marcadorPuntos) {
        marcadorPuntos.innerText = usuario.puntos;
    }

    // Decidir qué pantalla mostrar
    if (!usuario.nombre || !usuario.personaje) {
        mostrarPantallaRegistro();
    } else {
        mostrarPantallaHome();
    }
}

function obtenerFechaRetro() {
    const ahora = new Date();
    const dias = ["DOM", "LUN", "MAR", "MIÉ", "JUE", "VIE", "SÁB"];
    const diaNombre = dias[ahora.getDay()];
    const diaNum = ahora.getDate();
    const mes = ahora.getMonth() + 1;
    return `${diaNombre} ${diaNum}/${mes < 10 ? '0'+mes : mes}`;
}

// ==========================================
// 4. VISTAS (PANTALLAS)
// ==========================================

function mostrarPantallaRegistro() {
    const contenido = document.getElementById("contenido");
    contenido.innerHTML = `
        <h2 style="font-size: 10px; margin-bottom:15px;">NUEVO HÉROE</h2>
        <input type="text" id="input-nombre" placeholder="TU NOMBRE" class="input-retro">
        <p style="font-size: 8px; margin: 15px 0;">ELIGE TU AVATAR:</p>
        <div class="grid-personajes">
            ${Object.keys(AVATARES).map(clase => `
                <div class="card-retro" onclick="finalizarRegistro('${clase}')">
                    <img src="${AVATARES[clase]}" alt="${clase}" class="sprite-sel">
                    <p style="font-size: 8px;">${clase.toUpperCase()}</p>
                </div>
            `).join('')}
        </div>
    `;
}

function mostrarPantallaHome() {
    const contenido = document.getElementById("contenido");
    const rutaImagen = AVATARES[usuario.personaje] || "assets/personajes/default.png";

    contenido.innerHTML = `
        <div class="home-container">
            <h3>HOLA, ${usuario.nombre.toUpperCase()}</h3>
            <p style="font-size: 10px; color: var(--primary-color);">PUNTOS: ${usuario.puntos}</p>
            <div class="sprite-personaje-cont">
                <img src="${rutaImagen}" class="personaje-principal">
            </div>
            <button class="boton-entrenar" onclick="mostrarPantallaActividades()">HOY ENTRENÉ</button>
            <p style="font-size: 8px; margin-top: 20px; color: #555;" onclick="resetApp()">RESETEAR DATOS</p>
        </div>
    `;
}

function mostrarPantallaActividades() {
    const contenido = document.getElementById("contenido");
    contenido.innerHTML = `
        <h2 style="font-size: 10px;">¿QUÉ HICISTE HOY?</h2>
        <div id="lista-actividades">
            ${Object.keys(ACTIVIDADES).map(key => `
                <div class="card-retro" onclick="registrarPuntos('${key}')">
                    <img src="${ACTIVIDADES[key].icono}" alt="${key}">
                    <span>${ACTIVIDADES[key].nombre}</span>
                </div>
            `).join('')}
        </div>
        <button class="boton-retro" style="margin-top:20px; font-size:10px;" onclick="mostrarPantallaHome()">VOLVER</button>
    `;
}

// ==========================================
// 5. ACCIONES
// ==========================================

function finalizarRegistro(personaje) {
    const nombre = document.getElementById("input-nombre").value;
    if (!nombre.trim()) {
        alert("Escribe tu nombre");
        return;
    }
    usuario.nombre = nombre;
    usuario.personaje = personaje;
    localStorage.setItem("pixel_nombre", nombre);
    localStorage.setItem("pixel_personaje", personaje);
    mostrarPantallaHome();
}

function registrarPuntos(id) {
    const actividad = ACTIVIDADES[id];
    const dia = new Date().getDay(); // 0: Dom, 1: Lun, 6: Sab
    
    let puntosGanados = actividad.puntos;
    if ([0, 1, 6].includes(dia)) {
        puntosGanados += 15; // Bonus
        alert("¡BONUS POR DÍA ESPECIAL! +15");
    }

    usuario.puntos += puntosGanados;
    localStorage.setItem("pixel_puntos", usuario.puntos);
    
    document.getElementById("puntos-totales").innerText = usuario.puntos;
    alert(`Ganaste ${puntosGanados} pts`);
    mostrarPantallaHome();
}

function resetApp() {
    if(confirm("¿Borrar todo?")) {
        localStorage.clear();
        location.reload();
    }
}

// ARRANQUE
window.onload = iniciarApp;