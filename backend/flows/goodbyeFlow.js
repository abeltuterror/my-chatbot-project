/**
 * 👋 FLUJO DE DESPEDIDA
 * Se ejecuta cuando detecta palabras como "gracias", "adiós", "bye"
 */

async function goodbyeFlow(userId, companyId, message) {
  console.log(`🎯 Ejecutando: Flujo de Despedida para ${userId}`);

  return {
    message: `👋 ¡Gracias por contactarnos! Esperamos verte pronto. Si necesitas algo más, no dudes en escribir.`,
    type: "text",
  };
}

module.exports = { goodbyeFlow };
