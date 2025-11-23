/**
 * 🧪 ARCHIVO DE PRUEBAS - SISTEMA DE TRIGGERS
 *
 * Este archivo contiene ejemplos de pruebas para validar el sistema de triggers
 * Puedes ejecutarlo directamente o utilizarlo como referencia
 */

const { detectTrigger } = require("./services/triggerDetector");
const { processFlow } = require("./flows/flowEngine");

// ============================================
// 🧪 PRUEBAS DEL DETECTOR DE TRIGGERS
// ============================================
console.log("\n" + "=".repeat(70));
console.log("🧪 PRUEBAS DEL SISTEMA DE TRIGGERS");
console.log("=".repeat(70) + "\n");

const testMessages = [
  // Bienvenida
  "hola",
  "Hola, ¿cómo estás?",
  "buenos días",
  "Hi there!",
  "hey",

  // Citas
  "quiero agendar una cita",
  "necesito una cita",
  "reservar",
  "cita para mañana",

  // Precios
  "cuáles son los precios",
  "cuánto cuesta",
  "precio del plan pro",
  "información de costos",

  // Soporte
  "necesito ayuda",
  "tengo un problema",
  "error en mi cuenta",
  "soporte técnico",

  // Información
  "quién eres",
  "información sobre ustedes",
  "acerca de tu servicio",

  // Despedida
  "gracias",
  "muchas gracias",
  "adiós",
  "bye bye",

  // Fallback (no coinciden)
  "xyz abc",
  "asdfgh",
  "123456",
];

console.log("📝 Probando detección de triggers:\n");

testMessages.forEach((msg) => {
  const trigger = detectTrigger(msg);
  const triggerName = trigger ? trigger.name : "❌ SIN TRIGGER";
  console.log(`"${msg}" → ${triggerName}`);
});

// ============================================
// 🚀 EJEMPLO DE FLUJO COMPLETO
// ============================================
console.log("\n" + "=".repeat(70));
console.log("🚀 EJEMPLO DE EJECUCIÓN DE FLUJO COMPLETO");
console.log("=".repeat(70) + "\n");

async function testFlows() {
  const userId = "user_12345";
  const companyId = "company_001";

  const testCases = [
    "Hola, ¿cómo estás?",
    "Quiero agendar una cita",
    "Cuál es el precio?",
    "Necesito ayuda",
    "Información sobre ustedes",
    "Gracias!",
    "xyz abc 123", // fallback
  ];

  for (const message of testCases) {
    console.log(`\n📤 Usuario dice: "${message}"`);
    try {
      const response = await processFlow(companyId, userId, message);
      console.log(`📥 Respuesta del bot: ${response.message}`);
      if (response.options) {
        console.log(`📋 Opciones disponibles:`);
        response.options.forEach((opt) => {
          console.log(`   - ${opt.text}`);
        });
      }
    } catch (error) {
      console.error(`❌ Error: ${error.message}`);
    }
  }
}

// Ejecutar pruebas de flujos
testFlows().then(() => {
  console.log("\n" + "=".repeat(70));
  console.log("✅ PRUEBAS COMPLETADAS");
  console.log("=".repeat(70) + "\n");
});

// ============================================
// 📚 CÓMO AGREGAR UN NUEVO TRIGGER
// ============================================
console.log(`
📚 GUÍA: CÓMO AGREGAR UN NUEVO TRIGGER

1️⃣ Abre: backend/flows/triggers/triggers.config.js

2️⃣ Agrega una nueva entrada en triggersConfig:

   myNewTrigger: {
     id: "my_new_trigger",
     name: "Mi Nuevo Flujo",
     keywords: ["palabra1", "palabra2", "palabra3"],
     matchType: "partial", // "partial", "exact" o "startsWith"
     priority: 7,
     handler: "myNewFlow",
   }

3️⃣ Crea un nuevo flujo en: backend/flows/myNewFlow.js

   async function myNewFlow(userId, companyId, message) {
     return {
       message: "Tu respuesta aquí",
       type: "text", // o "buttons"
       options: [
         { text: "Opción 1", value: "opt1" },
         { text: "Opción 2", value: "opt2" },
       ]
     };
   }

   module.exports = { myNewFlow };

4️⃣ Importa el flujo en: backend/flows/flowEngine.js

   const { myNewFlow } = require('./myNewFlow');

   const flowHandlers = {
     // ... otros flujos ...
     myNewFlow,
   };

5️⃣ ¡Listo! Tu nuevo trigger está activo.

`);
