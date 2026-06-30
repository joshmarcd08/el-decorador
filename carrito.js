let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

actualizarContador();

function agregarCarrito(nombre, precio){

    carrito.push({
        nombre: nombre,
        precio: precio
    });

    localStorage.setItem(
        "carrito",
        JSON.stringify(carrito)
    );

    actualizarContador();

    alert(nombre + " agregado al carrito");
}

function actualizarContador(){

    let contador =
    document.getElementById("contador");

    if(contador){

        contador.textContent =
        carrito.length;
    }
}

function mostrarCarrito(){

    let lista =
    document.getElementById("listaCarrito");

    let total =
    document.getElementById("total");

    if(!lista) return;

    lista.innerHTML = "";

    let suma = 0;

    carrito.forEach((producto,index)=>{

        suma += producto.precio;

        lista.innerHTML += `
        <tr>

            <td>${producto.nombre}</td>

            <td>$${producto.precio}</td>

            <td>

                <button
                onclick="eliminarProducto(${index})">

                    Eliminar

                </button>

            </td>

        </tr>
        `;
    });

    total.textContent = suma;
}

function eliminarProducto(index){

    carrito.splice(index,1);

    localStorage.setItem(
        "carrito",
        JSON.stringify(carrito)
    );

    actualizarContador();

    mostrarCarrito();
}

function vaciarCarrito(){

    if(confirm("¿Vaciar carrito completo?")){

        carrito = [];

        localStorage.removeItem("carrito");

        actualizarContador();

        mostrarCarrito();
    }
}

function filtrarProductos(){

    let filtro =
    document.getElementById("buscar")
    .value
    .toLowerCase();

    let productos =
    document.querySelectorAll(".producto");

    productos.forEach(producto=>{

        let texto =
        producto.innerText.toLowerCase();

        if(texto.includes(filtro)){

            producto.style.display="block";

        }else{

            producto.style.display="none";
        }
    });
}

mostrarCarrito();