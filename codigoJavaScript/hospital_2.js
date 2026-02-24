/*ESTA FUNCIÓN TIENE COMO FIN EL MANEJAR EL REGISTRO INICIAL DE PACIENTE*/
function AtenderRecepcion()
{
    alert("--REGISTRO DE LA PACIENTE--");
    //SOLICITUD DE DATOS.
    let nombrePaciente = prompt("Ingrese el nombre de la paciente:");
    let fechaNacimientoStr = prompt("Ingrese fecha de nacimiento del paciente (AAAA-MM-DD):");
    let direccion = prompt("Ingrese la dirección de la paciente:");
    let telefono = prompt("Ingrese el teléfono de la paciente:");

    //SE CONSIDERA EL TIPO DE PARTO
    let tipoParto = "";
    let costoParto = 0;
    let opcionParto = prompt("Ingrese el tipo de parto (1. Pendiente/2. Natural/3. Cesárea):");

    //Se puede tomar en cuenta el llenar esta parte desde esta sección en caso de que se elija uno de los dos tipos de parto, se le estará sumando a su total el precio del parto. Sin embargo se puede dejar pendiente para que posteriormente se elija. 
    switch(opcionParto){
        case "1":
            tipoParto = "";
            costoParto = 0;
            break;
        case "2":
            tipoParto = "Natural";
            costoParto = 12000;
            break
        case "3":
            tipoParto = "Cesárea";
            costoParto = 25000;
            break
        default:
            tipoParto = "";
            costoParto = 0;
            alert("Opción no válida, se registra como Pendiente");
            break
    }

    //calculo de edad
    let anioNacimiento = parseInt(fechaNacimientoStr.split("-")[0], 10);
    let anioActual = new Date().getFullYear();
    let edad = anioActual - anioNacimiento;

    //obtener el personal médico
    let personal = document.getElementById("idNombre");
    let personalNombre = personal ? personal.innerText : "No especificado";

    // Crear el objeto paciente
    let paciente = {
        FechadeIngreso: new Date().toLocaleDateString(),
        Id: numPaciente + contador_id,
        NombreDeLaPaciente: nombrePaciente,
        FechaDeNacimiento: fechaNacimientoStr,
        Edad: edad,
        Direccion: direccion,
        Telefono: telefono,
        TipoDeParto: tipoParto,
        DiasHospitalizada: 0,
        FechaDePago: null,
        Total: 250 + costoParto,
        Personal: personalNombre,
    };

    //agregar al arreglo
    pacientes.push(paciente);
    contador_id++;
    index = pacientes.length-1;
    alert("La paciente pasa a consulta externa para su valoración");

    // Marcar consulta como ocupada
    let consulta = document.getElementById("Consulta");
    consulta.classList.add("ocupada");
}

function mostrarPaciente(index){
    if(index<0 || index>=pacientes.length){
    alert("índice invalido. No hay pacientes en esa posición");
    return;
    }

    

    let pacienteSeleccionado = pacientes[index];
    
    alert(`---1. Ficha Datos de la Paciente---:
        ID:${pacienteSeleccionado.Id}
        Nombre: ${pacienteSeleccionado.NombreDeLaPaciente}
        Fecha de Nacimiento: ${pacienteSeleccionado.FechaDeNacimiento}
        Edad: ${pacienteSeleccionado.Edad} años
    ---2. Ficha Datos de la Paciente---:
        Calle y Número: ${pacienteSeleccionado.Direccion}
        Teléfono: ${pacienteSeleccionado.Telefono}
    ---3. Ficha de Hospitalización de la Paciente---:
        Fecha de ingreso: ${pacienteSeleccionado.FechadeIngreso}
        Tipo de parto: ${pacienteSeleccionado.TipoDeParto}
        Días hospitalizado: ${pacienteSeleccionado.DiasHospitalizada}
        Fecha de alta: ${pacienteSeleccionado.FechaDePago}
        Total a pagar: $${pacienteSeleccionado.Total}

        Atendió: ${pacienteSeleccionado.Personal}
    `)
}

function registrarAtencionPaciente(idPaciente, cantidad) {
    if (usuarioActual && personalAutorizado[usuarioActual]) {
        personalAutorizado[usuarioActual].pacientesAtendidos.push({
            id: idPaciente,
            cantidad: cantidad,
            fecha: new Date().toLocaleString()
        });
    }
}
/*50 41 42 4C 4F 20 4D 55 4E 47 55 49 41 20 49 44 32 32 30 31 38*/