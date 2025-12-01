let carrito = [];
let total = 0;

function agregarCarrito(nombre, precio) {
    carrito.push({ nombre, precio });
    total += precio;

    actualizarCarrito();
}

function actualizarCarrito() {
    document.getElementById("contador-carrito").textContent = carrito.length;

    const lista = document.getElementById("lista-carrito");
    lista.innerHTML = "";

    carrito.forEach(item => {
        const li = document.createElement("li");
        li.textContent = `${item.nombre} - $${item.precio}`;
        lista.appendChild(li);
    });

    document.getElementById("total").textContent = total;
}

function vaciarCarrito() {
    carrito = [];
    total = 0;
    actualizarCarrito();
}

function toggleCarrito() {
    const carritoDiv = document.getElementById("carrito");
    carritoDiv.style.display = carritoDiv.style.display === "block" ? "none" : "block";
}

/* ------------------------------
   SISTEMA DE FILTRADO
--------------------------------*/
function filtrarCategoria(categoria) {
    const productos = document.querySelectorAll(".producto");

    productos.forEach(prod => {
        const cat = prod.getAttribute("data-categoria");

        if (categoria === "todos" || categoria === cat) {
            prod.style.display = "block";
        } else {
            prod.style.display = "none";
        }
    });
}


   //BUSCADOR DE PRODUCTOS//

function buscarProducto() {
    const texto = document.getElementById("input-busqueda").value.toLowerCase();
    const productos = document.querySelectorAll(".producto");

    productos.forEach(prod => {
        const nombre = prod.querySelector("h3").textContent.toLowerCase();

        if (nombre.includes(texto)) {
            prod.style.display = "block";
        } else {
            prod.style.display = "none";
        }
    });
}
