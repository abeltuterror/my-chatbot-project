/**
 * 📅 FLUJO DE CITAS
 * Se ejecuta cuando detecta palabras como "cita", "agendar", "reservar"
 */

async function appointmentFlow(userId, companyId, message) {
  console.log(`🎯 Ejecutando: Flujo de Agendar Cita para ${userId}`);

  // Simulamos una cita disponible
  const availableDates = ["2024-12-20", "2024-12-21", "2024-12-22"];

  return {
    message: `📅 Perfecto, voy a ayudarte a agendar una cita. ¿Cuál fecha prefieres?`,
    type: "buttons",
    options: availableDates.map((date) => ({
      text: date,
      value: `cita_${date}`,
    })),
  };
}

module.exports = { appointmentFlow };
