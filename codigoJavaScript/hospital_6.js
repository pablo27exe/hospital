function GestionarParto(cama) {
    const paciente = pisoParto.find(p => p.CamaAsignada === cama);
    
    if (!paciente) {
        alert("No hay paciente en esta cama de parto");
        return;
    }

    const opcion = prompt(`PACIENTE: ${paciente.NombreDeLaPaciente}\n` +
                        `TOTAL ACTUAL: $${paciente.Total}\n` +
                        `ESTADO: ${paciente.TipoDeParto || 'En trabajo de parto'}\n\n` +
                        "Seleccione:\n" +
                        "1. Registrar nacimiento\n" +
                        "2. Finalizar proceso");

    switch(opcion) {
        case "1":
            if (!paciente.TipoDeParto) {
                const tipoParto = prompt("TIPO DE PARTO:\n1. Natural (+$12,000)\n2. Cesárea (+$25,000)");
                
                if (tipoParto === "1") {
                    paciente.TipoDeParto = "Natural";
                    paciente.Total += 12000;
                    // Registrar atención por parto natural
        ;
                    alert(`Parto Natural registrado\nNuevo total: $${paciente.Total}`);
                } 
                else if (tipoParto === "2") {
                    paciente.TipoDeParto = "Cesárea";
                    paciente.Total += 25000;
                    // Registrar atención por cesárea
        ;
                    alert(`Parto por Cesárea registrado\nNuevo total: $${paciente.Total}`);
                } 
                else {
                    alert("Opción no válida");
                }
            } 
            else {
                alert("El tipo de parto ya fue registrado");
            }
            break;

        case "2":
            if (!paciente.TipoDeParto) {
                alert("Debe registrar el nacimiento primero");
                return;
            }
            finalizarProcesoParto(paciente, cama);
            break;

        default:
            alert("Opción no válida");
    }
    
    actualizarPacienteEnArreglos(paciente);
}

function finalizarProcesoParto(paciente, cama) {
    if (!paciente.TipoDeParto) {
        alert("Debe registrar el tipo de parto primero");
        return;
    }

    const camaElement = document.getElementById(cama);
    if (camaElement) {
        camaElement.classList.remove("ocupada", "parto");
    }
    
    camasPartoDisponibles.push(cama);
    
    const index = pisoParto.findIndex(p => p.Id === paciente.Id);
    if (index !== -1) pisoParto.splice(index, 1);
    
    let numBebes = parseInt(prompt("¿Cuántos bebés nacieron? (1 o 2)"));
    paciente.Bebes = Array.from({length: numBebes}, (_, i) => {
        const bebéNum = i + 1;
        let sexo = prompt(`Sexo del bebé ${bebéNum}:\no. Niño\na. Niña`)?.toLowerCase();
        sexo = sexo === 'o' || sexo === 'a' ? sexo : 'o';
        
        return {
            Id: `${paciente.Id}${bebéNum}${sexo}`,
            Sexo: sexo,
            Peso: sexo === 'o' ? 4500 : 3800,
            Talla: sexo === 'o' ? 45 : 40,
            CunaAsignada: ""
        };
    });

    // Asignar cunas
    paciente.Bebes = paciente.Bebes.map(bebe => {
        if (camasCunaDisponibles.length > 0) {
            const cunaAsignada = camasCunaDisponibles[0];
            bebe.CunaAsignada = cunaAsignada;
            
            const cunaElement = document.getElementById(cunaAsignada);
            if (cunaElement) {
                cunaElement.classList.add("ocupada");
            }
            
            pacientesCuneros.push(bebe);
            camasCunaDisponibles = camasCunaDisponibles.slice(1);
        } else {
            alert(`No hay cunas disponibles para el bebé ${bebe.Id}`);
        }
        return bebe;
    });

    // Asignar recuperación
    if (camasRecupDisponibles.length > 0) {
        const camaRecup = camasRecupDisponibles.shift();
        
        paciente.Recuperacion = {
            Piso: "piso6",
            Cama: camaRecup
        };
        
        const camaRecupElement = document.getElementById(camaRecup);
        if (camaRecupElement) {
            camaRecupElement.classList.add("ocupada");
        }
        
        pacientesRecuperacion.push(paciente);
        // Registrar atención por recuperación post-parto ($800 por día x 2 días)
    } else {
        alert("No hay camas de recuperación disponibles");
    }

    // Actualizar datos
    paciente.PisoAsignado = "piso6";
    paciente.DiasHospitalizada += 2;
    paciente.Total += 1600;
    
    const resumenBebes = paciente.Bebes.map(b => b.Id).join(', ');
    alert(`Proceso completado:\n- Bebé(s): ${resumenBebes}\n- Recuperación: ${paciente.Recuperacion.Cama}\n- Total: $${paciente.Total}`);
    
    actualizarPacienteEnArreglos(paciente);
}