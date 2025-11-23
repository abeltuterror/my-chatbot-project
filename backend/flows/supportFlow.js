/**
 * ℹ️ FLUJO DE INFORMACIÓN
 * Se ejecuta cuando detecta palabras como "info", "acerca de", "quién eres"
 */

async function infoFlow(userId, companyId, message) {
  console.log(`🎯 Ejecutando: Flujo de Información para ${userId}`);

  return {
    message: `ℹ️ Soy un asistente virtual creado para ayudarte. Puedo ayudarte con:\n\n✅ Agendar citas\n✅ Consultar precios\n✅ Brindarte soporte\n✅ Responder preguntas frecuentes\n\n¿Hay algo específico que necesites?`,
    type: "text",
  };
}

module.exports = { infoFlow };
