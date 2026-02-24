/*ESTE TIENE COMO FIN EL ORDENAR LAS VARIABLES GLOBALES QUE SE ESTÁN USANDO EN EL SISTEMA.*/
//--------------------------------------modulo 1

var error = 0;
var login = "";
var contrasegna = "";

//-------------------------------------modulo 2
var index = -1;
var registrados = 0;
var pacientes = [];
var numPaciente = 1500;
var contador_id = 1;
var total = 0;
var pago = 0;
var hoy = new Date();
var pacienteSeleccionado = null;

//3---Objeto literal paciente
var paciente = {
    FechadeIngreso: null,
    Id: null,
    NombreDeLaPaciente: "",
    FechadeNacimiento: null,
    Edad: 0,
    Direccion: "",
    Telefono: "",
    TipoDeParto: "",
    DiasHospitalizada: 0,
    Personal: "",
    Total: 0,
    FechaDePago: null,
    FechadeEgreso: null,
    PisoAsignado: "",
    CamaAsignada: "",
    Bebes: [], // Array para múltiples bebés
    Recuperacion: {
        Piso: "",
        Cama: ""
    }
}

//objeto literal para bebés
var bebe = {
    Id: "",
    Sexo: "", // 'o' o 'a'
    Peso: 0, // 4500 u 3800 gramos
    Talla: 0, // 45 o 40 cm
    CunaAsignada: ""
}

//-------------------------------------modulo 4
var indexMenor = -1;
var indexMayor = -1;

var pacientesMenor = [];
var pacientesMayor = [];

let pacienteRep = false;

var pisoParto = [];
var indexParto= -1;
var camasPartoDisponibles = ["Cama41", "Cama42", "Cama43"];// Camas disponibles en parto

var pacientesRecuperacion = [];
var pacientesCuneros = [];
var camasRecupDisponibles = ["Cama61", "Cama62", "Cama63", "Cama64", "Cama65", "Cama66"];// 6 Camas disponibles en parto
var camasCunaDisponibles = ["Cama51", "Cama52", "Cama53", "Cama54", "Cama55", "Cama56"];// 6 cunas disponibles


/*Personal*/
// Personal autorizado con sus estadísticas
const personalAutorizado = {
    "Pablo": {
        contrasegna: "mat2025",
        rol: "Administrador",
        pacientesAtendidos: [],
        totalRecaudado: 0
    },
    "Zoe": {
        contrasegna: "ves2025",
        rol: "Médico",
        pacientesAtendidos: [],
        totalRecaudado: 0
    },
    "Martin": {
        contrasegna: "noc2025",
        rol: "Enfermero",
        pacientesAtendidos: [],
        totalRecaudado: 0
    }
};

let usuarioActual = null;
/*50 41 42 4C 4F 20 4D 55 4E 47 55 49 41 20 49 44 32 32 30 31 38*/