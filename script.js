
/* ==========================================
   🩵 OUR LITTLE WORLD
   Experiencia especial para Karime
   ========================================== */


/* 1. CONFIGURACIÓN */

const fechaInicio = new Date(2026, 3, 29, 0, 0, 0);

const obtenerElemento = (id) => document.getElementById(id);


/* 2. CONTADOR EN TIEMPO REAL */

function actualizarContador() {
    const ahora = new Date();
    const diferencia = Math.max(0, ahora - fechaInicio);

    const valores = {
        dias: Math.floor(diferencia / 86400000),
        horas: Math.floor((diferencia / 3600000) % 24),
        minutos: Math.floor((diferencia / 60000) % 60),
        segundos: Math.floor((diferencia / 1000) % 60),
        milisegundos: Math.floor(diferencia % 1000)
    };

    Object.entries(valores).forEach(([id, valor]) => {
        const elemento = obtenerElemento(id);

        if (elemento) {
            elemento.textContent = String(valor).padStart(
                id === "milisegundos" ? 3 : 2,
                "0"
            );
        }
    });
}

actualizarContador();
setInterval(actualizarContador, 50);


/* 3. MENSAJES ORIGINALES */

const sorpresas = [
    ["Día 1 ❤️", "Quiero que recuerdes lo especial que eres para mí."],
    ["Día 2 💗", "Desde que llegaste a mi vida, mis días tienen algo diferente."],
    ["Día 3 🌷", "Me encanta tu forma de ser, incluso cuando estás renegona jajaja."],
    ["Día 4 🧸", "Si pudiera elegir nuevamente, volvería a elegirte."],
    ["Día 5 💕", "Tu sonrisa es una de esas cosas que siempre quiero ver."],
    ["Día 6 🍬", "Espero que hoy tengas un día tan bonito como tú."],
    ["Día 7 ✨", "Gracias por cada momento que compartimos."],
    ["Día 8 ❤️", "No necesito un día perfecto si puedo compartirlo contigo."],
    ["Día 9 🌸", "Me gusta hacerte reír, aunque a veces mis bromas sean malas jajaja."],
    ["Día 10 💝", "Eres una personita muy importante en mi vida."],
    ["Día 11 🦋", "Quiero seguir conociendo cada parte de ti."],
    ["Día 12 💗", "Nunca dudes de lo mucho que significas para mí."],
    ["Día 13 🌷", "Me encanta hasta esa manera tuya de renegar."],
    ["Día 14 🧸", "Ojalá pudiera regalarte todos los momentos bonitos del mundo."],
    ["Día 15 ❤️", "Gracias por permitirme formar parte de tu vida."],
    ["Día 16 ✨", "Cada día encuentro una nueva razón para quererte."],
    ["Día 17 🍓", "Espero que nunca te falten motivos para sonreír."],
    ["Día 18 💕", "Eres una de mis casualidades favoritas."],
    ["Día 19 🌹", "Quiero que sigamos creando recuerdos bonitos."],
    ["Día 20 💗", "Aunque no siempre tenga las palabras correctas, lo que siento es sincero."],
    ["Día 21 🎀", "Me haces feliz con esos pequeños detalles que tienes."],
    ["Día 22 ❤️", "Llegaste a este día y todavía tengo muchísimas cosas bonitas que decirte."],
    ["Día 23 🌟", "Una nueva sorpresa para recordarte lo importante que eres."],
    ["Día 24 🎄", "Que hoy esté lleno de alegría, cariño y muchas sonrisas."],
    ["Día 25 🎁", "Mi regalo favorito es poder compartir momentos contigo."],
    ["Día 26 💝", "Gracias por todos esos momentos que hacen especial nuestra historia."],
    ["Día 27 🌷", "Quiero seguir acompañándote en muchos días más."],
    ["Día 28 💕", "Mañana llega una sorpresa especial. Espero que te guste."],
    ["Día 29 ❤️", `Desde aquel 29 de abril de 2026 comenzó nuestra historia, y desde entonces hemos compartido momentos que guardo con muchísimo cariño.

Gracias por cada sonrisa, cada conversación, cada ocurrencia y cada pequeño detalle que ha hecho especial este tiempo contigo.

Y bueno… te mando todo esto porque lamentablemente no puedo verte este día JAJAJA. Así que tendrás que conformarte con esta pequeña sorpresa virtual. 💗

Pero hablando en serio, Karime, quiero que sepas que eres alguien muy especial para mí. Me alegra muchísimo haberte conocido y poder compartir esta historia contigo.

Ojalá nos queden muchísimos momentos por vivir, recuerdos por crear y días para seguir eligiéndonos.

Esto no es un final, es solamente otra página de nuestra historia hasta el dia que te canses de mi.

Te quiero muchísimo. ❤️`]


/* 4. SISTEMA DE DESBLOQUEO */

function estaDesbloqueada(numero) {
    const hoy = new Date();

    if (numero <= 22) return true;

    const fechaDesbloqueo = new Date(2026, 11, numero);

    return hoy >= fechaDesbloqueo;
}


/* 5. GENERADOR DEL CALENDARIO */

function crearCalendario() {
    const calendario = obtenerElemento("calendario");

    if (!calendario) return;

    calendario.innerHTML = "";

    sorpresas.forEach((sorpresa, indice) => {
        const numero = indice + 1;
        const desbloqueada = estaDesbloqueada(numero);

        const casilla = document.createElement("button");

        casilla.type = "button";
        casilla.className = "casilla";

        if (desbloqueada) {
            casilla.classList.add("disponible");
            casilla.innerHTML = `🎁<span>${numero}</span>`;

            casilla.setAttribute(
                "aria-label",
                `Abrir sorpresa del día ${numero}`
            );

            casilla.addEventListener("click", () => {
                abrirSorpresa(numero);
            });
        } else {
            casilla.classList.add("bloqueada");
            casilla.innerHTML = `🔒<span>${numero}</span>`;
            casilla.disabled = true;

            casilla.setAttribute(
                "aria-label",
                `Sorpresa del día ${numero}, todavía bloqueada`
            );
        }

        if (numero === 29) {
            casilla.classList.add("especial");
        }

        calendario.appendChild(casilla);
    });
}


/* 6. ABRIR SORPRESAS */

function abrirSorpresa(numero) {
    if (!estaDesbloqueada(numero)) return;

    const sorpresa = sorpresas[numero - 1];
    const panel = obtenerElemento("sorpresaAdviento");

    if (!sorpresa || !panel) return;

    const numeroTexto = obtenerElemento("numeroSorpresa");
    const titulo = obtenerElemento("tituloSorpresa");
    const mensaje = obtenerElemento("mensajeSorpresa");

    if (!numeroTexto || !titulo || !mensaje) return;

    numeroTexto.textContent = `Sorpresa ${numero} de 29`;
    titulo.textContent = sorpresa[0];
    mensaje.textContent = sorpresa[1];

    panel.classList.remove("oculto");

    // Reiniciar la animación cada vez que se abre.
    panel.style.animation = "none";
    void panel.offsetWidth;
    panel.style.animation = "";

    panel.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}


/* 7. CERRAR SORPRESAS */

function cerrarSorpresa() {
    const panel = obtenerElemento("sorpresaAdviento");

    if (panel) {
        panel.classList.add("oculto");
    }
}


/* 8. CARTA SECRETA */

function abrirCarta() {
    const carta = obtenerElemento("cartaSecreta");

    if (!carta) return;

    carta.classList.toggle("oculto");

    if (!carta.classList.contains("oculto")) {
        carta.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }
}


/* 9. SORPRESA FINAL */

function mostrarSorpresa() {
    const sorpresa = obtenerElemento("sorpresaFinal");

    if (!sorpresa) return;

    sorpresa.classList.toggle("oculto");

    if (!sorpresa.classList.contains("oculto")) {
        sorpresa.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }
}


/* 10. ESTRELLAS FLOTANTES */

function crearEstrellas() {
    const contenedor = obtenerElemento("estrellas");

    if (!contenedor) return;

    contenedor.innerHTML = "";

    for (let i = 0; i < 25; i++) {
        const estrella = document.createElement("div");

        estrella.className = "estrella";
        estrella.textContent = Math.random() > 0.5 ? "✨" : "💕";

        estrella.style.left = `${Math.random() * 100}%`;
        estrella.style.animationDuration =
            `${5 + Math.random() * 10}s`;

        estrella.style.animationDelay =
            `${Math.random() * 5}s`;

        contenedor.appendChild(estrella);
    }
}


/* 11. NAVEGACIÓN INFERIOR INTELIGENTE */

function activarNavegacion() {
    const enlaces = document.querySelectorAll(".navegacion-app .nav-item");

    if (!enlaces.length) return;

    enlaces.forEach((enlace) => {
        enlace.addEventListener("click", (evento) => {
            const destino = enlace.getAttribute("href");

            if (!destino || !destino.startsWith("#")) return;

            const seccion = obtenerElemento(destino.slice(1));

            if (!seccion) return;

            evento.preventDefault();

            seccion.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

            history.replaceState(null, "", destino);
        });
    });

    const secciones = Array.from(enlaces)
        .map(enlace => obtenerElemento(
            enlace.getAttribute("href")?.slice(1)
        ))
        .filter(Boolean);

    if (!("IntersectionObserver" in window)) return;

    const observador = new IntersectionObserver((entradas) => {
        entradas.forEach((entrada) => {
            if (!entrada.isIntersecting) return;

            enlaces.forEach((enlace) => {
                const activo =
                    enlace.getAttribute("href") ===
                    `#${entrada.target.id}`;

                enlace.classList.toggle("activo", activo);

                if (activo) {
                    enlace.setAttribute("aria-current", "location");
                } else {
                    enlace.removeAttribute("aria-current");
                }
            });
        });
    }, {
        rootMargin: "-25% 0px -55% 0px",
        threshold: 0
    });

    secciones.forEach(seccion => observador.observe(seccion));
}


/* 12. EFECTO DE ENTRADA PARA LAS SECCIONES */

function animarSecciones() {
    const secciones = document.querySelectorAll(
        "main section, header"
    );

    if (!("IntersectionObserver" in window)) return;

    const observador = new IntersectionObserver((entradas, observer) => {
        entradas.forEach(entrada => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add("visible");
                observer.unobserve(entrada.target);
            }
        });
    }, {
        threshold: 0.12
    });

    secciones.forEach(seccion => {
        observador.observe(seccion);
    });
}


/* 13. INICIO DE LA APLICACIÓN */

function iniciarAplicacion() {
    crearCalendario();
    crearEstrellas();
    activarNavegacion();
    animarSecciones();

    console.log("🩵 OUR LITTLE WORLD iniciado correctamente.");
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciarAplicacion);
} else {
    iniciarAplicacion();
}


/* 14. ACTUALIZACIÓN AUTOMÁTICA DEL CALENDARIO */

let estadoCalendario = sorpresas.map(
    (_, indice) => estaDesbloqueada(indice + 1)
);

setInterval(() => {
    const nuevoEstado = sorpresas.map(
        (_, indice) => estaDesbloqueada(indice + 1)
    );

    const cambio = nuevoEstado.some(
        (estado, indice) => estado !== estadoCalendario[indice]
    );

    if (cambio) {
        estadoCalendario = nuevoEstado;
        crearCalendario();
    }
}, 60000);
