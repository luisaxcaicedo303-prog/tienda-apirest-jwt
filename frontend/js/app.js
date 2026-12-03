// Direccion del backend
const API = "http://localhost:8080";

// Cada recurso dice sus campos y sus filtros
// Con esto el mismo codigo sirve para productos ventas y detalles
const RECURSOS = {
  producto: {
    titulo: "Productos", ruta: "/api/producto", vista: "cards",
    campos: [
      { k: "nombre", t: "Nombre" }, { k: "descripcion", t: "Descripcion" },
      { k: "precioCompra", t: "Precio compra", num: 1 }, { k: "precioVenta", t: "Precio venta", num: 1 }
    ],
    filtros: [{ t: "Buscar por nombre", ins: ["nombre"], url: v => `/buscarPorNombre?nombre=${enc(v.nombre)}` }]
  },
  venta: {
    titulo: "Ventas", ruta: "/api/venta", vista: "tabla",
    campos: [{ k: "fecha", t: "Fecha", tipo: "date" }, { k: "total", t: "Total", num: 1 }],
    cols: [["ID", r => r.id], ["Fecha", r => String(r.fecha).slice(0, 10)], ["Total", r => plata(r.total)]],
    filtros: [
      { t: "Total mayor o igual", ins: ["total"], url: v => `/mayorOIgualQue?total=${enc(v.total)}` },
      { t: "Entre fechas", ins: ["fechaInicio", "fechaFin"], tipo: "date",
        url: v => `/filtroEntreFechas?fechaInicio=${v.fechaInicio}&fechaFin=${v.fechaFin}` }
    ]
  },
  detalle: {
    titulo: "Detalles", ruta: "/api/detalle", vista: "tabla",
    campos: [
      { k: "ventaId", t: "ID venta", num: 1 }, { k: "productoId", t: "ID producto", num: 1 },
      { k: "cantidad", t: "Cantidad", num: 1 }, { k: "subtotal", t: "Subtotal", num: 1 }
    ],
    cols: [["ID", r => r.id], ["Venta", r => "#" + r.venta.id], ["Producto", r => r.producto.nombre],
      ["Cantidad", r => r.cantidad], ["Subtotal", r => plata(r.subtotal)]],
    filtros: [
      { t: "Por producto", ins: ["id"], url: v => `/producto/${enc(v.id)}` },
      { t: "Por venta", ins: ["id"], url: v => `/venta/${enc(v.id)}` },
      { t: "Cantidad menor o igual", ins: ["cantidades"], url: v => `/filtro?cantidades=${enc(v.cantidades)}` }
    ]
  }
};

let actual = "producto";   // pestana abierta
let editando = null;       // id que se esta editando

const enc = encodeURIComponent;
const plata = n => "$" + Number(n).toLocaleString("es-CO");
const $ = id => document.getElementById(id);

// Mensajito abajo a la derecha
function aviso(msg, error) {
  const t = $("toast");
  t.textContent = msg;
  t.className = "toast" + (error ? " err" : "");
  setTimeout(() => t.classList.add("hidden"), 3500);
}

// Funcion unica para hablar con la API
// Pone el token y revisa los errores comunes
function apiFetch(ruta, opciones = {}) {
  const token = localStorage.getItem("token");
  return fetch(API + ruta, {
    ...opciones,
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + token
    }
  }).then(async res => {
    if (res.status === 401) {
      cerrarSesion();
      throw new Error("Sesion vencida. Entra de nuevo.");
    }
    if (res.status === 403) throw new Error("No tienes permisos para esto.");
    if (!res.ok) {
      // El backend manda los errores en json
      const err = await res.json().catch(() => ({}));
      const detalle = err.errors ? Object.values(err.errors).join(", ") : err.message;
      throw new Error(detalle || "Error en la API");
    }
    return res.status === 204 ? null : res.json();
  });
}

// ---------- Login ----------
$("loginForm").addEventListener("submit", e => {
  e.preventDefault();
  fetch(API + "/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username: $("user").value, password: $("pass").value })
  })
    .then(res => {
      if (!res.ok) throw new Error("Usuario o contrasena incorrectos");
      return res.json();
    })
    .then(data => {
      localStorage.setItem("token", data.token);
      mostrarApp();
    })
    .catch(err => aviso(err.message, true));
});

function cerrarSesion() {
  localStorage.removeItem("token");
  $("app").classList.add("hidden");
  $("login").classList.remove("hidden");
}
$("logout").onclick = cerrarSesion;

function mostrarApp() {
  $("login").classList.add("hidden");
  $("app").classList.remove("hidden");
  $("tabs").innerHTML = "";
  Object.keys(RECURSOS).forEach(k => {
    const b = document.createElement("button");
    b.textContent = RECURSOS[k].titulo;
    b.onclick = () => { actual = k; editando = null; pintar(); };
    b.dataset.k = k;
    $("tabs").appendChild(b);
  });
  pintar();
}

// ---------- Pantalla de cada recurso ----------
function inputsHtml(lista, tipo, prefijo) {
  return lista.map(n => `<input id="${prefijo}${n}" type="${tipo || "text"}" placeholder="${n}" size="12">`).join("");
}

function pintar() {
  const r = RECURSOS[actual];
  document.querySelectorAll("#tabs button").forEach(b => b.classList.toggle("on", b.dataset.k === actual));

  const form = r.campos.map(c =>
    `<input id="f_${c.k}" type="${c.tipo || (c.num ? "number" : "text")}" ${c.num ? 'step="any"' : ""} placeholder="${c.t}" required>`).join("");
  const filtros = r.filtros.map((f, i) =>
    `<div class="row">${inputsHtml(f.ins, f.tipo, `q${i}_`)}<button class="btn small ghost" data-f="${i}">${f.t}</button></div>`).join("");

  $("main").innerHTML = `
    <div class="panel">
      <h3>${editando ? "Editar #" + editando : "Nuevo en " + r.titulo}</h3>
      <form id="form" class="row" style="margin-top:10px">${form}
        <button class="btn">${editando ? "Guardar" : "Crear"}</button>
        ${editando ? '<button type="button" id="cancelar" class="btn ghost">Cancelar</button>' : ""}
      </form>
    </div>
    <div class="panel">
      <div class="row"><h3>Buscar</h3>
        <input id="buscarId" type="number" placeholder="ID" size="6">
        <button class="btn small" id="porId">Buscar por ID</button>
        <button class="btn small ghost" id="todos">Ver todos</button></div>
      <div style="display:grid;gap:8px;margin-top:10px">${filtros}</div>
    </div>
    <div id="lista"></div>`;

  $("form").onsubmit = guardar;
  if (editando) $("cancelar").onclick = () => { editando = null; pintar(); };
  $("todos").onclick = cargar;
  $("porId").onclick = () => {
    const id = $("buscarId").value;
    if (!id) return aviso("Escribe un ID", true);
    apiFetch(`${r.ruta}/${id}`).then(x => lista([x])).catch(e => aviso(e.message, true));
  };
  document.querySelectorAll("[data-f]").forEach(b => b.onclick = () => {
    const f = r.filtros[b.dataset.f];
    const v = {};
    f.ins.forEach(n => v[n] = $(`q${b.dataset.f}_${n}`).value);
    if (f.ins.some(n => !v[n])) return aviso("Llena el filtro", true);
    apiFetch(r.ruta + f.url(v)).then(lista).catch(e => aviso(e.message, true));
  });
  cargar();
}

// Trae todo del backend
function cargar() {
  apiFetch(RECURSOS[actual].ruta).then(lista).catch(e => aviso(e.message, true));
}

// Dibuja los datos como cards o como tabla
function lista(datos) {
  const r = RECURSOS[actual];
  if (!datos.length) { $("lista").innerHTML = '<div class="empty">No hay datos</div>'; return; }
  const botones = id => `<button class="btn small ghost" data-e="${id}">Editar</button>
                         <button class="btn small danger" data-d="${id}">Eliminar</button>`;
  if (r.vista === "cards") {
    $("lista").innerHTML = `<div class="cards">${datos.map(p => `
      <div class="card"><span class="id">#${p.id}</span><h3>${p.nombre}</h3>
        <span class="muted">Compra: ${plata(p.precioCompra)}</span>
        <span class="price">${plata(p.precioVenta)}</span>
        <div class="actions">${botones(p.id)}</div></div>`).join("")}</div>`;
  } else {
    $("lista").innerHTML = `<div class="scroll"><table><tr>${r.cols.map(c => `<th>${c[0]}</th>`).join("")}<th></th></tr>
      ${datos.map(d => `<tr>${r.cols.map(c => `<td>${c[1](d)}</td>`).join("")}<td>${botones(d.id)}</td></tr>`).join("")}</table></div>`;
  }
  document.querySelectorAll("[data-d]").forEach(b => b.onclick = () => eliminar(b.dataset.d));
  document.querySelectorAll("[data-e]").forEach(b => b.onclick = () => {
    const fila = datos.find(x => x.id == b.dataset.e);
    editando = fila.id;
    pintar();
    // Rellenamos el form con lo que ya tenemos
    r.campos.forEach(c => {
      const val = c.k === "ventaId" ? fila.venta?.id : c.k === "productoId" ? fila.producto?.id : fila[c.k];
      if (val !== undefined) $("f_" + c.k).value = c.tipo === "date" ? String(val).slice(0, 10) : val;
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// Crear o editar segun el caso
function guardar(e) {
  e.preventDefault();
  const r = RECURSOS[actual];
  const body = {};
  r.campos.forEach(c => body[c.k] = c.num ? Number(`${$("f_" + c.k).value}`) : $("f_" + c.k).value);
  apiFetch(editando ? `${r.ruta}/${editando}` : r.ruta, {
    method: editando ? "PUT" : "POST",
    body: JSON.stringify(body)
  })
    .then(() => { aviso(editando ? "Actualizado" : "Creado"); editando = null; pintar(); })
    .catch(err => aviso(err.message, true));
}

function eliminar(id) {
  if (!confirm("Seguro que quieres eliminar #" + id + "?")) return;
  apiFetch(`${RECURSOS[actual].ruta}/${id}`, { method: "DELETE" })
    .then(() => { aviso("Eliminado"); cargar(); })
    .catch(err => aviso(err.message, true));
}

// Si ya hay token entramos directo
if (localStorage.getItem("token")) mostrarApp();
