document.getElementById("formulario").addEventListener("submit", function (e) {
  e.preventDefault();

  const tipo = document.getElementById("tipoDocumento").value;
  const doc = document.getElementById("documento").value;
  const pin = document.getElementById("pin").value;

  if (pin.length !== 4 || isNaN(pin)) {
    alert("La contraseña debe ser numérica y de 4 dígitos.");
    return;
  }

  alert(`Bienvenido. Tipo: ${tipo}, Documento: ${doc}`);
});

document.getElementById("olvidoBtn").addEventListener("click", function () {
  alert("Redirigiendo al proceso de recuperación de contraseña...");
});

document.getElementById("registroBtn").addEventListener("click", function () {
  alert("Redirigiendo al formulario de registro...");
});
