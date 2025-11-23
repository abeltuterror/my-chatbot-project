const fs = require('fs');
const path = require('path');
const { detectTrigger } = require('../services/triggerDetector');

// Importar todos los flujos disponibles
const { welcomeFlow } = require('./welcomeFlow');
const { appointmentFlow } = require('./appointmentFlow');
const { pricingFlow } = require('./pricingFlow');
const { supportFlow } = require('./supportFlow');
const { infoFlow } = require('./infoFlow');
const { goodbyeFlow } = require('./goodbyeFlow');

// Mapeo de handlers a funciones
const flowHandlers = {
  welcomeFlow,
  appointmentFlow,
  pricingFlow,
  supportFlow,
  infoFlow,
  goodbyeFlow,
};

const userStates = {}; // guarda en qué paso va cada usuario

// Cargar el JSON del flujo de la empresa
const getFlow = (companyId) => {
  const filePath = path.join(__dirname, 'company', `${companyId}.json`);
  if (!fs.existsSync(filePath)) {
    console.log('Archivo no encontrado');
    return null;
  }
  const data = fs.readFileSync(filePath, 'utf8');
  return JSON.parse(data);
};

/**
 * Motor principal de flujos mejorado
 * Soporta: Flujos por archivos JSON y Flujos por Triggers
 */
const processFlow = async (companyId, userId, message) => {
  console.log(`\n${"=".repeat(60)}`);
  console.log(`📨 Procesando mensaje de ${userId}`);
  console.log(`📝 Mensaje: "${message}"`);
  console.log(`${"=".repeat(60)}\n`);

  try {
    // 1️⃣ INTENTAR CON TRIGGERS PRIMERO (Sistema inteligente)
    const trigger = detectTrigger(message);

    if (trigger) {
      const handler = flowHandlers[trigger.handler];
      if (handler) {
        console.log(`🚀 Ejecutando flujo de trigger: ${trigger.handler}`);
        const response = await handler(userId, companyId, message);
        console.log(`✅ Flujo completado exitosamente\n`);
        return response;
      }
    }

    // 2️⃣ FALLBACK: Sistema de flujos JSON (Compatible con sistema anterior)
    console.log("📋 Usando sistema de flujos JSON (fallback)");
    return processFlowFromJSON(companyId, userId, message);

  } catch (error) {
    console.error("❌ Error en processFlow:", error);
    return getFallbackResponse();
  }
};

/**
 * Procesa flujos desde archivos JSON (Sistema anterior)
 */
const processFlowFromJSON = async (companyId, userId, message) => {
  const flow = getFlow(companyId);
  if (!flow) return { type: "text", message: "Esta empresa no tiene un flujo configurado." };

  console.log(`Estado actual de ${userId}:`, userStates[userId]);

  // Si usuario es nuevo
  if (!userStates[userId]) {
    userStates[userId] = "start";
    console.log("Usuario nuevo. Estado asignado 'start'.");
    return {
      type: flow["start"].options ? "buttons" : "text",
      message: flow["start"].message,
      options: flow["start"].options ? flow["start"].options : undefined,
      image: flow["start"].image,
      link: flow["start"].link
    };
  }

  let step = userStates[userId];
  const currentStep = flow[step];

  if (!currentStep) {
    return { type: "text", message: "Error interno en el flujo." };
  }

  // Si hay opciones
  if (currentStep.options) {
  // Busca si el valor del botón pulsado coincide con algún value de option
  const optionFound = currentStep.options.find(o => o.value === message);
  if (!optionFound) {
    return { type: "text", message: currentStep.fallback || "Respuesta no válida." };
  }
  userStates[userId] = optionFound.value;
  const nextStep = flow[userStates[userId]];
  return {
  type: nextStep.options ? "buttons" : "text",
  message: nextStep.message,
  options: nextStep.options ? nextStep.options : undefined,
  image: nextStep.image,
  link: nextStep.link
  };
}

  // Si hay next
  if (currentStep.next) {
    userStates[userId] = currentStep.next;
    const nextStep = flow[currentStep.next];

    return {
      type: nextStep.options ? "buttons" : "text",
      message: nextStep.message,
      options: nextStep.options ? nextStep.options : undefined // ← DEVUELVE EL ARRAY COMPLETO
    };
  }

  // Mensaje actual
  return { type: "text", message: currentStep.message };
};

/**
 * Respuesta fallback cuando no se detecta trigger ni hay flujo JSON
 */
function getFallbackResponse() {
  return {
    message:
      "No entendí muy bien. ¿Podrías decirme en qué puedo ayudarte? Intenta con: hola, cita, precios, ayuda",
    type: "text",
    options: [
      { text: "📅 Agendar cita", value: "cita" },
      { text: "💰 Ver precios", value: "precio" },
      { text: "🆘 Soporte", value: "ayuda" },
      { text: "ℹ️ Información", value: "info" },
    ],
  };
}

module.exports = { processFlow };
