
document.addEventListener("DOMContentLoaded", function () {

    // FORMULARIO
    const formulario = document.getElementById("formReserva");

    // INPUTS
    const nombreApellido =
        document.getElementById("nombreApellido");

    const dni =
        document.getElementById("dni");

    const genero =
        document.getElementById("genero");

    const tipoAuto =
        document.getElementById("tipoAuto");

    const ocupantes =
        document.getElementById("ocupantes");

    const mensajeError =
        document.getElementById("mensajeError");

    // EVENTO SUBMIT

    formulario.addEventListener("submit", function (e) {

        e.preventDefault();

        // LIMPIAR ERRORES

        mensajeError.textContent = "";

        let maximo = 0;

        // VALIDACION SEGUN TIPO DE AUTO

        if (tipoAuto.value === "economico") {

            maximo = 4;

        }

        else if (tipoAuto.value === "sedan") {

            maximo = 5;

        }

        else if (tipoAuto.value === "suv") {

            maximo = 6;

        }

        // SI NO ELIGIO CATEGORIA

        if (maximo === 0) {

            mensajeError.textContent =
                "Seleccioná una categoría de vehículo.";

            return;

        }

        // VALIDACION OCUPANTES

        if (parseInt(ocupantes.value) > maximo) {

            mensajeError.textContent =
                "La categoría seleccionada permite máximo " +
                maximo +
                " ocupantes.";

            return;

        }

        // CREAR OBJETO RESERVA

        const reserva = {

            nombre: nombreApellido.value,

            dni: dni.value,

            genero: genero.value,

            auto: tipoAuto.value,

            ocupantes: ocupantes.value

        };

        // OBTENER RESERVAS GUARDADAS

        let reservas =
            JSON.parse(localStorage.getItem("reservas")) || [];

        // AGREGAR NUEVA RESERVA

        reservas.push(reserva);

        // GUARDAR EN LOCALSTORAGE

        localStorage.setItem(
            "reservas",
            JSON.stringify(reservas)
        );

        // MOSTRAR EN CONSOLA

        console.log(reservas);

        // ALERTA EXITOSA

        Swal.fire({

            icon: "success",

            title: "Reserva enviada",

            text: "Tu formulario fue enviado correctamente.",

            confirmButtonColor: "#198754",

            confirmButtonText: "Aceptar"

        });

        // LIMPIAR FORMULARIO

        formulario.reset();

    });

});



function revelarElementos() {

    const reveals =
        document.querySelectorAll(".reveal");

    for (let i = 0; i < reveals.length; i++) {

        const alturaVentana = window.innerHeight;

        const distanciaTop =
            reveals[i].getBoundingClientRect().top;

        const puntoVisible = 100;

        if (distanciaTop < alturaVentana - puntoVisible) {

            reveals[i].classList.add("active");

        }

    }

}

// EVENTO SCROLL

window.addEventListener("scroll", revelarElementos);

// EJECUTAR AL CARGAR

revelarElementos();

