function GestionarRecup(piso, cama) {
    const paciente = pacientesRecuperacion.find(p => p.Recuperacion.Cama === cama);
    
    if (!paciente) {
        alert("No hay paciente en esta cama de recuperación");
        return;
    }

    const opcion = prompt(`PACIENTE: ${paciente.NombreDeLaPaciente}\n` +
                         `DÍAS DE RECUPERACIÓN: ${paciente.DiasHospitalizada}\n` +
                         `BEBÉ(S): ${paciente.Bebes.length}\n\n` +
                         "Seleccione:\n" +
                         "1. Alta médica\n" +
                         "2. Extender recuperación (+1 día)");

    switch(opcion) {
        case "1":
            // Liberar cama de recuperación
            const camaElement = document.getElementById(cama);
            if (camaElement) {
                camaElement.classList.remove("ocupada");
                //camaElement.textContent = `Cama ${cama.substring(4)}`;
            }
            camasRecupDisponibles.push(cama);
            // Liberar cunas de bebés
            paciente.Bebes.forEach(bebe => {
                if (bebe.CunaAsignada) {
                    const cunaElement = document.getElementById(bebe.CunaAsignada);
                    if (cunaElement) {
                        cunaElement.classList.remove("ocupada");
                        //cunaElement.textContent = `Cama ${bebe.CunaAsignada.substring(4)}`;
                    }
                    camasCunaDisponibles.push(bebe.CunaAsignada);
                }
            });
            // Eliminar de arrays
            pacientesRecuperacion = pacientesRecuperacion.filter(p => p.Id !== paciente.Id);
            pacientesCuneros = pacientesCuneros.filter(b => !b.Id.startsWith(paciente.Id));
            // Preparar para alta
            if (!pacienteRep) {
                pacienteRep = true;
                let divcaja = document.getElementById("Cajas");
                if (divcaja) {
                    divcaja.classList.add("Fcajas");
                }
            }
            break;
            
        case "2":
            paciente.DiasHospitalizada++;
            paciente.Total += 800;
            
            alert(`Recuperación extendida. Nuevo total: $${paciente.Total}`);
            break;
            
        default:
            alert("Opción no válida");
    }
    
    actualizarPacienteEnArreglos(paciente);
}