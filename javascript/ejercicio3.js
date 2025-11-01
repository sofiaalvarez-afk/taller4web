
(function sistemaRegistro() {

  var baseAlumnos = [];

  var inputNombre = document.getElementById("nombre");
  var inputEdad = document.getElementById("edad");
  var inputDocumento = document.getElementById("identificacion");
  var inputBusqueda = document.getElementById("buscarId");
  var btnRegistrar = document.getElementById("agregarBtn");
  var btnBuscar = document.getElementById("buscarBtn");
  var salidaTexto = document.getElementById("resultado");

  function guardarAlumno() {
    var valorNombre = inputNombre.value.trim();
    var valorEdad = parseInt(inputEdad.value);
    var valorDocumento = inputDocumento.value.trim();

    if (valorNombre === "" || isNaN(valorEdad) || valorDocumento === "") {
      salidaTexto.textContent = "Completa todos los campos correctamente.";
      return;
    }

    var duplicado = baseAlumnos.some(function (al) {
      return al.documento === valorDocumento;
    });

    if (duplicado) {
      salidaTexto.textContent = "Ya existe un alumno con ese número de documento";
      return;
    }

    var alumnoNuevo = {
      nombre: valorNombre,
      edad: valorEdad,
      documento: valorDocumento
    };

    baseAlumnos.push(alumnoNuevo);
    salidaTexto.textContent = "Alumno registrado con exito";

    inputNombre.value = "";
    inputEdad.value = "";
    inputDocumento.value = "";
  }

   function buscarAlumno() {
    var documentoBuscado = inputBusqueda.value.trim();

    if (documentoBuscado === "") {
      salidaTexto.textContent = "ngresa un número de documento para realizar la busqueda";
      return;
    }

    var alumnoEncontrado = baseAlumnos.find(function (al) {
      return al.documento === documentoBuscado;
    });

    if (alumnoEncontrado) {
      salidaTexto.textContent =
        "👨‍🎓 Nombre: " + alumnoEncontrado.nombre +
        ", Edad: " + alumnoEncontrado.edad +
        ", Documento: " + alumnoEncontrado.documento;
    } else {
      salidaTexto.textContent = "❗ No se encontró ningún alumno con ese documento.";
    }

    inputBusqueda.value = "";
  }

  if (btnRegistrar) btnRegistrar.addEventListener("click", guardarAlumno);
  if (btnBuscar) btnBuscar.addEventListener("click", buscarAlumno);

})();