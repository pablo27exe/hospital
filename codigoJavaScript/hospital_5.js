/*
 Muestra la información detallada de un paciente en formato de ficha médica.
*/
function mostrarPacientes(paciente, tipoPaciente = ""){
    // Validación básica de entrada
    if(!paciente){
        alert("Paciente no encotrado");
        return;
    }
    
    // Sección de Datos personales básicos
    alert(`---1. Ficha Datos de la Paciente---:
        ID:${paciente.Id}
        Nombre: ${paciente.NombreDeLaPaciente}
        Fecha de Nacimiento: ${paciente.FechaDeNacimiento}
        Edad: ${paciente.Edad} años

    ---2. Ficha Datos de la Paciente---:
        Calle y Número: ${paciente.Direccion}
        Teléfono: ${paciente.Telefono}

    ---3. Ficha de Hospitalización de la Paciente---:
        Fecha de ingreso: ${paciente.FechadeIngreso}
        Tipo de parto: ${paciente.TipoDeParto}
        Días hospitalizado: ${paciente.DiasHospitalizada}
        Fecha de alta: ${paciente.FechaDePago}
        Total a pagar: $${paciente.Total}
    `)
    // NOTA: El parámetro tipoPaciente no se está utilizando actualmente
}

/*
 -Libera una cama ocupada y actualiza los registros del paciente
 */
function liberarCama(paciente){
    // Obtener elemento DOM de la cama
    const camaElement = document.getElementById(paciente.CamaAsignada);
    if(camaElement) {
        // Remover clase CSS que marca como ocupada
        camaElement.classList.remove("ocupada");
        // Limpiar referencia a la cama en el paciente
        paciente.CamaAsignada = null;
        // Actualizar en el arreglo correspondiente (menores/mayores)
        if(paciente.Edad < 18) {
            const index = pacientesMenor.findIndex(p => p.Id === paciente.Id);
            if(index !== -1) pacientesMenor[index] = paciente;
        } else {
            // Actualizar en el arreglo general de pacientes
            const index = pacientesMayor.findIndex(p => p.Id === paciente.Id);
            if(index !== -1) pacientesMayor[index] = paciente;
        }
        
        // Actualizar en el arreglo general de pacientes
        const indexGeneral = pacientes.findIndex(p => p.Id === paciente.Id);
        if(indexGeneral !== -1) pacientes[indexGeneral] = paciente;
    }
}

/*
 Maneja las operaciones principales sobre un paciente hospitalizado
 */
function GestionarPaciente(piso, cama) {
    // Validación inicial
    if(!pacienteSeleccionado) {
        alert("No hay paciente seleccionado");
        return;
    }
    // Determinar tipo de paciente (menor/mayor)
    let tipoPaciente;
    if(pacienteSeleccionado.Edad < 18){
        tipoPaciente = "Paciente Menor (Piso 2)";
    }
    else{
        tipoPaciente = "Paciente Mayor (Piso 3)" ;
    }
    // Mostrar información del paciente
    mostrarPacientes(pacienteSeleccionado, tipoPaciente);

    let opcion = prompt("-1: Casa\n0: Parto\n1: Añadir día de hospitalización");
    switch (opcion){
        case "-1":// Opción de alta
            if(pacienteSeleccionado.DiasHospitalizada > 0) {
                // Calcular total considerando días de hospitalización
                pacienteSeleccionado.Total = 250 + (800 * pacienteSeleccionado.DiasHospitalizada);
            } else {
                // Solo costo base de consulta
                pacienteSeleccionado.Total = 250;
            }
            liberarCama(pacienteSeleccionado);
            pacienteRep = true;
            // Mostrar caja para pago
            let divcaja = document.getElementById("Cajas");
            if(divcaja) divcaja.classList.add("Fcajas");

            alert("Pase a pagar $" + pacienteSeleccionado.Total + " de la consulta a cajas");      
            break;

        case "0": // Traslado a área de partos
            if (piso === "piso4") {alert("La paciente ya está en área de partos");
                break;
            }
            if (piso !== "piso4") {// Verificar disponibilidad en piso 4
                if (camasPartoDisponibles.length === 0) {
                    alert("No hay camas de parto disponibles en este momento");
                    break;
                }// Liberar cama actual
                liberarCama(pacienteSeleccionado);
                // Remover de su piso actual (menor/mayor)
                if (pacienteSeleccionado.Edad < 18) {
                    const index = pacientesMenor.findIndex(p => p.Id === pacienteSeleccionado.Id);
                    if (index !== -1) {pacientesMenor.splice(index, 1);
                        indexMenor = Math.max(indexMenor - 1, -1);
                    }
                } else {const index = pacientesMayor.findIndex(p => p.Id === pacienteSeleccionado.Id);
                    if (index !== -1) {
                        pacientesMayor.splice(index, 1);
                        indexMayor = Math.max(indexMayor - 1, -1);
                    }
                }
                // Asignar nueva cama de parto
                const camaPartoAsignada = camasPartoDisponibles.shift();
                pacienteSeleccionado.CamaAsignada = camaPartoAsignada;
                pacienteSeleccionado.PisoAsignado = "piso4";
                // Actualizar interfaz cama de parto
                const camaPartoElement = document.getElementById(camaPartoAsignada);
                if (camaPartoElement) {
                    camaPartoElement.classList.add("ocupada");
                    camaPartoElement.classList.add("parto");
                }
                alert(`Paciente trasladada a ${camaPartoAsignada} para parto`);
                pisoParto.push(pacienteSeleccionado);
            }
            break;

        case "1":// Extender estadía hospitalaria
            pacienteSeleccionado.DiasHospitalizada++;
            pacienteSeleccionado.Total += 800;
            mostrarPacientes(pacienteSeleccionado, tipoPaciente);
            break;
        default:
                alert("Opción no válida");
    }
}
/*
 -Actualiza los datos del paciente en todos los arreglos del sistema
 -@param {Object} paciente - Objeto paciente a actualizar
 */
function actualizarPacienteEnArreglos(paciente) {
    // Actualizar en el arreglo correspondiente (menor/mayor)
    if(paciente.Edad < 18) {
        const index = pacientesMenor.findIndex(p => p.Id === paciente.Id);
        if(index !== -1) pacientesMenor[index] = paciente;
    } else {
        const index = pacientesMayor.findIndex(p => p.Id === paciente.Id);
        if(index !== -1) pacientesMayor[index] = paciente;
    }
    
    // Actualizar en el arreglo general de pacientes
    const indexGeneral = pacientes.findIndex(p => p.Id === paciente.Id);
    if(indexGeneral !== -1) pacientes[indexGeneral] = paciente;
}