// Lee datos/propiedades.json y pinta el catálogo (index.html) o la ficha (propiedad.html).
// Bilingüe: ?lang=en o el botón EN/ES (se guarda en localStorage). Los textos de la interfaz
// viven en T; los de cada propiedad en su objeto "en" dentro del JSON (si falta, cae al español).
const RUTA_DATOS = "datos/propiedades.json";

const LANG = (() => {
  const q = new URLSearchParams(location.search).get("lang");
  if (q === "en" || q === "es") { try { localStorage.setItem("lang", q); } catch (e) {} return q; }
  try { const g = localStorage.getItem("lang"); if (g === "en" || g === "es") return g; } catch (e) {}
  return (navigator.language || "es").toLowerCase().startsWith("en") ? "en" : "es";
})();
const EN = LANG === "en";
document.documentElement.lang = LANG;

const T = {
  es: {
    "nav.propiedades": "Propiedades", "nav.nosotros": "Nosotros", "nav.contacto": "Contacto",
    "portada.ojo": "Campeche · Venta y renta",
    "portada.h1": "Casas con historia, hogares con calma.",
    "portada.p": "Una selección corta de propiedades en Campeche, presentadas con el cuidado que merecen.",
    "portada.boton": "Ver propiedades",
    "cat.ojo": "Catálogo", "cat.h2": "Propiedades disponibles",
    "filtro.todas": "Todas", "filtro.venta": "Venta", "filtro.renta": "Renta",
    "nos.ojo": "Nosotros", "nos.h2": "Pocas propiedades, bien atendidas.",
    "nos.p1": "No somos un portal: somos propietarios que muestran directamente lo que ofrecen. Cada casa se visita acompañada, con la documentación en regla y sin intermediarios.",
    "nos.p2": "Si buscas comprar o rentar en Campeche y prefieres hablar directo, escríbenos.",
    "nos.boton": "Hablemos",
    "con.ojo": "Contacto", "con.h2": "¿Te gustaría visitar alguna?",
    "con.p": "Escríbenos por WhatsApp o correo y agendamos una visita el mismo día.",
    "correo": "Correo",
    "ficha.amenidades": "Amenidades", "ficha.incluye": "Qué incluye", "ficha.condiciones": "Condiciones",
    "ficha.avances": "Avances", "ficha.usos": "Usos posibles", "ficha.ubicacion": "Ubicación",
    "ficha.zona": "Zona aproximada; la dirección exacta se comparte al agendar la visita.",
    "ficha.volver": "← Volver al catálogo",
    "ficha.visitar": "¿Quieres visitarla?",
    "ficha.visitar.p": "Escríbenos y coordinamos una visita acompañada, sin compromiso.",
    "rec": "rec", "banos": "baños", "const": "m² const.", "terreno": "m² terreno", "autos": "autos",
    "mes": "mes", "sin_precio": "Precio por definir", "tc": "tipo de cambio de referencia",
    "venta": "Venta", "renta": "Renta", "en_venta": "en venta", "en_renta": "en renta",
    "vacio": "Por ahora no hay propiedades en esta categoría.",
    "vendida": "Vendida", "vendida.t": "Esta propiedad ya se vendió.",
    "prox": "Próximamente", "prox.t": "En preparación: se está poniendo a punto antes de salir a la venta. Si te interesa, escríbenos y te avisamos primero.",
    "apartada": "Apartada", "rentada": "Rentada", "se_libera": "se libera", "lista": "Lista de espera",
    "libera.t": (b, f) => `Actualmente ${b.toLowerCase()}. Se libera el ${f}; puedes apartar tu visita desde ahora.`,
    "espera.t": (b) => `Actualmente ${b.toLowerCase()}, sin fecha de salida todavía. Déjanos tu contacto y serás el primero en saberlo cuando se libere.`,
    "wa.general": "Hola, me interesa información sobre sus propiedades.",
    "wa.avisar": (t, c) => `Hola, me interesa "${t}" (${c}). ¿Me avisan cuando esté disponible?`,
    "wa.visita": (t, c) => `Hola, me interesa "${t}" (${c}). ¿Podemos agendar una visita?`,
    "fotos.todas": (n) => `Ver las ${n} fotos`,
    "fin.h2": "Financiamiento directo",
    "fin.p": "Podemos estudiar una compra en pagos a un plazo de hasta 12 meses, directo con el propietario. Cuéntanos qué se te acomoda y te enviamos una propuesta.",
    "fin.pagos": "Lo que podrías pagar",
    "fin.enganche": "Enganche",
    "fin.mensual": "Pago mensual",
    "fin.final": "Pago final, al mes 12",
    "fin.origen": "¿De dónde saldría el pago final?",
    "fin.cuando": "¿Cuándo te gustaría comprar?",
    "fin.datos": "Tus datos",
    "fin.nombre": "Nombre",
    "fin.correo": "Correo",
    "fin.tel": "WhatsApp o teléfono",
    "fin.coment": "Comentarios (opcional)",
    "fin.tentativo.t": "Es un ejercicio tentativo.",
    "fin.tentativo": "No es una oferta de crédito ni compromete a ninguna de las partes. Cada propuesta está sujeta a evaluación, y el esquema definitivo se prepara y se firma ante notario.",
    "fin.enviar.w": "Enviar por WhatsApp",
    "fin.enviar.c": "Enviar por correo",
    "fin.priv": "Este sitio no guarda tus respuestas: se envían desde tu propio WhatsApp o correo a Sastal Propiedades, que las usa solo para preparar tu propuesta. Para que las borremos, escríbenos a contacto@sastal.mx.",
    "fin.ir": "Ver financiamiento directo",
    "fin.falta": "Revisa los campos marcados.",
    "fin.elige": "Elige una opción",
    "fin.origenes": ["Venta de otra propiedad", "Crédito bancario", "Ahorros o inversiones", "Otro", "Todavía no lo sé"],
    "fin.cuandos": ["Lo antes posible", "En 1 a 3 meses", "En 3 a 6 meses", "Más adelante"],
    "fin.pct": (n) => `${n} % del precio`,
    "fin.cubre": (pre) => `Con esto cubrirías el precio completo: ${pre}.`,
    "fin.resta": (tot, pre, r) => `Con esto cubrirías ${tot} de ${pre}. Faltarían ${r}; envíalo de todos modos y vemos opciones.`,
    "fin.msg": (x) => `Hola, me interesa el financiamiento directo de "${x.titulo}" (${x.precio}).\n\nEnganche: ${x.enganche}\nPago mensual: ${x.mensual}\nPago final (mes 12): ${x.final}\nOrigen del pago final: ${x.origen}\nCuándo: ${x.cuando}\n\nNombre: ${x.nombre}\nCorreo: ${x.correo}\nTeléfono: ${x.tel}${x.coment ? `\nComentarios: ${x.coment}` : ""}\n\nEntiendo que es tentativo y que el esquema final se prepara con el notario.`,
    "idioma": "EN",
  },
  en: {
    "nav.propiedades": "Properties", "nav.nosotros": "About", "nav.contacto": "Contact",
    "portada.ojo": "Campeche, Mexico · For sale and for rent",
    "portada.h1": "Homes with history, lived in calm.",
    "portada.p": "A short selection of properties in Campeche, presented with the care they deserve.",
    "portada.boton": "See properties",
    "cat.ojo": "Catalog", "cat.h2": "Available properties",
    "filtro.todas": "All", "filtro.venta": "For sale", "filtro.renta": "For rent",
    "nos.ojo": "About us", "nos.h2": "A few properties, well looked after.",
    "nos.p1": "We are not a listings portal: we are owners showing directly what we offer. Every home is visited with us, with the paperwork in order and no middlemen.",
    "nos.p2": "If you are looking to buy or rent in Campeche and prefer to talk directly, write to us. Foreign buyers welcome.",
    "nos.boton": "Let's talk",
    "con.ojo": "Contact", "con.h2": "Would you like to visit one?",
    "con.p": "Write to us on WhatsApp or by email and we'll schedule a visit the same day.",
    "correo": "Email",
    "ficha.amenidades": "Features", "ficha.incluye": "What's included", "ficha.condiciones": "Terms",
    "ficha.avances": "Progress", "ficha.usos": "Possible uses", "ficha.ubicacion": "Location",
    "ficha.zona": "Approximate area; the exact address is shared when scheduling a visit.",
    "ficha.volver": "← Back to catalog",
    "ficha.visitar": "Want to visit?",
    "ficha.visitar.p": "Write to us and we'll arrange a guided visit, no obligation.",
    "rec": "bd", "banos": "ba", "const": "m² built", "terreno": "m² lot", "autos": "cars",
    "mes": "month", "sin_precio": "Price to be announced", "tc": "reference exchange rate",
    "venta": "For sale", "renta": "For rent", "en_venta": "for sale", "en_renta": "for rent",
    "vacio": "No properties in this category right now.",
    "vendida": "Sold", "vendida.t": "This property has been sold.",
    "prox": "Coming soon", "prox.t": "In preparation: being readied before going on the market. If you're interested, write to us and we'll let you know first.",
    "apartada": "Reserved", "rentada": "Rented", "se_libera": "available", "lista": "Waiting list",
    "libera.t": (b, f) => `Currently ${b.toLowerCase()}. Available on ${f}; you can book your visit now.`,
    "espera.t": (b) => `Currently ${b.toLowerCase()}, no move-out date yet. Leave us your contact and you'll be the first to know when it frees up.`,
    "wa.general": "Hello, I'd like information about your properties.",
    "wa.avisar": (t, c) => `Hello, I'm interested in "${t}" (${c}). Can you let me know when it becomes available?`,
    "wa.visita": (t, c) => `Hello, I'm interested in "${t}" (${c}). Can we schedule a visit?`,
    "fotos.todas": (n) => `See all ${n} photos`,
    "fin.h2": "Owner financing",
    "fin.p": "We can consider a purchase in installments over up to 12 months, directly with the owner. Tell us what works for you and we'll send you a proposal.",
    "fin.pagos": "What you could pay",
    "fin.enganche": "Down payment (MXN)",
    "fin.mensual": "Monthly payment (MXN)",
    "fin.final": "Final payment at month 12 (MXN)",
    "fin.origen": "Where would the final payment come from?",
    "fin.cuando": "When would you like to buy?",
    "fin.datos": "Your details",
    "fin.nombre": "Name",
    "fin.correo": "Email",
    "fin.tel": "WhatsApp or phone",
    "fin.coment": "Comments (optional)",
    "fin.tentativo.t": "This is a tentative exercise.",
    "fin.tentativo": "It is not a credit offer and does not bind either party. Every proposal is subject to review, and the final terms are prepared and signed before a Mexican notary public.",
    "fin.enviar.w": "Send by WhatsApp",
    "fin.enviar.c": "Send by email",
    "fin.priv": "This site does not store your answers: they are sent from your own WhatsApp or email to Sastal Propiedades, which uses them only to prepare your proposal. To have them deleted, write to contacto@sastal.mx.",
    "fin.ir": "See owner financing",
    "fin.falta": "Please check the highlighted fields.",
    "fin.elige": "Choose an option",
    "fin.origenes": ["Sale of another property", "Bank loan", "Savings or investments", "Other", "Not sure yet"],
    "fin.cuandos": ["As soon as possible", "In 1 to 3 months", "In 3 to 6 months", "Later"],
    "fin.pct": (n) => `${n}% of the price`,
    "fin.cubre": (pre) => `This would cover the full price: ${pre}.`,
    "fin.resta": (tot, pre, r) => `This would cover ${tot} of ${pre}. ${r} would remain; send it anyway and we'll look at options.`,
    "fin.msg": (x) => `Hello, I'm interested in owner financing for "${x.titulo}" (${x.precio}).\n\nDown payment: ${x.enganche}\nMonthly payment: ${x.mensual}\nFinal payment (month 12): ${x.final}\nSource of final payment: ${x.origen}\nWhen: ${x.cuando}\n\nName: ${x.nombre}\nEmail: ${x.correo}\nPhone: ${x.tel}${x.coment ? `\nComments: ${x.coment}` : ""}\n\nI understand this is tentative and the final terms are prepared with the notary.`,
    "idioma": "ES",
  },
};
const t = (k, ...a) => { const v = T[LANG][k] ?? T.es[k] ?? k; return typeof v === "function" ? v(...a) : v; };
// Campo de la propiedad en el idioma activo (cae al español si no hay traducción).
const tr = (p, campo) => (EN && p.en && p.en[campo] != null) ? p.en[campo] : p[campo];

const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const fmtFecha = (iso) => new Date(iso + "T12:00:00").toLocaleDateString(EN ? "en-US" : "es-MX", { day: "numeric", month: "long", year: "numeric" });
const fmtUSD = (n) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

let SITIO = {};
function fmtPrecio(p, conUSD = false) {
  if (p.precio == null) return `<small>${t("sin_precio")}</small>`;
  const n = new Intl.NumberFormat("es-MX", { style: "currency", currency: p.moneda || "MXN", maximumFractionDigits: 0 }).format(p.precio);
  let html = p.operacion === "renta" ? `${n} <small>MXN / ${t("mes")}</small>` : `${n} <small>MXN</small>`;
  const tc = SITIO.usd && SITIO.usd.tipo_cambio;
  if (conUSD && tc && (p.moneda || "MXN") === "MXN") {
    const usd = Math.round(p.precio / tc / (p.operacion === "renta" ? 10 : 1000)) * (p.operacion === "renta" ? 10 : 1000);
    html += `<span class="usd">≈ ${fmtUSD(usd)} USD${p.operacion === "renta" ? ` / ${t("mes")}` : ""} <small>· ${t("tc")} ${tc}, ${fmtFecha(SITIO.usd.fecha)}</small></span>`;
  }
  return html;
}

// Estado de la propiedad: disponible (default), rentada, vendida, en_preparacion.
// disponible_desde (AAAA-MM-DD) es opcional; sin fecha se ofrece lista de espera.
// Una propiedad disponible puede traer nota_estado (+ etiqueta_estado), p. ej. «Entrega en 15 días».
function estadoInfo(p) {
  const e = p.estado || "disponible";
  const nota = tr(p, "nota_estado");
  if (e === "disponible") return nota ? { etiqueta: tr(p, "etiqueta_estado") || "", corta: tr(p, "etiqueta_estado"), texto: nota } : null;
  if (e === "vendida") return { etiqueta: t("vendida"), texto: t("vendida.t") };
  if (e === "en_preparacion") return { etiqueta: t("prox"), texto: nota || t("prox.t") };
  const base = p.operacion === "venta" ? t("apartada") : t("rentada");
  if (p.disponible_desde) return { etiqueta: `${base} · ${t("se_libera")} ${fmtFecha(p.disponible_desde)}`, corta: `${cap(t("se_libera"))} ${fmtFecha(p.disponible_desde)}`, texto: t("libera.t", base, fmtFecha(p.disponible_desde)) };
  return { etiqueta: base, corta: t("lista"), texto: nota || t("espera.t", base) };
}
const linkWhats = (sitio, texto) => `https://wa.me/${sitio.whatsapp}?text=${encodeURIComponent(texto)}`;

function datosLinea(p, completo = false) {
  const partes = [];
  if (p.recamaras) partes.push(`<span><b>${p.recamaras}</b> ${t("rec")}</span>`);
  if (p.banos) partes.push(`<span><b>${p.banos}</b> ${t("banos")}</span>`);
  if (p.construccion_m2) partes.push(`<span><b>${p.construccion_m2}</b> ${t("const")}</span>`);
  if (completo && p.terreno_m2) partes.push(`<span><b>${p.terreno_m2}</b> ${t("terreno")}</span>`);
  if (completo && p.estacionamientos) partes.push(`<span><b>${p.estacionamientos}</b> ${t("autos")}</span>`);
  return partes.join("");
}

function tarjeta(p) {
  const est = estadoInfo(p);
  return `
  <a class="tarjeta" href="propiedad.html?clave=${p.clave}">
    <div class="foto">
      <img src="${p.fotos[0]}" alt="${tr(p, "titulo")}" loading="lazy">
      <span class="etiqueta">${t(p.operacion)}</span>
      ${est && (est.corta || est.etiqueta) ? `<span class="etiqueta estado">${est.corta || est.etiqueta}</span>` : ""}
    </div>
    <div class="cuerpo">
      <div class="lugar">${p.colonia} · ${p.ciudad}</div>
      <h3>${tr(p, "titulo")}</h3>
      <div class="precio">${fmtPrecio(p)}</div>
      <div class="datos">${datosLinea(p)}</div>
    </div>
  </a>`;
}

// Textos fijos de la página (data-i18n="clave") y botón de idioma.
function traducirInterfaz() {
  document.querySelectorAll("[data-i18n]").forEach((el) => el.textContent = t(el.dataset.i18n));
  const b = document.getElementById("idioma");
  if (b) {
    b.textContent = t("idioma");
    b.addEventListener("click", (e) => {
      e.preventDefault();
      try { localStorage.setItem("lang", EN ? "es" : "en"); } catch (x) {}
      const u = new URL(location.href); u.searchParams.set("lang", EN ? "es" : "en"); location.href = u.toString();
    });
  }
}

function pintarCatalogo(d) {
  const rejilla = document.getElementById("rejilla");
  const filtros = document.querySelectorAll(".filtros button");
  let filtro = "todas";
  const pintar = () => {
    const lista = d.propiedades
      .filter((p) => filtro === "todas" || p.operacion === filtro)
      .sort((a, b) => ((a.estado || "disponible") === "disponible" ? 0 : 1) - ((b.estado || "disponible") === "disponible" ? 0 : 1));
    rejilla.innerHTML = lista.length ? lista.map(tarjeta).join("") : `<p class="vacio">${t("vacio")}</p>`;
  };
  filtros.forEach((b) => b.addEventListener("click", () => {
    filtros.forEach((x) => x.classList.remove("activo"));
    b.classList.add("activo");
    filtro = b.dataset.filtro;
    pintar();
  }));
  pintar();
  const destacada = d.propiedades.find((p) => p.destacada) || d.propiedades[0];
  const hero = document.getElementById("portada-img");
  if (hero && destacada) hero.src = destacada.fotos[0];
  document.querySelectorAll("[data-whats]").forEach((a) => a.href = linkWhats(d.sitio, t("wa.general")));
  document.querySelectorAll("[data-correo]").forEach((a) => {
    if (d.sitio.correo) a.href = `mailto:${d.sitio.correo}`; else a.remove();
  });
}

// Cuestionario de financiamiento directo (propiedades con "financiamiento": true). No hay servidor:
// arma el mensaje y abre el WhatsApp o el correo de la persona, que decide si lo envía.
function pintarFinanciamiento(p, sitio, titulo) {
  if (!p.financiamiento || p.operacion !== "venta" || !p.precio) return;
  const MESES = 11; // pagos mensuales antes del pago final del mes 12
  const f = document.getElementById("form-fin");
  const pesos = (n) => "$" + Math.round(n).toLocaleString("es-MX") + " MXN";
  const num = (k) => Number(f.elements[k].value.replace(/\D/g, "")) || 0;
  const llenar = (id, ops) => {
    const s = document.getElementById(id);
    s.add(new Option(t("fin.elige"), ""));
    ops.forEach((o) => s.add(new Option(o, o)));
    s.required = true;
  };
  llenar("fin-origen", t("fin.origenes"));
  llenar("fin-cuando", t("fin.cuandos"));
  const resumir = () => {
    const eng = num("enganche"), tot = eng + num("mensual") * MESES + num("final");
    document.getElementById("fin-porcentaje").textContent = eng ? t("fin.pct", Math.round(eng / p.precio * 100)) : "";
    const r = document.getElementById("fin-resumen");
    r.hidden = !(eng && num("mensual"));
    r.textContent = tot >= p.precio ? t("fin.cubre", pesos(p.precio)) : t("fin.resta", pesos(tot), pesos(p.precio), pesos(p.precio - tot));
  };
  ["enganche", "mensual", "final"].forEach((k) => f.elements[k].addEventListener("input", (e) => {
    const n = e.target.value.replace(/\D/g, "").slice(0, 9);
    e.target.value = n ? Number(n).toLocaleString("es-MX") : "";
    resumir();
  }));
  const valido = (el) => el.checkValidity() && !(el.required && !el.value.trim()) && !(["enganche", "mensual"].includes(el.name) && !num(el.name));
  f.addEventListener("input", (e) => { if (valido(e.target)) e.target.classList.remove("mal"); });
  f.addEventListener("submit", (e) => {
    e.preventDefault();
    const campos = [...f.elements].filter((el) => el.name);
    const malos = campos.filter((el) => { const m = !valido(el); el.classList.toggle("mal", m); el.setAttribute("aria-invalid", m); return m; });
    const err = document.getElementById("fin-error");
    err.hidden = !malos.length;
    if (malos.length) { err.textContent = t("fin.falta"); malos[0].focus(); return; }
    const v = (k) => f.elements[k].value.trim();
    const msg = t("fin.msg", {
      titulo, precio: pesos(p.precio), enganche: pesos(num("enganche")), mensual: pesos(num("mensual")), final: pesos(num("final")),
      origen: v("origen"), cuando: v("cuando"), nombre: v("nombre"), correo: v("correo"), tel: v("tel"), coment: v("coment"),
    });
    if (e.submitter && e.submitter.value === "correo") location.href = `mailto:${sitio.correo}?subject=${encodeURIComponent(t("fin.h2") + " · " + titulo)}&body=${encodeURIComponent(msg)}`;
    else window.open(linkWhats(sitio, msg), "_blank", "noopener");
  });
  document.getElementById("bloque-financiamiento").hidden = false;
  document.getElementById("ir-fin").hidden = false;
}

function pintarFicha(d) {
  const clave = new URLSearchParams(location.search).get("clave");
  const p = d.propiedades.find((x) => x.clave === clave) || d.propiedades[0];
  const titulo = tr(p, "titulo");
  document.title = `${titulo} · ${d.sitio.nombre}`;
  document.getElementById("galeria").innerHTML = p.fotos.slice(0, 3).map((f, i) => `<img src="${f}" alt="${titulo} ${i + 1}" data-i="${i}">`).join("")
    + (p.fotos.length > 3 ? `<button type="button" class="ver-fotos" data-i="0">${t("fotos.todas", p.fotos.length)}</button>` : "");
  document.getElementById("ojo").textContent = EN ? `${cap(tr(p, "tipo"))} ${t("en_" + p.operacion)}` : `${cap(p.tipo)} ${t("en_" + p.operacion)}`;
  document.getElementById("titulo").textContent = titulo;
  document.getElementById("lugar").textContent = `${p.colonia} · ${p.ciudad}`;
  document.getElementById("precio").innerHTML = fmtPrecio(p, true);
  const ant = tr(p, "antiguedad");
  document.getElementById("datos").innerHTML = datosLinea(p, true) + (ant ? `<span><b>${ant}</b></span>` : "");
  document.getElementById("texto").textContent = tr(p, "descripcion");
  document.getElementById("amenidades").innerHTML = tr(p, "amenidades").map((a) => `<li>${a}</li>`).join("");
  const eq = tr(p, "equipamiento");
  if (eq && Object.keys(eq).length) {
    document.getElementById("equipamiento").innerHTML = Object.entries(eq)
      .map(([g, items]) => `<h3>${g}</h3><ul class="amenidades">${items.map((i) => `<li>${i}</li>`).join("")}</ul>`).join("");
    document.getElementById("bloque-equipamiento").hidden = false;
  }
  const usos = tr(p, "usos_texto");
  if (usos) {
    document.getElementById("usos").textContent = usos;
    document.getElementById("bloque-usos").hidden = false;
  }
  const ubi = tr(p, "ubicacion_texto");
  if (ubi) {
    const u = document.getElementById("ubicacion-texto"); u.textContent = ubi; u.hidden = false;
  }
  if (p.cercanias && p.cercanias.length) {
    const c = document.getElementById("cercanias");
    c.innerHTML = p.cercanias.map((k) => { const x = (EN && k.en) ? k.en : k; return `<li><span>${x.nombre}</span><b>${x.dato}</b></li>`; }).join("");
    c.hidden = false;
  }
  const cond = tr(p, "condiciones");
  if (cond && cond.length) {
    document.getElementById("condiciones").innerHTML = cond.map((c) => `<li>${c}</li>`).join("");
    document.getElementById("bloque-condiciones").hidden = false;
  }
  pintarFinanciamiento(p, d.sitio, titulo);
  const est = estadoInfo(p);
  const banda = document.getElementById("estado");
  if (est) {
    banda.innerHTML = est.etiqueta ? `<strong>${est.etiqueta}</strong> — ${est.texto}` : est.texto;
    banda.hidden = false;
  }
  if (p.bitacora && p.bitacora.length) {
    document.getElementById("bitacora").innerHTML = p.bitacora.map((b) => `
      <article class="avance">
        <div class="ojo">${fmtFecha(b.fecha)}</div>
        <p>${(EN && b.en) || b.texto}</p>
        ${(b.fotos || []).length ? `<div class="avance-fotos">${b.fotos.map((f) => `<img src="${f}" alt="" loading="lazy">`).join("")}</div>` : ""}
      </article>`).join("");
    document.getElementById("bloque-bitacora").hidden = false;
  }
  const msg = (p.estado === "rentada" || p.estado === "en_preparacion")
    ? t("wa.avisar", titulo, p.colonia)
    : t("wa.visita", titulo, p.colonia);
  document.getElementById("whats").href = linkWhats(d.sitio, msg);
  const correo = document.getElementById("correo");
  if (d.sitio.correo) correo.href = `mailto:${d.sitio.correo}?subject=${encodeURIComponent(titulo)}`; else correo.remove();

  // Mapa (Leaflet + OpenStreetMap, sin llave). Círculo en vez de pin exacto: la dirección se da en la visita.
  if (window.L && p.lat) {
    const m = L.map("mapa", { scrollWheelZoom: false }).setView([p.lat, p.lng], 15);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { attribution: "© OpenStreetMap" }).addTo(m);
    L.circle([p.lat, p.lng], { radius: 250, color: "#8c7b5a", fillColor: "#8c7b5a", fillOpacity: .25, weight: 1 }).addTo(m);
  }

  // Visor de fotos
  const visor = document.getElementById("visor");
  const vimg = visor.querySelector("img");
  let i = 0;
  const mostrar = (k) => { i = (k + p.fotos.length) % p.fotos.length; vimg.src = p.fotos[i]; visor.classList.add("abierto"); };
  document.querySelectorAll("#galeria img, #galeria .ver-fotos").forEach((el) => el.addEventListener("click", () => mostrar(+el.dataset.i)));
  visor.querySelector(".cerrar").onclick = () => visor.classList.remove("abierto");
  visor.querySelector(".ant").onclick = () => mostrar(i - 1);
  visor.querySelector(".sig").onclick = () => mostrar(i + 1);
  document.addEventListener("keydown", (e) => {
    if (!visor.classList.contains("abierto")) return;
    if (e.key === "Escape") visor.classList.remove("abierto");
    if (e.key === "ArrowLeft") mostrar(i - 1);
    if (e.key === "ArrowRight") mostrar(i + 1);
  });
}

traducirInterfaz();
fetch(RUTA_DATOS + "?t=" + Date.now()).then((r) => r.json()).then((d) => {
  SITIO = d.sitio;
  document.querySelectorAll("[data-marca]").forEach((el) => el.innerHTML = d.sitio.nombre.replace(/(\w+)$/, "<span>$1</span>"));
  if (document.getElementById("rejilla")) pintarCatalogo(d);
  if (document.getElementById("galeria")) pintarFicha(d);
  // Los enlaces internos conservan el idioma elegido.
  if (EN) document.querySelectorAll('a[href^="index.html"], a[href^="propiedad.html"]').forEach((a) => {
    const u = new URL(a.getAttribute("href"), location.href); u.searchParams.set("lang", "en"); a.href = u.toString();
  });
});
