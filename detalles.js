function cargar() {
    let producto = localStorage.getItem("producto")
    let productojson = JSON.parse(producto)
    let parrafo = document.createElement("div")
    parrafo.id = "boxproducto-detalle"
    parrafo.innerHTML = `
        <div class="detalle-contenedor">
            <div class="detalle-imagen">
                <img src="${productojson.imagen}" alt="${productojson.nombre}" width="300">
            </div>
            <div class="detalle-info">
                <h2 id="nombre" class="detalle-titulo">${productojson.nombre}</h2>
                <p id="detalle" class="detalle-descripcion">${productojson.descripcion}</p>
                <div class="detalle-datos">
                    <h3 id="precio" class="detalle-precio">$ ${productojson.precio}</h3>
                    <p id="stock" class="detalle-stock">Stock disponible: ${productojson.stock} unidades</p>
                </div>
                <button id="btndetalle" class="btncomprar" onclick="agregarCarrito()">Agregar al Carrito</button>
                <a href="index.html" class="btnvolver">← Volver a Productos</a>
            </div>
        </div>
    `
    document.getElementById("boxproductos").appendChild(parrafo);
}
cargar()