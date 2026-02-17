//Referencias al DOM
const $formContacto = document.querySelector("#formContacto")
const $inpNombre = document.querySelector("#inpNombre")
const $inpApellidos = document.querySelector("#inpApellidos")
const $inpTelNumero = document.querySelector("#inpTelNumero")
const $btnAddTel = document.querySelector("#btnAddTel")
const $ulTelefonos = document.querySelector("#ulTelefonos")
const $msg = document.querySelector("#msg")
const $btnBorrarTodo = document.querySelector("#btnBorrarTodo")
const $secContactos = document.querySelector("#secContactos")

//Arrays y localStorage
let agenda = [
    {
        id: "id1",
        nombre: "Ale",
        apellidos: "Vega Garcia",
        telefonos: ["999 99 99 99", "666 66 66 66"]
    }
];

let telefonosTemp = [];

agenda.push({
    id: "id1",

    nombre: "Ale",

    apellidos: "Vega Garcia",

    telefonos: ["999 99 99 99", "666 66 66 66"]
})

localStorage.setItem("agenda", JSON.stringify(agenda));

//Funciones
function añadirTelefono() {
    const numero = telefonosTemp;

    if (!$inpTelNumero.checkValidity()) {
        $inpTelNumero.reportValidity();
        return;
    }

    telefonosTemp.__________(numero);

    const li = document.createElement("li");

    li.textContent = numero;

    $ulTelefonos.appendChild(li);

    $inpTelNumero.value = "";
    }

//Evento de añadir telefono
$btnAddTel.addEventListener("click", function (event) {
    event.preventDefault();
    añadirTelefono();

});

//Evento formulario
$formContacto.addEventListener("submit", function(e){
    e.preventDefault();
    //Validacion del formulario
    if (!$inpNombre.checkValidity()) {
        $inpNombre.reportValidity();
        return;
    }
    
    if (!$inpApellidos.checkValidity()) {
        $inpApellidos.reportValidity();
        return;
    }

    //Validar el array del telefono
    if (telefonosTemp.length === 0) {
        alert("Añade al menos 1 teléfono");
        return;
    }
});