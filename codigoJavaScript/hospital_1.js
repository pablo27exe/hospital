function iniciarSesion() {
    let login = document.getElementById("idLogin").value;
    let contrasegna = document.getElementById("idContrasegna").value;

    if (login in personalAutorizado && personalAutorizado[login].contrasegna === contrasegna) {
        usuarioActual = login;
        alert("Bienvenido " + login);

        var fechaActual = null;
        autorizado=1;
        fechaActual = new Date();
        hoy_fecha = fechaActual.toLocaleDateString('es-ES');
        hoy_hora = fechaActual.toLocaleTimeString('es-ES');
        document.getElementById("idNombre").innerText=login;
        document.getElementById("fechaActual").innerText=hoy_fecha;
        document.getElementById("horaActual").innerText=hoy_hora;
        //Tiene como fin el poder mostrar el div que muestra la bienvenida, hace uso de la propiedad
        // en css de "display" para que se muestre u oculte.
        //block = mostrar, none = ocultar
        //Se hizo uso de document.querySelector
        let bv = document.querySelector("#Bienvenida");
        bv.style.display = "block";

        //Oculta el div de inicio de sesión, solo que para esta parte se hizo uso de document.getElementById
        document.getElementById("iniciarSes").style.display = "none";
      }
    else if ((login==="") && (contrasegna==="")){
        alert("Campos vacíos")
    }
      else{//al tecer error mostrar mensaje del administrador
           //en caso de que no use la cuenta, se almacenará el ingreso económico a la cuenta que use
        error++;
        alert("Usuario o contraseña no válida\nNumero de intentos: " + error);
            if(error==3){
                alert("Se ha alcanzado el limite de intentos\nContacte con el administrador");
                let login = document.getElementById("idLogin");
                let psw = document.getElementById("idContrasegna");
                login.disabled = true;
                psw.disabled = true;
            }
      }
}

function ocultarBienvenida(){
    document.getElementById("Bienvenida").style.display = "none";
    document.getElementById("idProyecto").style.display = "block";
    
}

function mostrarOcultar(id){
    var elemento = document.getElementById(id);
    if (elemento.style.display === "none" || elemento.style.display === "") {
        elemento.style.display = "block"; // Muestra las habitaciones
    } else {
        elemento.style.display = "none"; // Oculta las habitaciones
    }
}

/*var nombre = "";
var direccion = "";
var cargo = "";
var fechaNac = "";
var edad = 0;
var diaactual = 0;
var mesactual = 0;
var anioctual = 0;

function AtenderRecepcion(){
    alert("Recepcionista: Buen día");
    //pedir nombre del paciente
    nombre = prompt("Ingrese el nombre del paciente");
    //pedir dirección
    direccion = prompt("Ingrese la dirección del paciente");
    //persona a cargo del paciente
    cargo = prompt("Ingrese el nombre del encargado del paciente");
    //fecha de nacimiento
        //Se obtiene la fecha y se separa cada parte de esta.
        fechaNac = prompt("Ingrese fecha de nacimiento del paciente (AAAA-MM-DD) ");
        let partes = fechaNac.split("-");
        let anioNac = parseInt(partes[0],10);
        let mesNac = parseInt(partes[1],10);
        let diaNac = parseInt(partes[2],10);
        //Se asigna cada parte como una fecha
        let fechaNacimiento = new Date(anioNac, mesNac-1, diaNac);
        //fecha actual
        var hoy = new Date();
        //Ya que se va obtener la edad se necesita saber el año actual
        anioctual = hoy.getFullYear();
        mesactual = hoy.getMonth()+1;
        var diaactual = hoy.getDate();
    //calcular edad (solo años)
    edad = anioctual-anioNac;
    //Muestra los datos
    alert (`--DATOS DEL PACIENTE--\n${diaactual}/${mesactual}/${anioctual}\nNombre: ${nombre}\nDirección: ${direccion} \nPersona a cargo:   ${cargo}  \nEdad: ${edad} \nEl paciente será enviado a a consulta externa para su valoración médica`);
    var consulta  = document.getElementById("Consulta");
    consulta.classList.add("ocupada");
}*/

/*function RecepcionConsulta(){
    var empleado = parseInt(prompt("Seleccione una opción: \n1. Médico\n2. Enfermera"));
    switch(empleado)
    {
        case 1:
            alert (`--DATOS DEL PACIENTE--\n${diaactual}/${mesactual}/${anioctual}\nNombre: ${nombre}\nDirección: ${direccion} \nPersona a cargo:   ${cargo}  \nEdad: ${edad} \nEl paciente será enviado a a consulta externa para su valoración médica`);
            break;
            
        case 2:
            let paga = prompt("¿Se va a ir a casa? \n1. Sí\n2. No");
            if (paga === "1")
            {
                alert("El paciente debe dirigirse a caja para realizar el pago");
            }
            else if (paga === "2")
            {
                let piso = prompt("Seleccione una opción\n1. Piso\n2. Sala de parto");
                if (piso === "1"){
                    if(edad<18){
                        alert("Se va a piso 2 de embarzo adolescente");
                    }
                    else{
                        alert("Se va a piso 3 de embarzo adulto");
                    }
                }
                else if (piso === "2"){
                    alert("Se va a sala de parto. Piso 4");
                }
                else 
                {
                    alert("Selecciona una opción válida");
                }
            }
            else 
                {
                    alert("Selecciona una opción válida");
                }
            break;
        default:
            alert("Selecciona una opción válida");
            break;
    }
    /*alert("Médico: Buen día");
    alert("Mostrar datos del paciente");
    alert("Enfermera: ¿Se va ir a casa? Caso si: va a pagar");
    alert("Caso no, la paciente va a piso o sala de parto, calcular edad")
}*/
