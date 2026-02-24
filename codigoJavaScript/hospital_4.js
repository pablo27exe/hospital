function Caja() {
    // Validar condiciones iniciales
    if (!pacienteRep || pacientes.length === 0) {
        alert("Error: La paciente debe pasar por Recepción antes de pagar.");
        return;
    }

    const pacienteActual = pacientes[pacientes.length-1];
    let totalAPagar = pacienteActual.Total;
    let cantidadPagada = 0;
    let pago = 0;

    alert(`El total a pagar por la consulta es de $${totalAPagar}`);
    
    // Proceso de pago
    while (cantidadPagada < totalAPagar) {
        pago = parseFloat(prompt(`Ingrese el pago (Faltan $${(totalAPagar - cantidadPagada)}):`));
        
        if (pago <= 0 || isNaN(pago)) {
            alert("Por favor ingrese una cantidad válida");
            continue;
        }
        
        cantidadPagada += pago;

        if (cantidadPagada >= totalAPagar) {
            // Manejo de cambio
            let cambio = cantidadPagada - totalAPagar;
            
            if (cambio > 0) {
                alert(`Pago completado. Cambio: $${cambio.toFixed(2)}`);
            } else {
                alert("Pago completado exacto. Gracias");
            }
            
            // Registrar la atención del personal
            registrarAtencionPaciente(pacienteActual.Id, totalAPagar);
            
            // Mostrar resumen del paciente
            const index = pacientes.indexOf(pacienteActual);
            if (index !== -1) {
                mostrarPaciente(index);
            } else {
                alert("Error al mostrar información del paciente");
            }
            
            // Desactivar visualización de caja
            let divcaja = document.getElementById("Cajas");
            if(divcaja) {
                divcaja.classList.remove("Fcajas");
            }
            
            // Reiniciar estado
            pacienteRep = false;
            break;
        }
    }
}