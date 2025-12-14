/* app.js final - conectado al backend (rutas /api/...) */
const API_URL = "http://localhost:3001";

/* ------------- utilidades y validaciones ------------- */
function validarNombreSoloLetras(txt){ return /^[A-Za-zÁÉÍÓÚÑáéíóúñ\s]+$/.test(txt); }
function validarEmail(correo){ return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo); }
function validarPassword(pass){ return /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[\W_]).{6,}$/.test(pass); }
function mostrarErrorElemento(id, msj){ const el = document.getElementById(id); if(!el) return; el.innerText = msj; el.classList.remove("d-none"); el.classList.add("alert-danger"); }
function limpiarErrorElemento(id){ const el = document.getElementById(id); if(!el) return; el.classList.add("d-none"); }

/* sesión local */
function guardarUsuarioLocal(user){ localStorage.setItem("usuarioActivo", JSON.stringify(user)); actualizarNavbarUsuario(); }
function obtenerUsuarioLocal(){ return JSON.parse(localStorage.getItem("usuarioActivo")||"null"); }

/* actualizar navbar */
function actualizarNavbarUsuario(){
  const usuario = obtenerUsuarioLocal();
  document.querySelectorAll(".btn-login").forEach(b=> b.style.display = usuario ? "none" : "" );
  const userSpan = document.getElementById("userNameNav");
  if(userSpan) {
    if(usuario){ userSpan.innerText = usuario.nombre; userSpan.classList.remove("d-none"); } 
    else { userSpan.innerText=""; userSpan.classList.add("d-none"); }
  }
  const perfilLink = document.getElementById("nav-perfil");
  if(perfilLink) perfilLink.innerText = usuario ? usuario.nombre : "Perfil";
}
document.addEventListener("DOMContentLoaded", actualizarNavbarUsuario);

/* ------------------ PERFIL ------------------ */
function cargarPerfil() {
  console.log("📋 Cargando perfil...");
  const usuario = obtenerUsuarioLocal();
  const nombreElement = document.getElementById("perfilNombre");
  const correoElement = document.getElementById("perfilCorreo");
  
  console.log("Usuario en localStorage:", usuario);
  
  if (!usuario) {
    console.log("⚠️ No hay usuario logueado");
    if (nombreElement) nombreElement.innerText = "No has iniciado sesión";
    if (correoElement) correoElement.innerText = "";
    return;
  }
  
  console.log("✅ Usuario encontrado:", usuario.nombre, usuario.correo);
  
  if (nombreElement) {
    nombreElement.innerText = usuario.nombre;
    console.log("Nombre asignado a elemento");
  }
  
  if (correoElement) {
    correoElement.innerText = usuario.correo || "No disponible";
    console.log("Correo asignado a elemento");
  }
}

/* ------------------ REGISTRO / LOGIN ------------------ */
async function registrarUsuario(){
  const nombre = document.getElementById("regNombre")?.value?.trim();
  const correo = document.getElementById("regCorreo")?.value?.trim();
  const pass = document.getElementById("regPass")?.value;
  const pass2 = document.getElementById("regPass2")?.value;
  const alertaId = "alertReg";
  limpiarErrorElemento(alertaId);

  if(!nombre||!correo||!pass||!pass2) return mostrarErrorElemento(alertaId,"Completa todos los campos.");
  if(!validarNombreSoloLetras(nombre)) return mostrarErrorElemento(alertaId,"El nombre solo debe contener letras.");
  if(!validarEmail(correo)) return mostrarErrorElemento(alertaId,"Correo inválido.");
  if(!validarPassword(pass)) return mostrarErrorElemento(alertaId,"Contraseña: mayúscula, minúscula, número, símbolo y mínimo 6 caracteres.");
  if(pass!==pass2) return mostrarErrorElemento(alertaId,"Las contraseñas no coinciden.");

  try{
    const res = await fetch(`${API_URL}/api/registro`, {
      method:"POST", headers:{"Content-Type":"application/json"},
      body: JSON.stringify({ nombre, correo, password: pass })
    });
    const json = await res.json();
    if(res.status!==200 && res.status!==201) {
      return mostrarErrorElemento(alertaId, json.error || json.msg || "No se pudo registrar");
    }
    alert("Registro exitoso 🎉");
    window.location.href = "login.html";
  }catch(e){ console.error(e); mostrarErrorElemento(alertaId,"Error de conexión con el servidor."); }
}

async function loginUsuario(){
  const correo = document.getElementById("loginCorreo")?.value?.trim();
  const pass = document.getElementById("loginContrasena")?.value;
  const alertaId = "alertLogin";
  limpiarErrorElemento(alertaId);
  if(!correo||!pass) return mostrarErrorElemento(alertaId,"Completa correo y contraseña.");
  if(!validarEmail(correo)) return mostrarErrorElemento(alertaId,"Correo inválido.");

  try{
    const res = await fetch(`${API_URL}/api/login`, {
      method:"POST", headers:{"Content-Type":"application/json"},
      body: JSON.stringify({ correo, password: pass })
    });
    const json = await res.json();
    if(res.status !== 200){
      return mostrarErrorElemento(alertaId, json.error || "Credenciales incorrectas.");
    }
    guardarUsuarioLocal(json.usuario);
    alert("Bienvenido, " + json.usuario.nombre);
    window.location.href = "index.html";
  }catch(e){ console.error(e); mostrarErrorElemento(alertaId,"Error conexión servidor."); }
}

/* logout */
function cerrarSesion(){
  localStorage.removeItem("usuarioActivo");
  actualizarNavbarUsuario();
  window.location.href = "login.html";
}

/* ------------------ PRODUCTOS ------------------ */
async function fetchProductos(){
  try{
    const res = await fetch(`${API_URL}/api/productos`);
    return await res.json();
  }catch(e){
    console.error("Error API productos:", e);
    return JSON.parse(localStorage.getItem("productos")||"[]");
  }
}
function crearCardProducto(p){
  const btnClass = p.categoria === "hombre" ? "btn-gray" : "btn-pink";
  const btnOutline = p.categoria === "hombre" ? "btn-outline-gray" : "btn-outline-pink";
  return `
    <div class="col-md-4 fade-in">
      <div class="card shadow-sm">
        <img src="${p.imagen}" class="card-img-top" onclick="verDetalleFetch(${p.id})" style="cursor:pointer;">
        <div class="card-body">
          <h5>${p.nombre}</h5>
          <p>$${p.precio}</p>
          <button class="${btnOutline} w-100 mb-2" onclick="agregarFavorito(${p.id})">Agregar a favoritos</button>
          <button class="${btnClass} w-100" onclick="verDetalleFetch(${p.id})">Ver detalles</button>
        </div>
      </div>
    </div>
  `;
}
async function renderProductos(){
  const listaM = document.getElementById("listaMujeres");
  const listaH = document.getElementById("listaHombres");
  const productos = await fetchProductos();
  if(listaM) listaM.innerHTML = productos.filter(p=>p.categoria==="mujer").map(crearCardProducto).join("");
  if(listaH) listaH.innerHTML = productos.filter(p=>p.categoria==="hombre").map(crearCardProducto).join("");
}

/* ------------------ FAVORITOS (API) ------------------ */
function crearCardFavorito(p){
  return `
    <div class="col-md-4 fade-in">
      <div class="card shadow-sm">
        <img src="${p.imagen}" class="card-img-top" onclick="verDetalleFetch(${p.id})" style="cursor:pointer;">
        <div class="card-body">
          <h5>${p.nombre}</h5>
          <p>$${p.precio}</p>
          <button class="btn btn-danger w-100 mb-2" onclick="eliminarFavorito(${p.id})">Quitar de favoritos</button>
          <button class="btn btn-pink w-100" onclick="verDetalleFetch(${p.id})">Ver detalles</button>
        </div>
      </div>
    </div>
  `;
}

async function agregarFavorito(id){
  const usuario = obtenerUsuarioLocal();
  if(!usuario){ alert("Debes iniciar sesión"); return window.location.href="login.html"; }
  try{
    await fetch(`${API_URL}/api/favoritos/agregar`, {
      method:"POST", headers:{"Content-Type":"application/json"},
      body: JSON.stringify({ usuario_id: usuario.id, producto_id: id })
    });
    alert("Agregado a favoritos 💗");
    if(location.pathname.includes("favoritos")) cargarFavoritos();
  }catch(e){ console.error(e); alert("No se pudo agregar favorito."); }
}

async function eliminarFavorito(id){
  const usuario = obtenerUsuarioLocal();
  if(!usuario){ alert("Debes iniciar sesión"); return window.location.href="login.html"; }
  try{
    await fetch(`${API_URL}/api/favoritos/eliminar`, {
      method:"DELETE", headers:{"Content-Type":"application/json"},
      body: JSON.stringify({ usuario_id: usuario.id, producto_id: id })
    });
    cargarFavoritos();
  }catch(e){ console.error(e); alert("No se pudo eliminar favorito."); }
}

async function cargarFavoritos(){
  const cont = document.getElementById("listaFavoritos");
  if(!cont) return;
  const usuario = obtenerUsuarioLocal();
  if(!usuario){ cont.innerHTML = `<p class="text-center text-muted">Inicia sesión para ver tus favoritos.</p>`; return; }
  try{
    const res = await fetch(`${API_URL}/api/favoritos/${usuario.id}`);
    const lista = await res.json();
    if(!Array.isArray(lista) || lista.length===0){ cont.innerHTML = `<p class="text-center text-muted">No tienes productos en favoritos 💔</p>`; return; }
    cont.innerHTML = lista.map(p=>crearCardFavorito(p)).join("");
  }catch(e){ console.error(e); cont.innerHTML = `<p class="text-center text-danger">No se pudieron cargar tus favoritos.</p>`; }
}

/* ------------------ DETALLES ------------------ */
function verDetalleFetch(id){ localStorage.setItem("productoDetalle", id); window.location.href="detalle.html"; }

async function cargarDetalle(){
  const cont = document.getElementById("detalleProducto");
  if(!cont) return;
  const id = localStorage.getItem("productoDetalle");
  if(!id){ cont.innerHTML="<p>No hay producto seleccionado.</p>"; return; }
  try{
    const res = await fetch(`${API_URL}/api/productos/${id}`);
    const producto = await res.json();
    const imagenes = producto.adicionales || [];
    const carr = `
      <div id="carruselDetalle" class="carousel slide mb-4" data-bs-ride="carousel">
        <div class="carousel-inner">
          <div class="carousel-item active"><img src="${producto.imagen}" class="d-block w-100"></div>
          ${imagenes.map(img=>`<div class="carousel-item"><img src="${img}" class="d-block w-100"></div>`).join("")}
        </div>
        <button class="carousel-control-prev" type="button" data-bs-target="#carruselDetalle" data-bs-slide="prev">
          <span class="carousel-control-prev-icon"></span>
        </button>
        <button class="carousel-control-next" type="button" data-bs-target="#carruselDetalle" data-bs-slide="next">
          <span class="carousel-control-next-icon"></span>
        </button>
      </div>
    `;
    cont.innerHTML = `
      <h2 class="text-pink fw-bold">${producto.nombre}</h2>
      ${carr}
      <p>${producto.descripcion||""}</p>
      <h4 class="text-pink">$${producto.precio}</h4>
      <button class="btn btn-pink w-100 mb-2" onclick="agregarFavorito(${producto.id})">Agregar a favoritos</button>
      <a href="pago.html" class="btn btn-outline-pink w-100">Comprar ahora</a>
    `;
    cargarSimilaresDetalle(producto);
  }catch(e){ console.error(e); cont.innerHTML="<p>No se pudo cargar el producto.</p>"; }
}

/* ------------------ SIMILARES ------------------ */
async function cargarSimilaresDetalle(producto){
  const cont = document.getElementById("similares"); if(!cont) return;
  const todos = await fetchProductos();
  const sims = todos.filter(p => p.categoria===producto.categoria && p.id!==producto.id);
  if(!sims.length) { cont.innerHTML="<p class='text-muted'>No hay productos similares.</p>"; return; }
  cont.innerHTML = sims.map(crearCardProducto).join("");
}

/* ------------------ PAGO (simulación) ------------------ */
function guardarPago(){
  const usuario = obtenerUsuarioLocal();
  if(!usuario){ alert("Debes iniciar sesión"); return window.location.href="login.html"; }
  const nombre = document.getElementById("payNombre")?.value?.trim();
  const numero = document.getElementById("payNumero")?.value.replace(/\s+/g,"");
  const expiracion = document.getElementById("payExp")?.value?.trim();
  const cvv = document.getElementById("payCvv")?.value?.trim();
  const alertId = "alertPago";
  limpiarErrorElemento(alertId);
  if(!nombre||!numero||!expiracion||!cvv) return mostrarErrorElemento(alertId,"Completa todos los campos.");
  if(!/^\d{12,19}$/.test(numero)) return mostrarErrorElemento(alertId,"Número de tarjeta inválido.");
  if(!/^\d{3,4}$/.test(cvv)) return mostrarErrorElemento(alertId,"CVV inválido.");
  const ultimos4 = numero.slice(-4);
  // Guardamos localmente (o en BD si amplías backend)
  localStorage.setItem("pago", JSON.stringify({ usuario_id: usuario.id, nombre, ultimos4, expiracion }));
  alert("Método de pago guardado (simulado) 💳");
  window.location.href = "perfil.html";
}

/* ------------------ UI helpers ------------------ */
function togglePass(id){ const el = document.getElementById(id); if(!el) return; el.type = el.type==="password"?"text":"password"; }
const passInput = document.getElementById("regPass");
if(passInput) passInput.addEventListener("input", ()=>{ const p=passInput.value; marcarRegla("r-mayus", /[A-Z]/.test(p)); marcarRegla("r-minus", /[a-z]/.test(p)); marcarRegla("r-num", /\d/.test(p)); marcarRegla("r-simb", /[\W_]/.test(p)); marcarRegla("r-largo", p.length>=6); });
function marcarRegla(id, ok){ const el=document.getElementById(id); if(!el) return; el.classList.remove("ok","bad"); el.classList.add(ok?"ok":"bad"); }

/* ------------------ INICIALIZACIÓN ------------------ */
document.addEventListener("DOMContentLoaded", () => {
  // Ejecutar funciones según la página
  actualizarNavbarUsuario();
  renderProductos();
  
  if (location.pathname.includes("favoritos")) cargarFavoritos();
  if (location.pathname.includes("detalle")) cargarDetalle();
  if (location.pathname.includes("perfil")) cargarPerfil();
});

/* ------------------ Expose global (onclick inline) ------------------ */
window.registrarUsuario = registrarUsuario;
window.loginUsuario = loginUsuario;
window.cerrarSesion = cerrarSesion;
window.agregarFavorito = agregarFavorito;
window.eliminarFavorito = eliminarFavorito;
window.cargarFavoritos = cargarFavoritos;
window.verDetalleFetch = verDetalleFetch;
window.cargarDetalle = cargarDetalle;
window.guardarPago = guardarPago;
window.togglePass = togglePass;
window.cargarPerfil = cargarPerfil;