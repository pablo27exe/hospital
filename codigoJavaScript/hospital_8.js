function GestionarCuna(piso, cama) {
    const bebe = pacientesCuneros.find(b => b.CunaAsignada === cama);
    
    if (!bebe) {
        alert("No hay bebé en esta cuna");
        return;
    }

    const paciente = pacientes.find(p => bebe.Id.startsWith(p.Id));
    
    const opcion = prompt(`BEBÉ: ${bebe.Id}\n` +
                         `SEXO: ${bebe.Sexo === 'o' ? 'Niño' : 'Niña'}\n` +
                         `PESO: ${bebe.Peso/1000}kg\n` +
                         `TALLA: ${bebe.Talla}cm\n\n` +
                         "Seleccione:\n" +
                         "1. Ver detalles\n" +
                         "2. Alta de cuna");

    switch(opcion) {
        case "1":
            alert(`Detalles del bebé:\n` +
                  `ID: ${bebe.Id}\n` +
                  `Madre: ${paciente?.NombreDeLaPaciente || 'No registrada'}\n` +
                  `Sexo: ${bebe.Sexo === 'o' ? 'Niño' : 'Niña'}\n` +
                  `Peso: ${bebe.Peso/1000}kg\n` +
                  `Talla: ${bebe.Talla}cm`);
            break;
            
        case "2":
            // Liberar cuna
            const cunaElement = document.getElementById(cama);
            if (cunaElement) {
                cunaElement.classList.remove("ocupada");
                //cunaElement.textContent = `Cama ${cama.substring(4)}`;
            }
            camasCunaDisponibles.push(cama);
            
            // Eliminar de array
            pacientesCuneros = pacientesCuneros.filter(b => b.Id !== bebe.Id);
            
            alert("Bebé dado de alta de la cuna");
            break;
            
        default:
            alert("Opción no válida");
    }
}