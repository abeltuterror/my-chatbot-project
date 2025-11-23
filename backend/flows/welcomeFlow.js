/**
 * 👋 FLUJO DE BIENVENIDA
 * Se ejecuta cuando detecta palabras como "hola", "hi", "buenos días"
 */

async function welcomeFlow(userId, companyId, message) {
  console.log(`🎯 Ejecutando: Flujo de Bienvenida para ${userId}`);

  // Respuesta simple
  return {
    message: `¡Hola! 👋 Bienvenido a nuestro servicio. ¿En qué puedo ayudarte?`,
    type: "text",
    options: [
      { text: "📅 Agendar cita", value: "cita" },
      { text: "💰 Ver precios", value: "precio" },
      { text: "ℹ️ Información", value: "info" },
      { text: "🆘 Soporte", value: "ayuda" },
    ],
  };
}

module.exports = { welcomeFlow };
