const productos = [
  {
    id: 1,
    nombre: "Stride",
    imagen: "IMG/IMG1V.jpg",
    descripcion: "Zapatilla clásica Vans Old Skool en lona. Diseño icónico con banda lateral. Cómoda para el día a día.",
    precio: 3500,
    stock: 15
  },
  {
    id: 2,
    nombre: "Vans Sk8-Hi",
    imagen: "IMG/IMG2V.jpg",
    descripcion: "Zapatilla alta Vans Sk8-Hi. Perfecto para skateboarding. Material duradero y soporte tobillo.",
    precio: 4200,
    stock: 12
  },
  {
    id: 3,
    nombre: "Vans UltraRangeExo",
    imagen: "IMG/IMG3V.webp",
    descripcion: "Zapatilla con tecnología UltraRange. Extra cómoda para todo el día. Ideal para viajes.",
    precio: 4800,
    stock: 8
  },
  {
    id: 4,
    nombre: "Vans Era",
    imagen: "IMG/IMG5V.jpg",
    descripcion: "Zapatilla vintage Vans Era. Clásica y versátil. Combina con cualquier atuendo.",
    precio: 3200,
    stock: 20
  },
  {
    id: 5,
    nombre: "Vans Authentic",
    imagen: "IMG/IMG6V.webp",
    descripcion: "La original Vans Authentic. Ligereza y comodidad garantizadas. Legendario desde 1966.",
    precio: 3000,
    stock: 25
  },
  {
    id: 6,
    nombre: "Vans Chukka Boot",
    imagen: "IMG/IMG7V.jpg",
    descripcion: "Bota Vans Chukka. Estilo robusto y duradero. Excelente agarre y protección.",
    precio: 4500,
    stock: 10
  },
  {
    id: 7,
    nombre: "Vans Comfycush Era",
    imagen: "IMG/IMG8V.jpg",
    descripcion: "Era con tecnología Comfycush. Máxima comodidad. Plantilla acolchada con memory foam.",
    precio: 4100,
    stock: 14
  },
  {
    id: 8,
    nombre: "Vans Slip-On",
    imagen: "IMG/IMG9V.jpg",
    descripcion: "Slip-On clásico Vans. Sin cordones para máxima practicidad. Calce perfecto.",
    precio: 3300,
    stock: 18
  },
  {
    id: 9,
    nombre: "Vans Mountain Edition",
    imagen: "IMG/IMG10V.jpg",
    descripcion: "Zapatilla Mountain Edition. Diseño robusto. Ideal para terrenos accidentados.",
    precio: 5000,
    stock: 6
  },
  {
    id: 10,
    nombre: "Vans Old Skool Pro",
    imagen: "IMG/IMG1V.jpg",
    descripcion: "Old Skool Pro para skateboarding profesional. Reforzada para máxima durabilidad.",
    precio: 4600,
    stock: 11
  }
];

function cargar() {
    for (let i = 0; i < productos.length; i = i + 1) {
        let parrafo = document.createElement("div")
        parrafo.className = "boxproducto"
        parrafo.innerHTML = `<h2 class="nombre">${productos[i].nombre}</h2>
                        <img src="${productos[i].imagen}" alt="${productos[i].nombre}" class="producto-imagen">
                        <p class="detalle">${productos[i].descripcion}</p>
                        <h3 class="precio">$ ${productos[i].precio}</h3>
                        <p class="stock">Stock: ${productos[i].stock}</p>
                        <button class="btndetalle" onclick="verproducto(${productos[i].id})">COMPRAR</button>`
        document.getElementById("boxproductos").appendChild(parrafo)
    }
}
cargar()

function verproducto(idproducto) {
    const buscarProducto = productos.find(producto => producto.id === parseInt(idproducto));
    let productojson = JSON.stringify(buscarProducto)
    localStorage.setItem("producto", productojson);
    window.location.href = "detalles.html"; 
}



























