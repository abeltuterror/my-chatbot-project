/**
 * 🆘 FLUJO DE SOPORTE
 * Se ejecuta cuando detecta palabras como "ayuda", "problema", "error", "soporte"
 */

async function supportFlow(userId, companyId, message) {
  console.log(`🎯 Ejecutando: Flujo de Soporte para ${userId}`);

  return {
    message: `🆘 Lamentamos que tengas un problema. ¿Cuál es la naturaleza de tu inconveniente?`,
    type: "buttons",
    options: [
      { text: "❌ Error técnico", value: "error_tecnico" },
      { text: "💳 Problema de pago", value: "problema_pago" },
      { text: "👤 Problema de cuenta", value: "problema_cuenta" },
      { text: "❓ Otro", value: "otro_problema" },
    ],
  };
}

module.exports = { supportFlow };
