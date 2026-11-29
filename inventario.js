// Productos de ejemplo para iniciar el inventario.
const productosIniciales = [
  { id: 1, nombre: "Hamburguesa clásica", cantidad: 15, precio: 65 },
  { id: 2, nombre: "Hamburguesa con queso", cantidad: 12, precio: 75 },
  { id: 3, nombre: "Hamburguesa doble", cantidad: 8, precio: 95 },
  { id: 4, nombre: "Papas a la francesa", cantidad: 20, precio: 35 },
  { id: 5, nombre: "Refresco", cantidad: 25, precio: 25 }
];

let productos = JSON.parse(localStorage.getItem("burgerStockProductos")) || productosIniciales;
let idEnEdicion = null;

const formulario = document.getElementById("formulario-producto");
const campoNombre = document.getElementById("nombre");
const campoCantidad = document.getElementById("cantidad");
const campoPrecio = document.getElementById("precio");
const tabla = document.getElementById("tabla-productos");
const busqueda = document.getElementById("busqueda");
const tituloFormulario = document.getElementById("titulo-formulario");
const botonGuardar = document.getElementById("boton-guardar");
const botonCancelar = document.getElementById("boton-cancelar");
const mensajeVacio = document.getElementById("mensaje-vacio");
const totalProductos = document.getElementById("total-productos");

function guardarEnNavegador() {
  localStorage.setItem("burgerStockProductos", JSON.stringify(productos));
}

function mostrarProductos(filtro = "") {
  tabla.innerHTML = "";
  const encontrados = productos.filter(producto =>
    producto.nombre.toLowerCase().includes(filtro.toLowerCase())
  );

  encontrados.forEach(producto => {
    const fila = document.createElement("tr");
    fila.innerHTML = `
      <td>${producto.nombre}</td>
      <td>${producto.cantidad}</td>
      <td>$${Number(producto.precio).toFixed(2)}</td>
      <td>
        <button class="editar" onclick="editarProducto(${producto.id})">Editar</button>
        <button class="eliminar" onclick="eliminarProducto(${producto.id})">Eliminar</button>
      </td>`;
    tabla.appendChild(fila);
  });

  mensajeVacio.classList.toggle("oculto", encontrados.length > 0);
  totalProductos.textContent = `Productos registrados: ${productos.length}`;
}

formulario.addEventListener("submit", function(evento) {
  evento.preventDefault();
  const nombre = campoNombre.value.trim();
  const cantidad = Number(campoCantidad.value);
  const precio = Number(campoPrecio.value);

  if (!nombre || cantidad < 0 || precio <= 0) {
    alert("Revisa los datos. El precio debe ser mayor que cero.");
    return;
  }

  if (idEnEdicion === null) {
    productos.push({ id: Date.now(), nombre, cantidad, precio });
  } else {
    productos = productos.map(producto =>
      producto.id === idEnEdicion ? { ...producto, nombre, cantidad, precio } : producto
    );
  }

  guardarEnNavegador();
  limpiarFormulario();
  mostrarProductos(busqueda.value);
});

function editarProducto(id) {
  const producto = productos.find(item => item.id === id);
  if (!producto) return;
  campoNombre.value = producto.nombre;
  campoCantidad.value = producto.cantidad;
  campoPrecio.value = producto.precio;
  idEnEdicion = id;
  tituloFormulario.textContent = "Modificar producto";
  botonGuardar.textContent = "Actualizar producto";
  botonCancelar.classList.remove("oculto");
  campoNombre.focus();
}

function eliminarProducto(id) {
  const producto = productos.find(item => item.id === id);
  if (!producto) return;
  if (confirm(`¿Deseas eliminar "${producto.nombre}" del inventario?`)) {
    productos = productos.filter(item => item.id !== id);
    guardarEnNavegador();
    mostrarProductos(busqueda.value);
    if (idEnEdicion === id) limpiarFormulario();
  }
}

function limpiarFormulario() {
  formulario.reset();
  idEnEdicion = null;
  tituloFormulario.textContent = "Registrar producto";
  botonGuardar.textContent = "Guardar producto";
  botonCancelar.classList.add("oculto");
}

botonCancelar.addEventListener("click", limpiarFormulario);
busqueda.addEventListener("input", () => mostrarProductos(busqueda.value));
mostrarProductos();
