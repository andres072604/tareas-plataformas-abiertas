
const url = "http://127.0.0.1:5000/api/v1/prendas";
const token = prompt("Ingrese el token de la API");

async function cargarPrendas() {

    try {
        // Consultar la API
        const respuesta = await fetch(url, {
            method: "GET",
            headers: {
                "Authorization": "Bearer " + token
            }
        });

        if (!respuesta.ok) {
            throw new Error("Error al consultar la API");
        }

        const prendas = await respuesta.json();
        const tabla = document.getElementById("tablaPrendas");

        tabla.innerHTML = "";

        // Agregar las prendas a la tabla
        prendas.forEach(function(prenda) {

            const fila = document.createElement("tr");

            const datos = [
                prenda._id,
                prenda.id_marca,
                prenda.nombre,
                prenda.precio,
                prenda.stock
            ];

            datos.forEach(function(dato) {
                const celda = document.createElement("td");
                celda.textContent = dato;
                fila.appendChild(celda);
            });

            tabla.appendChild(fila);
        });

        document.getElementById("mensaje").textContent =
            "Prendas cargadas correctamente";

    } catch (error) {
        console.log(error);

        document.getElementById("mensaje").textContent =
            "Error al cargar las prendas";
    }
}

cargarPrendas();
