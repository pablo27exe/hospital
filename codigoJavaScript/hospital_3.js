function RecepcionConsulta()
{
    //verificar si hay pacientes regitrados
    if (pacientes.length === 0) {
        alert("No hay pacientes registrados");
        return;
    }

    //Se selecciona al último paciente
    pacienteSeleccionado = pacientes[pacientes.length - 1];
    if (index < 0 || index >= pacientes.length){
        alert("Índice inválido. No hay pacientes en esa posición.");
        return;
    }

    var empleado = prompt("Seleccione una opción: \n1. Médico\n2. Enfermero").trim().toUpperCase();
    switch (empleado) {
        //Muestra los datos del paciente usando la función existente
        case "MEDICO":
            mostrarPaciente(index);
            break;

        case "ENFERMERO":
            let situacion = prompt("--TRANSFERIR A--\n1.Casa\n2.Piso\n3.Sala de parto");
            /*
            Este while verifica si lo que escribió el usuario no está entre las opciones válidas:
            ["1", "2", "3"] es un arreglo con las opciones válidas.
            .includes(situacion) verifica si lo que escribió el usuario está dentro de ese arreglo.
            Se le aplica el operador de negación (!)
             */
            while (!["1", "2", "3"].includes(situacion)) {
                alert("Ingrese una opción válida.");
                situacion = prompt("--TRANSFERIR A--\n1.Casa\n2.Piso\n3.Sala de parto");
            }

            //Transferencia a pisos (opcion 2)
            if (situacion === "2") {
                //Divide el flujo según la edad del paciente
                //Transferencia a piso 2
                if (pacienteSeleccionado.Edad < 18) {
                    alert("---TRANSFIRIENDO A PISO 2--> EDAD: " + pacienteSeleccionado.Edad);
                    mostrarPaciente(index);
                    indexMenor++;
                    if (indexMenor < 3) {  
                        pacientesMenor.push(pacienteSeleccionado);
                        //asignar cama
                        let numeroCama = 20 + pacientesMenor.length;
                        let camaDisponible = "Cama" + numeroCama;
                        let camaE = document.getElementById(camaDisponible);
                        if(camaE){
                            camaE.classList.add("ocupada");
                        }
                        pacienteSeleccionado.CamaAsignada =(camaDisponible);
                        pacienteSeleccionado.PisoAsignado = "piso2";
                        alert("Paciente asignada a: " +(camaDisponible));
                        let consulta = document.getElementById("Consulta");
                        if (consulta) {
                            consulta.classList.remove("ocupada");
                        }
                    } 
                    else {
                        alert("Lo sentimos, no hay habitaciones disponibles en esta área.");
                        let consulta = document.getElementById("Consulta");
                        if (consulta) {
                            consulta.classList.remove("ocupada");
                        }
                    }
                } 
                //Transferencia a piso 3
                else {
                    alert("---TRANSFIRIENDO A PISO 3--> EDAD: " + pacienteSeleccionado.Edad);
                    mostrarPaciente(index);
                    indexMayor++;
                    //alert("Index Mayor: " + indexMayor);
                    if (indexMayor < 3) {  
                        pacientesMayor.push(pacienteSeleccionado);
                        //asignar cama
                        let numeroCama = 30 + pacientesMayor.length;
                        let camaDisponible = "Cama" + numeroCama;
                        let camaE = document.getElementById(camaDisponible);
                        if(camaE){
                            camaE.classList.add("ocupada");
                        }
                        pacienteSeleccionado.CamaAsignada =(camaDisponible);
                        pacienteSeleccionado.PisoAsignado = "piso3";
                        alert("Paciente asignada a: " +(camaDisponible));
                        let consulta = document.getElementById("Consulta");
                        if (consulta) {
                            consulta.classList.remove("ocupada");
                        }
                    } else {
                        alert("Lo sentimos, no hay habitaciones disponibles en esta área.");
                        let consulta = document.getElementById("Consulta");
                        if (consulta) {
                            consulta.classList.remove("ocupada");
                        }
                    }
                }
            } 
            ////Transferencia a sala de parto (Opción 3)
            else if (situacion === "3") 
                {
                    //Este bloque se encarga de remover a un paciente de una lista según su edad.
                    if (pacienteSeleccionado.Edad < 18) {
                        /*Se busca el índice del paciente dentro del arreglo pacientesMenor usando su Id. findIndex devuelve el índice del primer elemento que cumple la condición. Si no lo encuentra, devuelve -1.*/
                        const index = pacientesMenor.findIndex(p => p.Id === pacienteSeleccionado.Id);
                        if (index !== -1) {
                            /* Lo elimina del arreglo con SPLICE(index, 1), que elimina 1 elemento en la posición index. Ajusta una variable indexMenor restándole 1, pero nunca permitiendo que baje de -1.Math.max(indexMenor - 1, -1) asegura eso.*/
                            pacientesMenor.splice(index, 1);
                            indexMenor = Math.max(indexMenor - 1, -1);
                        }
                    } 
                    //El caso contrario realiza lo mismo pero para las pacientes mayores de edad
                    else {const index = pacientesMayor.findIndex(p => p.Id === pacienteSeleccionado.Id);
                        if (index !== -1) {
                            pacientesMayor.splice(index, 1);
                            indexMayor = Math.max(indexMayor - 1, -1);
                        }
                    }
                    //Se le asgina una cama de parto
                    const camaPartoAsignada = camasPartoDisponibles.shift();
                    pacienteSeleccionado.CamaAsignada = camaPartoAsignada;
                    pacienteSeleccionado.PisoAsignado = "piso4";
                    // Actualizar UI cama de parto
                    const camaPartoElement = document.getElementById(camaPartoAsignada);
                    if (camaPartoElement) {
                        camaPartoElement.classList.add("ocupada");
                        camaPartoElement.classList.add("parto");
                    }
                    alert(`Paciente trasladada a ${camaPartoAsignada} para parto`);
                    //Limpiar consulta y registrar la paciente en area de parto.
                    let consulta = document.getElementById("Consulta");
                    consulta.classList.remove("ocupada");
                    pisoParto.push(pacienteSeleccionado);
                } 

                else if (situacion === "1") {
                    //Se habilita la posibilidad de pagar en caja, el aparatado de UI se actualiza
                    pacienteRep = true;
                    alert("Pase a pagar $250.00 de la consulta a cajas");

                    let consulta = document.getElementById("Consulta");
                    if (consulta) {
                        consulta.classList.remove("ocupada");
                    }

                    let divcaja = document.getElementById("Cajas");
                    if (divcaja) {
                        divcaja.classList.add("Fcajas");
                    }
                }
                break;
        default:
            alert("Ingrese una opción válida...");
            break;
    }
}