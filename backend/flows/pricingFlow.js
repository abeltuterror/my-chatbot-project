/**
 * 💰 FLUJO DE PRECIOS
 * Se ejecuta cuando detecta palabras como "precio", "costo", "cuánto cuesta"
 */

async function pricingFlow(userId, companyId, message) {
  console.log(`🎯 Ejecutando: Flujo de Precios para ${userId}`);

  // Función para remover tildes
  const removeTildes = (text) => {
    return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  };

  const normalizedMessage = removeTildes(message.toLowerCase());

  // Planes disponibles
  const plans = {
    basic: {
      name: "Plan Básico",
      price: "$99/mes",
      features: ["Hasta 10 usuarios", "1GB almacenamiento", "Soporte por email"],
    },
    pro: {
      name: "Plan Pro",
      price: "$199/mes",
      features: ["Hasta 50 usuarios", "100GB almacenamiento", "Soporte prioritario"],
    },
    premium: {
      name: "Plan Premium",
      price: "$499/mes",
      features: ["Usuarios ilimitados", "Almacenamiento ilimitado", "Soporte 24/7"],
    },
  };

  // Detectar qué plan pide (con y sin tildes)
  if (
    normalizedMessage.includes("basico") ||
    message.toLowerCase().includes("starter") ||
    message.toLowerCase().includes("plan b")
  ) {
    const plan = plans.basic;
    return {
      message: `${plan.name} - ${plan.price}\n\n✅ Incluye:\n${plan.features.map((f) => `• ${f}`).join("\n")}\n\n¿Te interesa?`,
      type: "buttons",
      options: [
        { text: "✅ Sí, contratar", value: "buy_basic" },
        { text: "📋 Ver otros planes", value: "ver_planes" },
      ],
    };
  }

  if (
    normalizedMessage.includes("pro") &&
    !normalizedMessage.includes("premium")
  ) {
    const plan = plans.pro;
    return {
      message: `${plan.name} - ${plan.price}\n\n✅ Incluye:\n${plan.features.map((f) => `• ${f}`).join("\n")}\n\n¿Te interesa?`,
      type: "buttons",
      options: [
        { text: "✅ Sí, contratar", value: "buy_pro" },
        { text: "📋 Ver otros planes", value: "ver_planes" },
      ],
    };
  }

  if (normalizedMessage.includes("premium")) {
    const plan = plans.premium;
    return {
      message: `${plan.name} - ${plan.price}\n\n✅ Incluye:\n${plan.features.map((f) => `• ${f}`).join("\n")}\n\n¿Te interesa?`,
      type: "buttons",
      options: [
        { text: "✅ Sí, contratar", value: "buy_premium" },
        { text: "📋 Ver otros planes", value: "ver_planes" },
      ],
    };
  }

  // Mostrar resumen de todos
  return {
    message: `💰 Nuestros planes:\n\n${Object.values(plans)
      .map((p) => `📦 ${p.name}: ${p.price}`)
      .join("\n")}\n\n¿Cuál te interesa?`,
    type: "buttons",
    options: [
      { text: "📦 Plan Básico", value: "precio_basico" },
      { text: "📦 Plan Pro", value: "precio_pro" },
      { text: "📦 Plan Premium", value: "precio_premium" },
    ],
  };
}

module.exports = { pricingFlow };
