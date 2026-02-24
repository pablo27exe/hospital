function GestionarPersonal() {
    if (!usuarioActual) {
        alert("Debe iniciar sesión primero");
        return;
    }

    const miembro = personalAutorizado[usuarioActual];
    
    // Calcular total recaudado
    const total = miembro.pacientesAtendidos.reduce((sum, paciente) => sum + paciente.cantidad, 0);
    
    // Formatear lista de IDs de pacientes
    const listaIds = miembro.pacientesAtendidos.length > 0 
        ? miembro.pacientesAtendidos.map(p => p.id).join(", ")
        : "Ningún paciente atendido aún";
    
    // Mostrar estadísticas
    alert(`--- ESTADÍSTICAS DE ${usuarioActual.toUpperCase()} ---\n\n` +
          `Rol: ${miembro.rol}\n` +
          `Pacientes atendidos: ${miembro.pacientesAtendidos.length}\n` +
          `IDs de pacientes: ${listaIds}\n` +
          `Total recaudado: $${total.toFixed(2)}`);
}

function verTodosPersonal() {
    if (!usuarioActual || personalAutorizado[usuarioActual].rol !== "Administrador") {
        alert("Solo el administrador puede ver esta información");
        return;
    }

    let reporte = "--- REPORTE DE TODO EL PERSONAL ---\n\n";
    
    for (const [nombre, datos] of Object.entries(personalAutorizado)) {
        const total = datos.pacientesAtendidos.reduce((sum, p) => sum + p.cantidad, 0);
        reporte += `${nombre} (${datos.rol}):\n` +
                   `- Pacientes atendidos: ${datos.pacientesAtendidos.length}\n` +
                   `- Total recaudado: $${total.toFixed(2)}\n\n`;
    }
    
    alert(reporte);
}