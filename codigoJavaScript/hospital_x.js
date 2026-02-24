var pacientes = [];

var id_inicial = 1500;
var contador_id = 1;
var edad = 0;
let total = 0;

function mostrarPaciente(index){
    if(index<0 || index>=pacientes.length){
    alert
    }
}

function AtenderRecepcion()
{
    alert("--RESGISTRO DE LA PACIENTE--");
    paciente = {
        fechaDeIngreso : new Date(),
        id : id_inicial + contador_id,
        nombreDeLaPaciente :  prompt("Ingrese el nombre de la paciente"),
        fechaDeNacimiento: prompt("Ingrese fecha de nacimiento del paciente (AAAA-MM-DD) "),
        direccion : prompt("Ingrese la dirección de la paciente"),
        telefono : prompt("Ingrese el telefono de la paciente"),
        personaACargo : prompt("Ingrese el nombre del encargado de la paciente"),
        telefonoACargo: prompt("Ingrese el telefono de la persona a cargo de la paciente"),
        tipoParto: prompt("Ingrese le tipo de parto (Pendiente/Natural/Cesárea): "),
        diasHospitalizada: 0,
    };
    
    //edad
    let partes = paciente.fechaDeNacimiento.split("-");
        let anioNac = parseInt(partes[0],10);
        let mesNac = parseInt(partes[1],10);
        let diaNac = parseInt(partes[2],10);
        //Se asigna cada parte como una fecha
        let fechaNacimiento = new Date(anioNac, mesNac-1, diaNac);
        //año acutual
        anioctual = paciente.fechaDeIngreso.getFullYear();
        //calcular edad (solo años)
        edad = anioctual-anioNac;

    //agregar al arreglo
    pacientes.push(paciente);
    contador_id
    alert("La paciente pasa a consulta externa para su valoración");
    let consulta = document.getElementById("Consulta");
    consulta.classList.add("ocupada");
}

let pacienteRep = false;

function RecepcionConsulta()
{
    //verificar si hay pacientes regitrados
    if (pacientes.length === 0) {
        alert("No hay pacientes registrados");
        return;
    }
    
    var empleado = prompt("Seleccione una opción: \n1. Médico\n2. Enfermero").toUpperCase();
    switch(empleado)
    {
        case "MEDICO":
            alert(`--DATOS DE  LA PACIENTE--\n ${paciente.fechaDeIngreso} \nFecha: ${paciente.id} \nNombre: ${paciente.nombreDeLaPaciente} \nFecha de nacimiento: ${paciente.fechaDeNacimiento} \nEdad: ${edad}\nDirección: ${paciente.direccion} \nNumero de la paciente:${paciente.telefono} \nPersona a cargo: ${paciente.personaACargo} \nNumero de la persona a cargo:${paciente.telefonoACargo} \nDías hospitalizada: ${paciente.diasHospitalizada}`);
            break;
        case "ENFERMERO":
            let situacion = prompt("--TRANSFERIR A--\n1.Casa\n2.Piso\n3.Sala de parto");
            while((situacion<"1") && (situacion>"3")){
                alert("Ingrese una opción valida");
                total = 250;
            }
                if(situacion==="2"){
                    if (edad<18){alert ("Piso 2: Embarazo adolescente.")}
                    else{alert ("Piso 3: Embarazo adulto.")}
                }
                    else if (situacion==="3")
                        {alert ("Piso 4: sala de partos")}
                        else if (situacion ==="1"){
                        pacienteRep = true;
                        alert("Pase a pagar $250.00 de la consulta a cajas");
                        let consulta = document.getElementById("Consulta");
                        consulta.classList.remove("ocupada");
                        
                        let divcaja = document.getElementById("Cajas");
                        divcaja.classList.add("Fcajas");
                        }
                else{
                    alert("Ingrese una opción valida");
                    
                }
        break;
        default:
            alert("Ingrese una opción válida...");
            break;
    }
}


function Caja()
{
    if (!pacienteRep || pacientes.length === 0){
        alert("Error: La paciente debe pasar por Recepción antes de pagar.");
        return;
    }
    let consulta = 250;
    let cantidadPagada = 0;
    let pago = 0;

    alert(`El total a pagar por la consulta es de $${consulta}`);
    
    while (cantidadPagada < consulta)
    {
        pago = parseFloat(prompt(`Ingrese la cantidad a pagar (Faltan $${(consulta - cantidadPagada)}):`));
        if (pago<0 || isNaN(pago)){
            alert("Por favor ingrese una cantidad válida");
            continue;
        }
        cantidadPagada += pago;

        if (cantidadPagada >= consulta){
            let cambio = cantidadPagada - consulta;
            
            if (cambio > 0){
                alert(`Pago completado. Reciba su cambio de $${cambio}`)
            }
            else{
                alert("Pago completado exacto. Gracias por su visita");
            }

            let fecha = new Date();
            let fechaEgreso = fecha.toLocaleDateString('es-ES');
            let horaEgreso = fecha.toLocaleTimeString('es-ES');
            let divcaja = document.getElementById("Cajas");
            let empleadoAtendio = document.getElementById("idNombre").innerText;

            alert(`--DATOS DE LA PACIENTE--
                Fecha de ingreso: ${paciente.fechaDeIngreso}
                ID: ${paciente.id}
                Nombre: ${paciente.nombreDeLaPaciente}
                Fecha de nacimiento: ${paciente.fechaDeNacimiento}
                Edad: ${edad}
                Dirección: ${paciente.direccion}
                Teléfono: ${paciente.telefono}
                Persona a cargo: ${paciente.personaACargo}
                Teléfono persona a cargo: ${paciente.telefonoACargo}
                Días hospitalizada: ${paciente.diasHospitalizada}  
                --INFORMACIÓN DEL PAGO--
                Total pagado: $${cantidadPagada}
                Fecha de egreso: ${fechaEgreso}
                Hora de egreso: ${horaEgreso}
                Atendido por: ${empleadoAtendio}`);

            
            divcaja.classList.remove("Fcajas");
            pacienteRep = false;
        }
    }
}
