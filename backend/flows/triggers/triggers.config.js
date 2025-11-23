/**
 * 🔥 CONFIGURACIÓN DE TRIGGERS
 * Define todas las palabras clave y sus flujos asociados
 * Soporta coincidencia exacta y parcial
 */

const triggersConfig = {
  // ============================================
  // TRIGGER: BIENVENIDA
  // ============================================
  welcome: {
    id: "welcome",
    name: "Flujo de Bienvenida",
    keywords: ["hola", "hi", "buenos días", "buenas noches", "hey", "ey"],
    matchType: "partial", // "partial" o "exact"
    priority: 1,
    handler: "welcomeFlow",
  },

  // ============================================
  // TRIGGER: AGENDAR CITA
  // ============================================
  appointment: {
    id: "appointment",
    name: "Flujo de Citas",
    keywords: ["cita", "agendar", "agendar cita", "reservar", "reservar cita", "quiero una cita"],
    matchType: "partial",
    priority: 2,
    handler: "appointmentFlow",
  },

  // ============================================
  // TRIGGER: INFORMACIÓN DE PRECIOS
  // ============================================
  pricing: {
    id: "pricing",
    name: "Flujo de Precios",
    keywords: [
      "precio",
      "precios",
      "cuánto cuesta",
      "cuanto cuesta",
      "valor",
      "costo",
      "cost",
      "basico",           // sin tilde
      "básico",           // con tilde
      "plan basico",      // sin tilde
      "plan básico",      // con tilde
      "plan pro",
      "plan premium",
      "premium",
      "pro",
      "starter",
      "planes",
      "tarifas"
    ],
    matchType: "partial",
    priority: 3,
    handler: "pricingFlow",
  },

  // ============================================
  // TRIGGER: SOPORTE / AYUDA
  // ============================================
  support: {
    id: "support",
    name: "Flujo de Soporte",
    keywords: ["ayuda", "help", "problema", "issue", "error", "no funciona", "soporte", "support"],
    matchType: "partial",
    priority: 4,
    handler: "supportFlow",
  },

  // ============================================
  // TRIGGER: INFORMACIÓN GENERAL
  // ============================================
  info: {
    id: "info",
    name: "Flujo de Información",
    keywords: ["info", "información", "acerca de", "about", "quién eres", "quien eres"],
    matchType: "partial",
    priority: 5,
    handler: "infoFlow",
  },

  // ============================================
  // TRIGGER: GRACIAS / DESPEDIDA
  // ============================================
  goodbye: {
    id: "goodbye",
    name: "Flujo de Despedida",
    keywords: ["gracias", "thanks", "adiós", "adios", "bye", "chao", "hasta luego"],
    matchType: "partial",
    priority: 6,
    handler: "goodbyeFlow",
  },
};

module.exports = triggersConfig;
