/* ============================================================
   Contracultura Bar — comportamiento
   Todo el contenido sale de datos.js. Acá solo hay lógica.
   ============================================================ */

document.documentElement.classList.add("js");

const $  = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const precio = n => "$ " + n.toLocaleString("es-AR");

/* ---------- NAV ---------- */
const nav = $("#nav"), burger = $("#burger"), links = $("#links");

const alScrollear = () => nav.classList.toggle("solido", scrollY > 40);
addEventListener("scroll", alScrollear, { passive: true });
alScrollear();

burger.addEventListener("click", () => {
  const abierto = links.classList.toggle("abierto");
  burger.setAttribute("aria-expanded", String(abierto));
  document.body.style.overflow = abierto ? "hidden" : "";
});

links.addEventListener("click", e => {
  if (e.target.tagName !== "A") return;
  links.classList.remove("abierto");
  burger.setAttribute("aria-expanded", "false");
  document.body.style.overflow = "";
});

/* ---------- MENÚ ---------- */
const ES_DIETA = /vegano|vegetariano|vegana|edición limitada/i;

function pintarMenu(clave) {
  const cat = MENU[clave];
  const platos = cat.items.map(([nom, desc, val, etq]) => `
    <div class="plato">
      <span class="plato__nom">${nom}${etq
        ? `<span class="etiqueta${ES_DIETA.test(etq) ? " etiqueta--dieta" : ""}">${etq}</span>`
        : ""}</span>
      <span class="plato__precio">${precio(val)}</span>
      <p class="plato__desc">${desc}</p>
    </div>`).join("");

  $("#menu-contenido").innerHTML =
    (cat.nota ? `<p class="menu__nota-cat">${cat.nota}</p>` : "") +
    `<div class="menu__grid">${platos}</div>`;
}

$$(".tabs button").forEach(b => b.addEventListener("click", () => {
  $$(".tabs button").forEach(o => o.setAttribute("aria-selected", "false"));
  b.setAttribute("aria-selected", "true");
  pintarMenu(b.dataset.tab);
}));
pintarMenu("cervezas");

/* ---------- GALERÍA + LIGHTBOX ---------- */
const url = id => id;
$("#galeria").innerHTML = GALERIA.map(([id, alt], i) => `
  <button data-i="${i}" aria-label="Ampliar: ${alt}">
    <div class="duo"><img src="${url(id, 700)}" alt="${alt}" loading="lazy"></div>
  </button>`).join("");

const lb = $("#lightbox"), lbImg = $("#lb-img"), lbCont = $("#lb-contador");
let actual = 0;

function abrirLB(i) {
  actual = (i + GALERIA.length) % GALERIA.length;
  const [id, alt] = GALERIA[actual];
  lbImg.src = url(id, 1600);
  lbImg.alt = alt;
  lbCont.textContent = `${actual + 1} / ${GALERIA.length}`;
  lb.hidden = false;
  document.body.style.overflow = "hidden";
}
function cerrarLB() {
  lb.hidden = true;
  document.body.style.overflow = "";
}

$("#galeria").addEventListener("click", e => {
  const b = e.target.closest("button[data-i]");
  if (b) abrirLB(+b.dataset.i);
});
$("#lb-cerrar").addEventListener("click", cerrarLB);
$("#lb-prev").addEventListener("click", () => abrirLB(actual - 1));
$("#lb-next").addEventListener("click", () => abrirLB(actual + 1));
lb.addEventListener("click", e => { if (e.target === lb) cerrarLB(); });

addEventListener("keydown", e => {
  if (lb.hidden) return;
  if (e.key === "Escape")     cerrarLB();
  if (e.key === "ArrowLeft")  abrirLB(actual - 1);
  if (e.key === "ArrowRight") abrirLB(actual + 1);
});

/* ---------- HORARIOS ---------- */
// getDay() devuelve 0=domingo. La tabla arranca en lunes, así que se corrige.
const hoyIdx = (new Date().getDay() + 6) % 7;

$("#horarios").innerHTML = HORARIOS.map(([dia, abre, cierra], i) => `
  <div class="horario${i === hoyIdx ? " hoy" : ""}${!abre ? " horario--cerrado" : ""}">
    <span class="horario__dia">${dia}${i === hoyIdx ? " · hoy" : ""}</span>
    <span class="horario__hs">${abre ? `${abre} – ${cierra}` : "Cerrado"}</span>
  </div>`).join("");

// El cartel del hero cuenta el estado real, incluyendo días cerrados.
const cartel = $(".hero__abajo .mono");
const [, abreHoy, cierraHoy] = HORARIOS[hoyIdx];

function proximoDiaAbierto(desde) {
  for (let paso = 1; paso <= 7; paso++) {
    const idx = (desde + paso) % 7;
    if (HORARIOS[idx][1]) return HORARIOS[idx];
  }
  return null;
}

if (cartel) {
  if (!abreHoy) {
    const prox = proximoDiaAbierto(hoyIdx);
    cartel.textContent = prox
      ? `Cerrado hoy · reabrimos ${prox[0].toLowerCase()} ${prox[1]}`
      : "Cerrado hoy";
  } else {
    const ahora = new Date();
    const min = ahora.getHours() * 60 + ahora.getMinutes();
    const aMin = h => +h.slice(0, 2) * 60 + +h.slice(3);
    // Cierres después de medianoche (ej. 03:00) se tratan como +24h.
    const cierreMin = aMin(cierraHoy) <= aMin(abreHoy) ? aMin(cierraHoy) + 1440 : aMin(cierraHoy);
    const abierto = min >= aMin(abreHoy) || min < (cierreMin - 1440);
    cartel.textContent = abierto
      ? `Abierto ahora · cierra ${cierraHoy}`
      : `Cerrado ahora · abre ${abreHoy}`;
  }
}

/* ---------- HORARIOS DEL FORMULARIO DE RESERVA ---------- */
const selHora = $("#r-hora");
for (let h = 18; h <= 23; h++) {
  for (const m of ["00", "30"]) {
    const o = document.createElement("option");
    o.textContent = `${String(h).padStart(2, "0")}:${m}`;
    selHora.appendChild(o);
  }
}
selHora.value = "20:00";

const fecha = $("#r-fecha");
const hoyISO = new Date().toISOString().slice(0, 10);
fecha.min = hoyISO;
fecha.value = hoyISO;

/* ---------- VALIDACIÓN ---------- */
const form = $("#form-reserva");

function marcar(campo, mensaje) {
  const cont = campo.closest(".campo");
  const err = $(`.error[data-para="${campo.id}"]`);
  cont.classList.toggle("mal", Boolean(mensaje));
  if (err) err.textContent = mensaje || "";
  return !mensaje;
}

form.addEventListener("submit", e => {
  e.preventDefault();
  const nombre = $("#r-nombre"), tel = $("#r-tel"), f = $("#r-fecha");

  const okNombre = marcar(nombre, nombre.value.trim().length < 3
    ? "Poné tu nombre completo" : "");
  const digitos = tel.value.replace(/\D/g, "");
  const okTel = marcar(tel, digitos.length < 8 || digitos.length > 13
    ? "Revisá el teléfono" : "");
  const okFecha = marcar(f, !f.value || f.value < hoyISO
    ? "Elegí una fecha de hoy en adelante" : "");

  if (!(okNombre && okTel && okFecha)) {
    $(".campo.mal input, .campo.mal select")?.focus();
    return;
  }

  const personas = $("#r-personas").value;
  const hora = selHora.value;
  const nota = $("#r-nota").value.trim();

  let msg = `Hola! Quiero reservar una mesa\n`;
  msg += `\n*Nombre:* ${nombre.value.trim()}`;
  msg += `\n*Teléfono:* ${tel.value.trim()}`;
  msg += `\n*Personas:* ${personas}`;
  msg += `\n*Fecha:* ${f.value}`;
  msg += `\n*Horario:* ${hora}`;
  if (nota) msg += `\n*Nota:* ${nota}`;
  msg += `\n\nGracias!`;

  const waUrl = `https://wa.me/5491154184325?text=${encodeURIComponent(msg)}`;
  window.open(waUrl, "_blank");

  $("#form-ok").hidden = false;
  form.querySelector(".btn").textContent = "Pedir la reserva";
  form.reset();
  fecha.value = hoyISO;
  selHora.value = "20:00";
});

$$("#form-reserva input, #form-reserva select").forEach(c =>
  c.addEventListener("input", () => marcar(c, "")));

/* ---------- REVEAL AL SCROLLEAR ---------- */
function revisarReveals() {
  const pendientes = $$(".reveal:not(.visible)");
  if (!pendientes.length) return false;
  pendientes.forEach(el => {
    if (el.getBoundingClientRect().top < innerHeight - 40) el.classList.add("visible");
  });
  return true;
}

const obs = new IntersectionObserver(entradas => {
  entradas.forEach(en => {
    if (en.isIntersecting) en.target.classList.add("visible");
  });
}, { threshold: 0, rootMargin: "0px 0px -40px" });

$$(".reveal").forEach(el => obs.observe(el));

let pedido = false;
addEventListener("scroll", () => {
  if (pedido) return;
  pedido = true;
  requestAnimationFrame(() => { pedido = false; revisarReveals(); });
}, { passive: true });

addEventListener("resize", revisarReveals, { passive: true });
revisarReveals();
addEventListener("load", revisarReveals);
