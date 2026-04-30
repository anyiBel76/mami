const inicio = document.getElementById('inicio');
const mensaje = document.getElementById('mensaje');
const texto = document.getElementById('texto');
const music = document.getElementById('music');
const accion = document.getElementById('accion');
const gallery = document.getElementById('gallery');
const canvas = document.getElementById('confetti');
const ctx = canvas.getContext('2d');

const contenido = `Hoy no es un día cualquiera… hoy es el día de la mujer más importante de mi vida, mi mamá 💖

Feliz cumpleaños, mi amor bonito 🎂✨

No hay palabras suficientes para decirte cuánto te amo, pero aun así quiero intentarlo. Eres la persona que ha estado conmigo en cada paso, en cada caída y en cada logro. Eres mi refugio, mi fuerza y mi mayor bendición 🥹💕 Gracias por amarme de una forma tan pura, tan incondicional, tan única… un amor que solo tú sabes dar 🤍

Me siento profundamente orgullosa de ti, de la mujer tan fuerte, valiente y hermosa que eres 🌷 De todo lo que has superado, de todo lo que has construido y de la manera en la que siempre sigues adelante, incluso cuando no es fácil 💪✨ Eres mi ejemplo, mi inspiración y la persona a la que siempre quiero parecerme 💕

Si hoy soy quien soy, es gracias a ti. A tus enseñanzas, a tu paciencia y a tu amor infinito 🫶 Gracias por nunca soltarme, por creer en mí incluso cuando yo dudaba, por ser luz en mis días más oscuros 🌟

Hoy le pido a Dios 🙏 que te regale todo lo que tú mereces: felicidad infinita, salud, tranquilidad y muchos momentos llenos de amor 💫 Que nunca te falten sonrisas 😊, abrazos sinceros 🤗 y sueños por cumplir 🌈

Ojalá pudiera devolverte aunque sea una parte de todo lo que tú me has dado… porque eres lo mejor que me ha pasado en la vida 🥰

Te amo con todo mi corazón, mamá… hoy, mañana y siempre 💕
Feliz cumpleaños 🎉🎂✨`;

accion.addEventListener('click', () => {
    inicio.classList.add('oculto');
    mensaje.classList.remove('oculto');
    gallery.classList.add('oculto');

    if (music) {
        music.currentTime = 0;
        music.volume = 0.8;
        music.play().catch(() => {
            console.warn('No se pudo reproducir el audio automáticamente.');
        });
    }

    lanzarConfetti();
    escribirTexto(contenido, mostrarGaleria);
});

function escribirTexto(txt, callback) {
    texto.innerHTML = '';
    let i = 0;
    const velocidad = 30;

    function escribir() {
        if (i >= txt.length) {
            if (typeof callback === 'function') {
                callback();
            }
            return;
        }

        const char = txt.charAt(i);
        texto.innerHTML += char === '\n' ? '<br>' : char;
        i += 1;
        texto.scrollTop = texto.scrollHeight;
        setTimeout(escribir, velocidad);
    }

    escribir();
}

function mostrarGaleria() {
    gallery.classList.remove('oculto');
    gallery.classList.add('show');
}

function lanzarConfetti() {
    resizeCanvas();

    const pieces = Array.from({ length: 140 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height - canvas.height,
        r: Math.random() * 7 + 3,
        d: Math.random() * 3 + 2,
        tilt: Math.random() * 20 - 10,
        color: `hsl(${Math.random() * 360}, 94%, 58%)`
    }));

    function update() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        pieces.forEach(p => {
            ctx.beginPath();
            ctx.fillStyle = p.color;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p.x + p.tilt + 8, p.y + 8);
            ctx.lineTo(p.x + p.tilt - 8, p.y + 8);
            ctx.closePath();
            ctx.fill();

            p.y += p.d;
            p.x += Math.sin(p.y * 0.02);
            p.tilt += 0.02;

            if (p.y > canvas.height) {
                p.y = -20;
                p.x = Math.random() * canvas.width;
            }
        });

        requestAnimationFrame(update);
    }

    update();
}

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();
