function saveSettings() {
  const classroom = document.getElementById("classroomInput").value;
  const phone = document.getElementById("phonesInput").value;
  localStorage.setItem("classroom", classroom);
  localStorage.setItem("phone", phone);
  alert("Configuración guardada.");
}

function sendCode(color) {
  const classroom = localStorage.getItem("classroom") || "área no especificada";
  const phone = localStorage.getItem("phone");
  if (!phone) {
    alert("Por favor guarda un número de teléfono en la configuración.");
    return;
  }
  const message = `Código ${color} en el ${classroom}`;
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}

window.onload = () => {
  const classroom = localStorage.getItem("classroom");
  const phone = localStorage.getItem("phone");
  if (classroom) document.getElementById("classroomInput").value = classroom;
  if (phone) document.getElementById("phonesInput").value = phone;
};

function showInfo(code) {
  const descriptions = {
    rojo: "URGENTE: Se requiere que el personal de primera respuesta (Safe Crisis Management) se reporte de inmediato. (Riesgo de causar daño físico a otros o a sí mismo)",
    violeta: "Asistencia para atender situación con estudiantes con conductas disruptivas sin riesgo físico.",
    azul: "URGENCIA: Se requiere que el personal de enfermería se reporte de inmediato.",
    amarillo: "Asistencia para ir o llevar a un estudiante al baño.",
    verde: "Asistencia para vigilar estudiante o grupo.",
    naranja: "Asistencia o solicitud de mantenimiento."
  };
  document.getElementById("infoText").innerText = descriptions[code];
  document.getElementById("infoModal").classList.remove("hidden");
}

function closeInfo() {
  document.getElementById("infoModal").classList.add("hidden");
}