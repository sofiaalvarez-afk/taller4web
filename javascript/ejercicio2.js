
(function iniciarJuegoAdivinanza() {

  var numeroSecreto = generarNumeroAleatorio();
  var intentos = 0;
  var juegoTerminado = false;

  var entradaNumero = document.getElementById('guess');
  var botonIntentar = document.getElementById('tryBtn');
  var botonReiniciar = document.getElementById('resetBtn');
  var registro = document.getElementById('log');
  var contadorIntentos = document.getElementById('attempts');

  function generarNumeroAleatorio() {
    return Math.floor(Math.random() * 100) + 1;
  }

  function reiniciarJuego() {
    numeroSecreto = generarNumeroAleatorio();
    intentos = 0;
    juegoTerminado = false;
    if (contadorIntentos) contadorIntentos.textContent = intentos;
    if (registro) registro.textContent = 'Juego reiniciado. Intenta adivinar el nuevo número entre 1 y 100.';
    if (entradaNumero) {
      entradaNumero.value = '';
      entradaNumero.disabled = false;
      entradaNumero.focus();
    }
    if (botonIntentar) botonIntentar.disabled = false;
  }

  function procesarIntento() {
    if (juegoTerminado) return;
    if (!entradaNumero) return;

    var valorIngresado = Number(entradaNumero.value);
    if (!Number.isInteger(valorIngresado) || valorIngresado < 1 || valorIngresado > 100) {
      if (registro) registro.textContent = 'Introduce un número entre 1 y 100.';
      return;
    }

    intentos++;
    if (contadorIntentos) contadorIntentos.textContent = intentos;

    if (valorIngresado === numeroSecreto) {
      if (registro) registro.textContent = '¡Correcto! El número era ' + numeroSecreto + '. Lo adivinaste en ' + intentos + ' intento' + (intentos === 1 ? '' : 's') + '.';
      juegoTerminado = true;
      entradaNumero.disabled = true;
      if (botonIntentar) botonIntentar.disabled = true;
    } else if (valorIngresado < numeroSecreto) {
      if (registro) registro.textContent = 'Intenta con un número más alto.';
    } else {
      if (registro) registro.textContent = 'Intenta con un número más bajo.';
    }

    try { entradaNumero.select(); } catch (e) {}
  }

  if (botonIntentar) botonIntentar.addEventListener('click', procesarIntento);
  if (botonReiniciar) botonReiniciar.addEventListener('click', reiniciarJuego);
  if (entradaNumero) entradaNumero.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') procesarIntento();
  });

  if (contadorIntentos) contadorIntentos.textContent = intentos;
  if (registro) registro.textContent = 'He generado un número entre 1 y 100. ¡Adivina cuál es!';

  window.__JuegoAdivinanza = {
    reiniciar: reiniciarJuego,
    obtenerNumeroSecreto: function() { return numeroSecreto; }
  };
})();