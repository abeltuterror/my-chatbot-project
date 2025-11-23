/**
 * 🔍 DETECTOR DE TRIGGERS
 * Identifica palabras clave en mensajes entrantes
 * Soporta coincidencia exacta, parcial y fuzzy
 */

const triggersConfig = require("../flows/triggers/triggers.config");

/**
 * Detecta triggers en un mensaje
 * @param {string} message - Mensaje del usuario
 * @returns {Object} - Objeto con trigger encontrado o null
 */
function detectTrigger(message) {
  if (!message || typeof message !== "string") {
    return null;
  }

  const normalizedMessage = message.toLowerCase().trim();

  // Convertir config a array y ordenar por prioridad
  const triggersArray = Object.values(triggersConfig).sort(
    (a, b) => a.priority - b.priority
  );

  // Buscar coincidencia
  for (const trigger of triggersArray) {
    const matched = matchTrigger(normalizedMessage, trigger);
    if (matched) {
      console.log(`✅ Trigger detectado: ${trigger.name}`);
      return trigger;
    }
  }

  console.log("❌ No se detectó ningún trigger");
  return null;
}

/**
 * Verifica si un mensaje coincide con un trigger
 * @param {string} normalizedMessage - Mensaje normalizado
 * @param {Object} trigger - Configuración del trigger
 * @returns {boolean}
 */
function matchTrigger(normalizedMessage, trigger) {
  const { keywords, matchType } = trigger;

  for (const keyword of keywords) {
    const normalizedKeyword = keyword.toLowerCase().trim();

    if (matchType === "exact") {
      // Coincidencia exacta: el mensaje debe ser igual a la palabra clave
      if (normalizedMessage === normalizedKeyword) {
        return true;
      }
    } else if (matchType === "partial") {
      // Coincidencia parcial: la palabra clave debe estar en el mensaje
      if (normalizedMessage.includes(normalizedKeyword)) {
        return true;
      }
    } else if (matchType === "startsWith") {
      // Coincidencia al inicio
      if (normalizedMessage.startsWith(normalizedKeyword)) {
        return true;
      }
    }
  }

  return false;
}

/**
 * Obtiene todos los triggers disponibles
 * @returns {Array}
 */
function getAllTriggers() {
  return Object.values(triggersConfig);
}

/**
 * Obtiene un trigger específico por ID
 * @param {string} triggerId - ID del trigger
 * @returns {Object|null}
 */
function getTriggerById(triggerId) {
  return triggersConfig[triggerId] || null;
}

module.exports = {
  detectTrigger,
  matchTrigger,
  getAllTriggers,
  getTriggerById,
};
