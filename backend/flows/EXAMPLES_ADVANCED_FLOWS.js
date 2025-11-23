/**
 * 🎓 EJEMPLO AVANZADO: FLUJO CON CONDICIONES
 * Puedes copiar y adaptar este código para crear flujos más complejos
 */

/**
 * Ejemplo 1: Flujo con verificación de horario
 */
async function appointmentFlowAdvanced(userId, companyId, message) {
  console.log(`🎯 Ejecutando: Flujo Avanzado de Citas`);

  // Verificar horario de atención
  const now = new Date();
  const hour = now.getHours();
  const dayOfWeek = now.getDay(); // 0 = domingo, 6 = sábado

  // Domingos o después de las 6 PM
  if (dayOfWeek === 0 || hour >= 18) {
    return {
      message:
        "🕒 Fuera de horario de atención. Estamos abiertos Lunes a Sábado, 9am - 6pm. Tu cita se agendará para el próximo día hábil.",
      type: "text",
    };
  }

  // Horario de almuerzo (1pm - 2pm)
  if (hour >= 13 && hour < 14) {
    return {
      message:
        "🍽️ Estamos en pausa de almuerzo. Por favor intenta en 30 minutos.",
      type: "text",
    };
  }

  // Horario válido
  const availableDates = ["Hoy a las 3pm", "Mañana a las 10am", "Mañana a las 2pm"];

  return {
    message: `📅 Perfecto, disponibilidad actual: ¿Cuál prefieres?`,
    type: "buttons",
    options: availableDates.map((date, index) => ({
      text: date,
      value: `appointment_${index}`,
    })),
  };
}

/**
 * Ejemplo 2: Flujo con base de datos simulada
 */
async function pricingFlowAdvanced(userId, companyId, message) {
  console.log(`🎯 Ejecutando: Flujo Avanzado de Precios`);

  // Simulamos obtener datos de la BD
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

  // Función helper para remover tildes
  const removeTildes = (text) => {
    return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  };

  const normalizedMessage = removeTildes(message.toLowerCase());

  // Detectar qué plan pide (con y sin tildes)
  if (
    normalizedMessage.includes("basico") ||
    message.toLowerCase().includes("básico") ||
    message.toLowerCase().includes("starter") ||
    message.toLowerCase().includes("plan b")
  ) {
    const plan = plans.basic;
    return {
      message: `${plan.name} - ${plan.price}\n\n✅ Incluye:\n${plan.features.map((f) => `• ${f}`).join("\n")}\n\n¿Te interesa?`,
      type: "buttons",
      options: [
        { text: "Sí, contratar", value: "buy_basic" },
        { text: "Ver otros planes", value: "ver_planes" },
      ],
    };
  }

  // Detectar plan Pro
  if (
    normalizedMessage.includes("pro") ||
    message.toLowerCase().includes("plan pro") ||
    message.toLowerCase().includes("profesional")
  ) {
    const plan = plans.pro;
    return {
      message: `${plan.name} - ${plan.price}\n\n✅ Incluye:\n${plan.features.map((f) => `• ${f}`).join("\n")}\n\n¿Te interesa?`,
      type: "buttons",
      options: [
        { text: "Sí, contratar", value: "buy_pro" },
        { text: "Ver otros planes", value: "ver_planes" },
      ],
    };
  }

  // Detectar plan Premium
  if (
    normalizedMessage.includes("premium") ||
    message.toLowerCase().includes("plan premium") ||
    message.toLowerCase().includes("completo") ||
    message.toLowerCase().includes("empresarial")
  ) {
    const plan = plans.premium;
    return {
      message: `${plan.name} - ${plan.price}\n\n✅ Incluye:\n${plan.features.map((f) => `• ${f}`).join("\n")}\n\n¿Te interesa?`,
      type: "buttons",
      options: [
        { text: "Sí, contratar", value: "buy_premium" },
        { text: "Ver otros planes", value: "ver_planes" },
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
      { text: "Plan Básico", value: "precio_basico" },
      { text: "Plan Pro", value: "precio_pro" },
      { text: "Plan Premium", value: "precio_premium" },
    ],
  };
}

/**
 * Ejemplo 3: Flujo con múltiples pasos (Máquina de Estados)
 */
const userContexts = {}; // Guardar contexto del usuario

async function supportFlowAdvanced(userId, companyId, message) {
  console.log(`🎯 Ejecutando: Flujo Avanzado de Soporte`);

  // Si el usuario no tiene contexto, iniciamos
  if (!userContexts[userId]) {
    userContexts[userId] = {
      step: "main",
      issueType: null,
      description: null,
    };
  }

  const context = userContexts[userId];

  // Paso 1: Seleccionar tipo de problema
  if (context.step === "main") {
    return {
      message: `🆘 ¿Cuál es tu problema?`,
      type: "buttons",
      options: [
        { text: "❌ Error técnico", value: "support_technical" },
        { text: "💳 Problema de pago", value: "support_payment" },
        { text: "👤 Problema de cuenta", value: "support_account" },
      ],
    };
  }

  // Paso 2: Según tipo de problema
  if (context.step === "getType") {
    context.issueType = message;

    if (message === "support_technical") {
      return {
        message: `❌ Entendido. ¿Cuál es el error que ves? Por favor describe:`,
        type: "text",
      };
    } else if (message === "support_payment") {
      return {
        message: `💳 ¿Cuál es tu duda sobre el pago?`,
        type: "buttons",
        options: [
          { text: "Métodos de pago", value: "payment_methods" },
          { text: "Reembolso", value: "refund" },
          { text: "Facturación", value: "billing" },
        ],
      };
    }
  }

  return {
    message: `Gracias por contactar. Un agente se comunicará pronto.`,
    type: "text",
  };
}

/**
 * Ejemplo 4: Flujo con validación de entrada
 */
async function contactFormFlow(userId, companyId, message) {
  console.log(`🎯 Ejecutando: Formulario de Contacto`);

  // Validar email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(message)) {
    return {
      message: `❌ Email inválido. Por favor ingresa un email válido.`,
      type: "text",
    };
  }

  // Email válido
  return {
    message: `✅ Email recibido: ${message}\n\nAhora, ¿cuál es tu asunto?`,
    type: "buttons",
    options: [
      { text: "Consulta general", value: "subject_general" },
      { text: "Problema técnico", value: "subject_tech" },
      { text: "Sugerencia", value: "subject_suggestion" },
    ],
  };
}

/**
 * Ejemplo 5: Flujo con integración de datos
 */
async function accountStatusFlow(userId, companyId, message) {
  console.log(`🎯 Ejecutando: Estado de Cuenta`);

  // Simulamos consultar BD
  const mockUser = {
    name: "Juan Pérez",
    plan: "Pro",
    status: "activo",
    renewDate: "2024-01-15",
    usage: "45%",
  };

  return {
    message: `👤 Estado de tu cuenta:\n\n👤 Nombre: ${mockUser.name}\n📦 Plan: ${mockUser.plan}\n✅ Estado: ${mockUser.status}\n📊 Uso: ${mockUser.usage}\n🔄 Renovación: ${mockUser.renewDate}\n\n¿Necesitas algo más?`,
    type: "buttons",
    options: [
      { text: "Cambiar plan", value: "change_plan" },
      { text: "Cancelar suscripción", value: "cancel_plan" },
      { text: "Descargar factura", value: "download_invoice" },
    ],
  };
}

module.exports = {
  appointmentFlowAdvanced,
  pricingFlowAdvanced,
  supportFlowAdvanced,
  contactFormFlow,
  accountStatusFlow,
};
